import { beforeEach, describe, expect, it } from 'vitest';
import { applyTheme, syncTheme } from './theme';
import { useAppStore } from '../store/appStore';
import { createMemoryStorage, STORAGE_KEY } from '../services/storage';
import { parseEnvelope } from '../domain/schema';

describe('OMX-062 AC3 — in-app theme', () => {
  beforeEach(() => {
    useAppStore.setState({
      ready: true,
      transactions: [],
      settings: { language: 'th' },
      storage: createMemoryStorage(),
    });
  });

  it.each([
    ['light', 'light'],
    ['dark', 'dark'],
    ['auto', undefined],
    [undefined, undefined],
  ] as const)('applyTheme(%s) → data-theme=%s', (pref, attr) => {
    const root = document.createElement('html');
    root.dataset.theme = 'dark'; // a previous forced choice must be cleared by `auto`
    applyTheme(pref, root);
    expect(root.dataset.theme).toBe(attr);
  });

  it('saves the choice with the other settings and applies it right away', () => {
    const root = document.createElement('html');
    const stop = syncTheme(root);
    expect(root.dataset.theme).toBeUndefined();
    useAppStore.getState().setTheme('dark');
    expect(root.dataset.theme).toBe('dark');
    const stored = JSON.parse(useAppStore.getState().storage!.getItem(STORAGE_KEY)!);
    expect(stored.settings).toEqual({ language: 'th', theme: 'dark' });
    useAppStore.getState().setTheme('auto');
    expect(root.dataset.theme).toBeUndefined();
    stop();
  });

  it('envelopes written before OMX-062 (no theme) still load', () => {
    const old = { version: 1, transactions: [], settings: { language: 'en' } };
    expect(parseEnvelope(old)?.settings).toEqual({ language: 'en' });
    expect(parseEnvelope({ ...old, settings: { language: 'en', theme: 'neon' } })).toBeNull();
  });
});
