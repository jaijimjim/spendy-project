/**
 * App data store (Zustand): transactions + settings persisted in the `omx.v1` envelope.
 * Every mutation starts from what is on disk (BUG-076: another tab may have just added or edited
 * something), writes it atomically, and only then commits to memory; on a failed write the in-memory state is unchanged (rollback) and a banner is shown (OMX-021 AC3).
 */
import { create } from 'zustand';
import type { Language, Settings, ThemePref, Transaction } from '../domain/types';
import { mergeTransactions } from '../domain/schema';
import {
  clearAll,
  corruptKeys,
  loadEnvelope,
  makeEnvelope,
  resolveStorage,
  saveEnvelope,
  STORAGE_KEY,
  type KeyValueStorage,
} from '../services/storage';
import { getClock } from '../services/clock';

export interface Banners {
  storageUnavailable: boolean;
  storageFull: boolean;
  corruptKey: string | null;
  otherTab: boolean;
}

interface AppState {
  ready: boolean;
  transactions: Transaction[];
  settings: Settings;
  banners: Banners;
  storage: KeyValueStorage | null;
  /** Goes up when another tab changed the data (BUG-076: the queue then looks for its slips). */
  otherTabChanges: number;
  init(defaultLanguage: Language): void;
  addMany(txs: Transaction[]): boolean;
  /** The list as it is on disk now, changes of other tabs included. */
  latest(): Transaction[];
  /** false = not written, also when another tab has deleted it. */
  update(tx: Transaction): boolean;
  remove(id: string): Transaction | null;
  restore(tx: Transaction): boolean;
  importMerge(txs: Transaction[]): { ok: boolean; added: number };
  importReplace(txs: Transaction[]): boolean;
  deleteAll(): boolean;
  setLanguage(lang: Language): void;
  setTheme(theme: ThemePref): void;
  reloadFromStorage(): void;
  dismissBanner(key: keyof Banners): void;
  rawCorruptValue(): string | null;
}

const NO_BANNERS: Banners = {
  storageUnavailable: false,
  storageFull: false,
  corruptKey: null,
  otherTab: false,
};

export const useAppStore = create<AppState>((set, get) => {
  function latest(): Transaction[] {
    const { storage, transactions } = get();
    if (!storage) return transactions;
    try {
      storage.getItem(STORAGE_KEY);
    } catch {
      return transactions; // cannot be read: this tab's copy is the best there is
    }
    const loaded = loadEnvelope(storage, getClock().now().getTime());
    if (loaded.status === 'ok') return loaded.envelope.transactions;
    if (loaded.status === 'empty') return []; // new, or deleted in another tab
    const { backupKey } = loaded;
    set((s) => ({ banners: { ...s.banners, corruptKey: backupKey } }));
    return transactions;
  }

  /** Persist next state; returns false (and leaves memory untouched) on failure. */
  function commit(transactions: Transaction[], settings: Settings = get().settings): boolean {
    const storage = get().storage;
    if (storage) {
      try {
        saveEnvelope(storage, makeEnvelope(transactions, settings));
      } catch {
        set((s) => ({ banners: { ...s.banners, storageFull: true } }));
        return false;
      }
    }
    set((s) => ({ transactions, settings, banners: { ...s.banners, storageFull: false } }));
    return true;
  }

  return {
    ready: false,
    transactions: [],
    settings: { language: 'th' },
    banners: NO_BANNERS,
    storage: null,
    otherTabChanges: 0,
    latest,

    init(defaultLanguage) {
      if (get().ready) return;
      const { storage, unavailable } = resolveStorage();
      const loaded = loadEnvelope(storage, getClock().now().getTime());
      const banners: Banners = { ...NO_BANNERS, storageUnavailable: unavailable };
      if (loaded.status === 'ok') {
        set({
          ready: true,
          storage,
          transactions: loaded.envelope.transactions,
          settings: loaded.envelope.settings,
          banners,
        });
      } else {
        if (loaded.status === 'corrupt') banners.corruptKey = loaded.backupKey;
        set({
          ready: true,
          storage,
          transactions: [],
          settings: { language: defaultLanguage },
          banners,
        });
      }
    },

    addMany(txs) {
      return commit([...latest(), ...txs]);
    },

    update(tx) {
      const now = latest();
      if (now.some((t) => t.id === tx.id)) return commit(now.map((t) => (t.id === tx.id ? tx : t)));
      set({ transactions: now });
      return false;
    },

    remove(id) {
      const now = latest();
      const existing = now.find((t) => t.id === id) ?? null;
      if (!existing) {
        set({ transactions: now });
        return null;
      }
      return commit(now.filter((t) => t.id !== id)) ? existing : null;
    },

    restore(tx) {
      const now = latest();
      return now.some((t) => t.id === tx.id) ? true : commit([...now, tx]);
    },

    importMerge(txs) {
      const r = mergeTransactions(latest(), txs);
      return { ok: commit(r.merged), added: r.added };
    },

    importReplace(txs) {
      return commit([...txs]);
    },

    deleteAll() {
      const storage = get().storage;
      if (storage) clearAll(storage);
      set((s) => ({
        transactions: [],
        banners: { ...s.banners, corruptKey: null, storageFull: false },
      }));
      // Keep the language preference in memory but don't write it back (data fully deleted).
      return true;
    },

    setLanguage(language) {
      const settings = { ...get().settings, language };
      if (!commit(latest(), settings)) set({ settings });
    },

    setTheme(theme) {
      const settings = { ...get().settings, theme };
      // Like the language: a failed write still applies the choice for this session.
      if (!commit(latest(), settings)) set({ settings });
    },

    reloadFromStorage() {
      const storage = get().storage;
      if (!storage) return;
      const loaded = loadEnvelope(storage, getClock().now().getTime());
      if (loaded.status === 'ok') {
        set((s) => ({
          transactions: loaded.envelope.transactions,
          settings: loaded.envelope.settings,
          banners: { ...s.banners, otherTab: true },
          otherTabChanges: s.otherTabChanges + 1,
        }));
      } else if (loaded.status === 'empty') {
        set((s) => ({
          transactions: [],
          banners: { ...s.banners, otherTab: true },
          otherTabChanges: s.otherTabChanges + 1,
        }));
      }
    },

    dismissBanner(key) {
      set((s) => ({ banners: { ...s.banners, [key]: key === 'corruptKey' ? null : false } }));
    },

    rawCorruptValue() {
      const { storage, banners } = get();
      if (!storage) return null;
      const key = banners.corruptKey ?? corruptKeys(storage)[0];
      return key ? storage.getItem(key) : null;
    },
  };
});

/** OMX-021 AC6: another tab saved — reload before our next write. */
export function listenForOtherTabs(): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) useAppStore.getState().reloadFromStorage();
  };
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}
