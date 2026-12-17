#!/usr/bin/env node
/**
 * OMX-062 AC2: every colour pair the UI relies on meets WCAG 2.1 contrast in BOTH themes.
 * Reads `design/tokens.css` (the single source of truth), so a token change that breaks a pair
 * fails CI instead of shipping. Also checks that the two copies of the dark theme (the
 * prefers-color-scheme block and `[data-theme="dark"]`) never drift apart.
 *
 * Text pairs: ≥ 4.5:1 (1.4.3). Non-text (borders, icons, focus ring): ≥ 3:1 (1.4.11).
 */
import { readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const TEXT = 4.5;
const NON_TEXT = 3;

/** [foreground token, background token, minimum ratio, why] — tokens without `--omx-color-`. */
export const PAIRS = [
  ['text', 'surface', TEXT, 'body text'],
  ['text', 'bg', TEXT, 'body text on page'],
  ['text-muted', 'surface', TEXT, 'secondary text'],
  ['text-muted', 'surface-2', TEXT, 'secondary text on inset'],
  ['text-subtle', 'surface', TEXT, 'placeholder / meta'],
  ['text-subtle', 'bg', TEXT, 'placeholder / meta on page'],
  ['text-subtle', 'surface-2', TEXT, 'placeholder / meta on inset'],
  ['border-strong', 'surface', NON_TEXT, 'input / control border'],
  ['primary', 'surface', TEXT, 'links, text buttons'],
  ['on-primary', 'primary', TEXT, 'primary button label'],
  ['primary-text', 'primary-subtle', TEXT, 'selected chip'],
  ['focus', 'surface', NON_TEXT, 'focus ring'],
  ['income', 'surface', TEXT, 'income amount'],
  ['expense', 'surface', TEXT, 'expense amount'],
  ['success', 'success-subtle', TEXT, 'success badge'],
  ['warning', 'warning-subtle', TEXT, 'warning badge'],
  ['danger', 'danger-subtle', TEXT, 'danger badge'],
  ['danger', 'surface', TEXT, 'error text'],
  ['on-danger', 'danger', TEXT, 'danger button label'],
  ['info', 'info-subtle', TEXT, 'info badge'],
  ['verify', 'verify-subtle', TEXT, 'amount-to-confirm text (OMX-060a)'],
  ['text', 'verify-subtle', TEXT, 'amount on the confirm box'],
  ['verify-border', 'surface', NON_TEXT, 'confirm-box frame'],
  ['chart-bar', 'surface', NON_TEXT, 'category bars'],
  ['success', 'surface', NON_TEXT, 'confirmed icon in the Review strip (OMX-060b)'],
  ['verify', 'surface', NON_TEXT, 'needs-check icon in the Review strip (OMX-060b)'],
];

/** Category group tints (OMX-058 AC3/AC8): icon on its tint, and the tint's icon on the card. */
export const CATEGORY_GROUPS = ['amber', 'blue', 'olive', 'teal', 'berry', 'violet', 'neutral'];
for (const g of CATEGORY_GROUPS) {
  PAIRS.push([`cat-${g}`, `cat-${g}-subtle`, TEXT, `category icon on ${g} tint`]);
  PAIRS.push([`cat-${g}`, 'surface', NON_TEXT, `${g} category icon on card`]);
}

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Body of the first `{ … }` block that follows `selector` (no nested braces inside). */
function block(css, selector) {
  const at = css.indexOf(selector);
  if (at < 0) throw new Error(`tokens.css: selector not found: ${selector}`);
  const open = css.indexOf('{', at);
  return css.slice(open + 1, css.indexOf('}', open));
}

/** `--omx-color-x: #abc;` → { x: '#abc' } (hex values only; rgb()/var() are not checked). */
export function hexTokens(body) {
  const out = {};
  for (const m of body.matchAll(/--omx-color-([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b/g))
    out[m[1]] = m[2];
  return out;
}

export function themesFrom(css) {
  const light = hexTokens(block(css, ':root {'));
  const darkMedia = hexTokens(block(css, ':root:not([data-theme="light"])'));
  const darkForced = hexTokens(block(css, ':root[data-theme="dark"]'));
  return { light, dark: { ...light, ...darkForced }, darkMedia, darkForced };
}

export function check(css) {
  const { light, dark, darkMedia, darkForced } = themesFrom(css);
  const errors = [];
  const rows = [];
  for (const k of new Set([...Object.keys(darkMedia), ...Object.keys(darkForced)]))
    if (darkMedia[k] !== darkForced[k])
      errors.push(
        `dark theme copies differ for --omx-color-${k}: ${darkMedia[k]} vs ${darkForced[k]}`,
      );
  for (const [name, theme] of [
    ['light', light],
    ['dark', dark],
  ]) {
    for (const [fg, bg, min, why] of PAIRS) {
      if (!theme[fg] || !theme[bg]) {
        errors.push(`${name}: missing token --omx-color-${!theme[fg] ? fg : bg} (${why})`);
        continue;
      }
      const ratio = contrast(theme[fg], theme[bg]);
      rows.push({ name, fg, bg, ratio, min });
      if (ratio < min)
        errors.push(`${name}: ${fg} on ${bg} = ${ratio.toFixed(2)}:1 < ${min}:1 (${why})`);
    }
  }
  return { errors, rows };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const { errors, rows } = check(readFileSync(join(root, 'design', 'tokens.css'), 'utf8'));
  if (errors.length) {
    console.error(`[contrast] ${errors.length} problem(s):\n  ` + errors.join('\n  '));
    process.exit(1);
  }
  const worst = rows.reduce((a, b) => (b.ratio / b.min < a.ratio / a.min ? b : a));
  console.log(
    `[contrast] OK — ${rows.length} pairs in light + dark; closest: ${worst.name} ` +
      `${worst.fg} on ${worst.bg} ${worst.ratio.toFixed(2)}:1 (min ${worst.min})`,
  );
}
