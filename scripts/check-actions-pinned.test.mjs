/**
 * BUG-024: `actions:check` must not silently skip a `uses:` it cannot parse.
 * Run with `node --test` (part of `npm run actions:check`).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkWorkflow } from './check-actions-pinned.mjs';

const SHA = 'a'.repeat(40);
const run = (yaml) => checkWorkflow('ci.yml', yaml);

test('pinned SHA + version comment on a Node 24 release passes', () => {
  const r = run(`steps:\n  - uses: actions/checkout@${SHA} # v5.0.0\n`);
  assert.deepEqual(r, { count: 1, errors: [] });
});

test('floating tag fails', () => {
  assert.match(run(`  - uses: actions/checkout@v4\n`).errors.join(), /not pinned/);
});

test('floating tag with a multi-word comment fails (was skipped)', () => {
  const r = run(`  - uses: actions/checkout@v4 # pin later\n`);
  assert.equal(r.count, 1);
  assert.match(r.errors.join(), /not pinned/);
  assert.match(r.errors.join(), /version comment/);
});

test('flow mapping `- { uses: … }` is checked (was skipped)', () => {
  const r = run(`  - { uses: actions/checkout@v4 }\n`);
  assert.equal(r.count, 1);
  assert.match(r.errors.join(), /not pinned/);
  const ok = run(`  - { name: co, uses: "actions/checkout@${SHA}" } # v5.0.0\n`);
  assert.deepEqual(ok.errors, []);
});

test('quoted refs and extra words after the version are fine', () => {
  const r = run(`  - uses: 'actions/setup-node@${SHA}' # v5.0.0 node24\n`);
  assert.deepEqual(r.errors, []);
});

test('Node 20 release and unknown action fail', () => {
  assert.match(run(`  - uses: actions/checkout@${SHA} # v4.4.0\n`).errors.join(), /Node 20/);
  assert.match(run(`  - uses: someone/thing@${SHA} # v1.0.0\n`).errors.join(), /unknown action/);
});

test('a `uses:` whose value cannot be read is an error, not a skip', () => {
  const r = run(`  - uses:\n`);
  assert.equal(r.count, 1);
  assert.match(r.errors.join(), /cannot read/);
});

test('local actions, docker refs and YAML comments are ignored', () => {
  const r = run(
    `  - uses: ./.github/actions/x\n  - uses: docker://alpine:3\n  # - uses: actions/checkout@v4\n`,
  );
  assert.deepEqual(r, { count: 0, errors: [] });
});

test('CRLF line endings', () => {
  assert.deepEqual(run(`  - uses: actions/checkout@${SHA} # v5.0.0\r\n`).errors, []);
});
