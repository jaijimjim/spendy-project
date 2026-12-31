/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare const __APP_VERSION__: string;

/** The `bills` section of design/copy-deck.json (see vite.config.ts). */
declare module 'virtual:bills-copy' {
  const copy: Record<'th' | 'en', Record<string, unknown>>;
  export default copy;
}
