/**
 * BUG-078: tesseract.js says nothing while it downloads its files, so a slow connection looked like a
 * reader that hangs. Download them here first, reporting every piece; its own requests are then
 * answered by the browser's HTTP cache. Never fails: what is missing tesseract.js fetches (and
 * reports) itself.
 */

/**
 * Unpacked sizes of the pinned packages: the server sends compressed sizes, or none. Checked by
 * scripts/copy-tesseract-assets.mjs on every build.
 */
export const FILE_BYTES: Readonly<Record<string, number>> = {
  'worker.min.js': 111_307,
  'core/tesseract-core-lstm.wasm.js': 3_896_484,
  'core/tesseract-core-simd-lstm.wasm.js': 3_899_472,
  'core/tesseract-core-relaxedsimd-lstm.wasm.js': 3_905_767,
  'lang/tha.traineddata.gz': 896_631,
  'lang/eng.traineddata.gz': 2_952_873,
};
const LANGS = ['tha', 'eng'];
/** A download left behind by a cancelled slip is taken over when it still moves. */
const ALIVE_MS = 20_000;

// The smallest modules that use each feature (as in wasm-feature-detect, which tesseract.js uses).
const WASM = [0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10];
const SIMD = [...WASM, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11];
const RELAXED_SIMD = [
  ...[...WASM, 15, 1, 13, 0, 65, 1, 253, 15, 65, 2, 253, 15],
  ...[253, 128, 2, 11],
];

/** The build of the reader for this device. */
export function coreFile(): string {
  const can = (bytes: number[]) =>
    typeof WebAssembly !== 'undefined' && WebAssembly.validate(new Uint8Array(bytes));
  const build = can(RELAXED_SIMD) ? '-relaxedsimd' : can(SIMD) ? '-simd' : '';
  return `core/tesseract-core${build}-lstm.wasm.js`;
}

/** Keys of the languages tesseract.js has kept in its own IndexedDB store on an earlier visit. */
async function keptLanguages(): Promise<unknown[]> {
  try {
    const all = await indexedDB.databases();
    if (!all.some((d) => d.name === 'keyval-store')) return [];
    return await new Promise<unknown[]>((resolve, reject) => {
      const open = indexedDB.open('keyval-store');
      open.onerror = () => reject(open.error);
      open.onsuccess = () => {
        const db = open.result;
        const close = (keys: unknown[]) => {
          db.close();
          resolve(keys);
        };
        try {
          const keys = db.transaction('keyval').objectStore('keyval').getAllKeys();
          keys.onsuccess = () => close(keys.result);
          keys.onerror = () => close([]);
        } catch {
          close([]);
        }
      };
    });
  } catch {
    return [];
  }
}

interface Download {
  done: Promise<void>;
  abort: AbortController;
  /** When the last piece came in. */
  at: number;
  /** 0..1 */
  progress: number;
  report: (progress: number) => void;
}
let current: Download | null = null;

async function run(d: Download, urlOf: (file: string) => string): Promise<void> {
  const kept = await keptLanguages();
  const files = [
    'worker.min.js',
    coreFile(),
    ...LANGS.filter((l) => !kept.includes(`./${l}.traineddata`)).map(
      (l) => `lang/${l}.traineddata.gz`,
    ),
  ];
  const total = files.reduce((sum, f) => sum + (FILE_BYTES[f] ?? 0), 0);
  let loaded = 0;
  await Promise.allSettled(
    files.map(async (file) => {
      const res = await fetch(urlOf(file), { signal: d.abort.signal });
      const reader = res.ok ? res.body?.getReader() : undefined;
      for (;;) {
        const piece = await reader?.read();
        if (!piece || piece.done) return;
        loaded += piece.value.length;
        d.at = Date.now();
        d.progress = Math.min(1, loaded / total);
        d.report(d.progress);
      }
    }),
  );
}

/** Downloads what the reader needs; `report` is called for every piece that comes in. */
export async function downloadReader(
  urlOf: (file: string) => string,
  report: (progress: number) => void,
): Promise<void> {
  let d = current;
  if (d && Date.now() - d.at < ALIVE_MS) {
    d.report = report;
    report(d.progress);
  } else {
    d?.abort.abort(); // it would hold the cache entry, and the new request would wait for it
    d = {
      done: Promise.resolve(),
      abort: new AbortController(),
      at: Date.now(),
      progress: 0,
      report,
    };
    current = d;
    d.done = run(d, urlOf);
  }
  await d.done;
  if (current === d) current = null;
}
