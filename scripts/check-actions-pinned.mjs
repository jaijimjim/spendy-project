#!/usr/bin/env node
/**
 * OMX-064 AC1 (BUG-020): every third-party action in .github/workflows must be pinned to a full
 * 40-hex commit SHA with a `# vX.Y.Z` comment, and must not be a release known to target Node 20.
 * SHAs are verified by hand against the tag with `git ls-remote` (see the OMX-064 commit message);
 * this script only guards the format so a floating tag (`@v4`) cannot slip back in.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Lowest major of each action whose `runs.using` is node24 (checked in action.yml of each tag).
const MIN_NODE24_MAJOR = {
  'actions/checkout': 5,
  'actions/setup-node': 5,
  'actions/upload-artifact': 6,
  'actions/download-artifact': 7,
  'actions/configure-pages': 6,
  'actions/upload-pages-artifact': 5, // composite; v5 wraps upload-artifact v7 (node24)
  'actions/deploy-pages': 5,
  'gitleaks/gitleaks-action': 3,
};

/**
 * BUG-024: find every `uses:` key first — block style, flow mapping (`- { uses: … }`), quoted —
 * then read its value. A `uses:` whose value cannot be read is an error, never a silent skip.
 */
const USES_KEY = /(?:^|[\s{,])uses:(.*)$/;
const VALUE = /^\s*(["']?)([^\s"'#,}]+)\1/;

/** @returns {{ count: number, errors: string[] }} */
export function checkWorkflow(file, text) {
  const errors = [];
  let count = 0;
  text.split(/\r?\n/).forEach((line, i) => {
    if (/^\s*#/.test(line)) return; // a commented-out step
    const key = USES_KEY.exec(line);
    if (!key) return;
    const rest = key[1];
    const value = VALUE.exec(rest);
    const ref = value?.[2];
    if (ref && (ref.startsWith('./') || ref.startsWith('docker://'))) return;
    count++;
    if (!ref) {
      errors.push(`${file}:${i + 1} — cannot read the action after "uses:"`);
      return;
    }
    const where = `${file}:${i + 1} ${ref}`;
    const hash = line.indexOf('#', line.indexOf(ref) + ref.length);
    const comment =
      hash === -1
        ? ''
        : line
            .slice(hash + 1)
            .trim()
            .split(/\s+/)[0];
    const [name, sha] = ref.split('@');
    if (!/^[0-9a-f]{40}$/.test(sha ?? ''))
      errors.push(`${where} — not pinned to a full commit SHA`);
    const ver = /^v(\d+)(\.\d+){0,2}$/.exec(comment);
    if (!ver) {
      errors.push(`${where} — missing "# vX.Y.Z" version comment`);
      return;
    }
    const min = MIN_NODE24_MAJOR[name];
    if (min === undefined) errors.push(`${where} — unknown action, add it to MIN_NODE24_MAJOR`);
    else if (Number(ver[1]) < min)
      errors.push(`${where} — ${comment} targets Node 20 (need v${min}+)`);
  });
  return { count, errors };
}

function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const dir = join(root, '.github', 'workflows');
  const errors = [];
  let count = 0;
  for (const file of readdirSync(dir).filter((f) => /\.ya?ml$/.test(f))) {
    const r = checkWorkflow(file, readFileSync(join(dir, file), 'utf8'));
    count += r.count;
    errors.push(...r.errors);
  }
  if (errors.length) {
    console.error(`✗ ${errors.length} action pin problem(s):\n  ${errors.join('\n  ')}`);
    process.exit(1);
  }
  console.log(`✓ ${count} action references pinned to SHA on Node 24 releases`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
