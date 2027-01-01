/**
 * OMX-066 — tiny IndexedDB key/value store for folder handles + sync cursors.
 * Directory handles are structured-cloneable, so they survive a reload (localStorage cannot
 * hold them). Nothing here holds image bytes.
 */
export interface Kv {
  get<T>(key: string): Promise<T | undefined>;
  set(key: string, value: unknown): Promise<void>;
  /**
   * Read, change and write in one step that no other tab can come between. Resolves to what is
   * stored now; `change` returns undefined to write nothing.
   */
  update<T>(key: string, change: (now: T | undefined) => T | undefined): Promise<T | undefined>;
  del(key: string): Promise<void>;
}

const DB = 'spendy-folder-sync';
const STORE = 'kv';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  return open().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const req = fn(tx.objectStore(STORE));
        tx.oncomplete = () => {
          db.close();
          resolve(req.result as T);
        };
        tx.onerror = tx.onabort = () => {
          db.close();
          reject(tx.error ?? req.error);
        };
      }),
  );
}

export const idbKv: Kv = {
  get: (key) => run('readonly', (s) => s.get(key)),
  set: (key, value) => run('readwrite', (s) => s.put(value, key)),
  update: <T>(key: string, change: (now: T | undefined) => T | undefined) =>
    open().then(
      (db) =>
        new Promise<T | undefined>((resolve, reject) => {
          const tx = db.transaction(STORE, 'readwrite');
          const store = tx.objectStore(STORE);
          const read = store.get(key);
          let result: T | undefined;
          read.onsuccess = () => {
            const now = read.result as T | undefined;
            const next = change(now);
            result = next ?? now;
            if (next !== undefined) store.put(next, key);
          };
          tx.oncomplete = () => {
            db.close();
            resolve(result);
          };
          tx.onerror = tx.onabort = () => {
            db.close();
            reject(tx.error ?? read.error);
          };
        }),
    ),
  del: (key) => run('readwrite', (s) => s.delete(key)),
};

export function memoryKv(): Kv {
  const m = new Map<string, unknown>();
  return {
    get: async <T>(k: string) => m.get(k) as T | undefined,
    set: async (k, v) => void m.set(k, v),
    update: async <T>(k: string, change: (now: T | undefined) => T | undefined) => {
      const next = change(m.get(k) as T | undefined);
      if (next !== undefined) m.set(k, next);
      return m.get(k) as T | undefined;
    },
    del: async (k) => void m.delete(k),
  };
}
