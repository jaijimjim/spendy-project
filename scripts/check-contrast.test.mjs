import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check, contrast, hexTokens } from './check-contrast.mjs';

test('contrast: WCAG reference values', () => {
  assert.equal(contrast('#000000', '#FFFFFF').toFixed(2), '21.00');
  assert.equal(contrast('#FFFFFF', '#FFFFFF').toFixed(2), '1.00');
  // order does not matter
  assert.equal(
    contrast('#767676', '#FFFFFF').toFixed(2),
    contrast('#FFFFFF', '#767676').toFixed(2),
  );
  assert.ok(contrast('#767676', '#FFFFFF') >= 4.5); // the classic 4.54:1 grey
  assert.ok(contrast('#777777', '#FFFFFF') < 4.5);
});

test('hexTokens: reads hex colour tokens and skips rgb()/var()', () => {
  const t = hexTokens(`
    --omx-color-text: #151A28; /* note */
    --omx-color-overlay: rgb(14 17 32 / 0.48);
    --omx-color-x: var(--omx-color-text);
    --omx-space-1: 0.25rem;`);
  assert.deepEqual(t, { text: '#151A28' });
});

const css = (light, dark) => `
:root { ${light} }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ${dark} } }
:root[data-theme="dark"] { ${dark} }`;

test('check: a failing pair and drifting dark copies are reported', () => {
  const { errors } = check(
    css('--omx-color-text: #999999; --omx-color-surface: #FFFFFF;', '--omx-color-text: #FFFFFF;'),
  );
  assert.ok(errors.some((e) => e.startsWith('light: text on surface')));
  const drift = check(`
:root { --omx-color-text: #000000; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --omx-color-text: #FFFFFF; } }
:root[data-theme="dark"] { --omx-color-text: #EEEEEE; }`);
  assert.ok(drift.errors.some((e) => e.includes('dark theme copies differ for --omx-color-text')));
});
