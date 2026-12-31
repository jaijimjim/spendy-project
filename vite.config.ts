/// <reference types="vitest/config" />
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string;
};

/**
 * Content-Security-Policy for the production build only (dev needs inline HMR scripts).
 * Everything is same-origin (OMX-030 AC1, OMX-065 AC3): no third-party origin is allowed since
 * Google Photos import was removed. 'wasm-unsafe-eval' + worker/connect blob:/data: are what the
 * self-hosted Tesseract worker and WASM core need. GitHub Pages cannot send headers, so the policy
 * is delivered as a <meta> tag.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "worker-src 'self' blob:",
  "connect-src 'self' blob: data:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

function cspPlugin(): Plugin {
  return {
    name: 'omx-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<!--CSP-->',
        `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
      );
    },
  };
}

/**
 * The bill screens load on demand, and so does their part of the copy deck: `copy-deck.json` is
 * served without `bills`, and `virtual:bills-copy` holds only that section (OMX-079).
 */
function billsCopyPlugin(): Plugin {
  const file = new URL('./design/copy-deck.json', import.meta.url);
  const id = 'virtual:bills-copy';
  type Deck = Record<'th' | 'en', Record<string, unknown>>;
  const module = (value: unknown) => `export default ${JSON.stringify(value)}`;
  return {
    name: 'omx-bills-copy',
    enforce: 'pre',
    resolveId: (source) => (source === id ? `\0${id}.js` : null),
    load(source) {
      const core = source.endsWith('/design/copy-deck.json');
      if (!core && source !== `\0${id}.js`) return null;
      const deck = JSON.parse(readFileSync(file, 'utf8')) as Deck;
      if (!core) return module({ th: deck.th.bills, en: deck.en.bills });
      delete deck.th.bills;
      delete deck.en.bills;
      return JSON.stringify(deck);
    },
  };
}

export default defineConfig(({ command, mode, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // GitHub Pages project site lives under /spendy-project/ (OMX-028 AC2).
  const base = env.VITE_BASE ?? (command === 'build' || isPreview ? '/spendy-project/' : '/');
  return {
    base,
    plugins: [react(), cspPlugin(), billsCopyPlugin()],
    define: {
      __APP_VERSION__: JSON.stringify(pkg.version),
    },
    build: {
      target: 'es2022',
      sourcemap: false,
      chunkSizeWarningLimit: 600,
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
      css: { modules: { classNameStrategy: 'non-scoped' } },
      coverage: {
        provider: 'v8',
        include: ['src/domain/**/*.ts'],
        exclude: ['src/domain/**/*.test.ts', 'src/domain/**/__fixtures__/**'],
        reporter: ['text-summary', 'text', 'html'],
        thresholds: { lines: 80, functions: 80, statements: 80, branches: 70 },
      },
    },
  };
});
