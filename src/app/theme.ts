/**
 * OMX-062 AC3: apply the in-app theme choice. `design/tokens.css` already switches on
 * `<html data-theme="light|dark">`; `auto` removes the attribute so prefers-color-scheme decides.
 */
import type { ThemePref } from '../domain/types';
import { useAppStore } from '../store/appStore';

export function applyTheme(theme: ThemePref | undefined, root: HTMLElement): void {
  if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
  else delete root.dataset.theme;
}

/** Apply now and on every change (Settings, another tab). Returns the unsubscribe function. */
export function syncTheme(root: HTMLElement = document.documentElement): () => void {
  applyTheme(useAppStore.getState().settings.theme, root);
  return useAppStore.subscribe((s, prev) => {
    if (s.settings.theme !== prev.settings.theme) applyTheme(s.settings.theme, root);
  });
}
