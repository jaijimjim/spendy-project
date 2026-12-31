/**
 * Saved bills (OMX-079, 080, 082, 086). They live in their own key, not in `omx.v1`, so a build
 * without bills never rewrites them. Every write starts from what is on disk, so a change made in
 * another tab is kept; a failed write leaves memory unchanged and raises the app's banner.
 */
import { create } from 'zustand';
import { ME, type StoredBill } from '../domain/bill/stored';
import { parseStoredBill } from '../domain/bill/schema';
import { mergeBills } from '../domain/bill/merge';
import { resolveStorage, type KeyValueStorage } from '../services/storage';
import { getClock } from '../services/clock';
import { useAppStore, type Banners } from './appStore';

export const BILLS_KEY = 'spendy.bills.v1';
const CORRUPT_PREFIX = `${BILLS_KEY}.corrupt.`;

interface BillState {
  ready: boolean;
  bills: StoredBill[];
  /** Names used before, latest first, without the user. */
  peopleNames: string[];
  /** Why the last write failed; null = it did not. 'gone' = the bill is not there any more. */
  failure: 'full' | 'invalid' | 'gone' | null;
  init(): void;
  save(bill: StoredBill): boolean;
  /**
   * Change one bill, starting from what is on disk (null = not there). Return null to write
   * nothing. false = nothing was written.
   */
  update(id: string, change: (bill: StoredBill | null) => StoredBill | null): boolean;
  remove(id: string): StoredBill | null;
  restore(bill: StoredBill): boolean;
  deleteAll(): void;
}

let storage: KeyValueStorage | null = null;
let listening = false;

const banner = (patch: Partial<Banners>) =>
  useAppStore.setState((s) => ({ banners: { ...s.banners, ...patch } }));

interface Disk {
  bills: StoredBill[];
  /** false = damaged data that could not be copied aside: it must not be overwritten. */
  writable: boolean;
}

function parseFile(raw: string): { bills: StoredBill[]; damaged: boolean } {
  try {
    const file = JSON.parse(raw) as { version?: unknown; bills?: unknown } | null;
    if (file?.version === 1 && Array.isArray(file.bills)) {
      const parsed = file.bills.map(parseStoredBill);
      const bills = parsed.filter((b): b is StoredBill => b !== null);
      return { bills, damaged: bills.length !== parsed.length };
    }
  } catch {
    /* not JSON */
  }
  return { bills: [], damaged: true };
}

const serialize = (bills: readonly StoredBill[]) => JSON.stringify({ version: 1, bills });

/** Current bills on disk. Damaged data is copied aside; the bills that are fine are kept. */
function readDisk(fallback: StoredBill[]): Disk {
  let raw: string | null;
  try {
    raw = storage!.getItem(BILLS_KEY);
  } catch {
    return { bills: fallback, writable: true };
  }
  if (raw === null) return { bills: [], writable: true };
  const { bills, damaged } = parseFile(raw);
  if (!damaged) return { bills, writable: true };
  const backupKey = `${CORRUPT_PREFIX}${getClock().now().getTime()}`;
  try {
    storage!.setItem(backupKey, raw);
  } catch {
    banner({ storageFull: true });
    return { bills, writable: false };
  }
  banner({ corruptKey: backupKey });
  try {
    storage!.setItem(BILLS_KEY, serialize(bills));
  } catch {
    /* the copy is safe; the next save rewrites the key */
  }
  return { bills, writable: true };
}

function namesFrom(bills: readonly StoredBill[]): string[] {
  const latestFirst = [...bills].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  const names = latestFirst.flatMap((b) =>
    b.people.filter((p) => p.id !== ME).map((p) => p.name.trim()),
  );
  return [...new Set(names.filter(Boolean))];
}

const view = (bills: StoredBill[]) => ({ bills, peopleNames: namesFrom(bills) });

export const useBillStore = create<BillState>((set, get) => {
  /** Apply a change to the bills on disk. `change` returns null when there is nothing to write. */
  function commit(change: (bills: StoredBill[]) => StoredBill[] | null): boolean {
    get().init();
    const disk = readDisk(get().bills);
    const next = change(disk.bills);
    if (!next) {
      set({ ...view(disk.bills), failure: null });
      return true;
    }
    try {
      if (!disk.writable) throw new Error('damaged data without a copy');
      storage!.setItem(BILLS_KEY, serialize(next));
    } catch {
      banner({ storageFull: true });
      set({ failure: 'full' });
      return false;
    }
    banner({ storageFull: false });
    set({ ...view(next), failure: null });
    return true;
  }

  return {
    ready: false,
    bills: [],
    peopleNames: [],
    failure: null,

    init() {
      if (get().ready) return;
      storage = useAppStore.getState().storage ?? resolveStorage().storage;
      set({ ready: true, ...view(readDisk([]).bills) });
      if (listening) return;
      listening = true;
      window.addEventListener('storage', (e) => {
        if (e.key !== BILLS_KEY && e.key !== null) return;
        set(view(readDisk(get().bills).bills));
        banner({ otherTab: true });
      });
    },

    save(bill) {
      return get().update(bill.id, () => bill);
    },

    update(id, change) {
      let valid: StoredBill | null = null;
      let refused: 'invalid' | 'gone' = 'gone';
      const ok = commit((bills) => {
        const old = bills.find((b) => b.id === id);
        const next = change(old ?? null);
        valid = next && parseStoredBill(next);
        if (!valid) {
          if (next) refused = 'invalid';
          return null;
        }
        const written = valid;
        return old ? bills.map((b) => (b.id === id ? written : b)) : [...bills, written];
      });
      if (ok && !valid) set({ failure: refused });
      return ok && valid !== null;
    },

    remove(id) {
      let removed: StoredBill | null = null;
      const ok = commit((bills) => {
        removed = bills.find((b) => b.id === id) ?? null;
        return removed ? bills.filter((b) => b.id !== id) : null;
      });
      return ok ? removed : null;
    },

    restore(bill) {
      const valid = parseStoredBill(bill);
      if (!valid) {
        set({ failure: 'invalid' });
        return false;
      }
      return commit((bills) => (bills.some((b) => b.id === valid.id) ? null : [...bills, valid]));
    },

    deleteAll() {
      get().init();
      try {
        for (const key of storage!.keys())
          if (key === BILLS_KEY || key.startsWith(CORRUPT_PREFIX)) storage!.removeItem(key);
      } catch {
        /* same as the app data: nothing more we can do */
      }
      set(view([]));
    },
  };
});

/**
 * Backup import (not part of the screens' API). `undo` puts the previous bills back, for when the
 * rest of the import cannot be written.
 */
export function importBills(
  incoming: readonly StoredBill[],
  mode: 'merge' | 'replace',
): { ok: boolean; undo: () => void } {
  const store = useBillStore.getState();
  store.init();
  let previous: string | null = null;
  try {
    previous = storage!.getItem(BILLS_KEY);
    const before = readDisk(store.bills);
    if (!before.writable) throw new Error('damaged data without a copy');
    const next = mergeBills(mode === 'merge' ? before.bills : [], incoming).merged;
    storage!.setItem(BILLS_KEY, serialize(next));
    useBillStore.setState(view(next));
  } catch {
    banner({ storageFull: true });
    return { ok: false, undo: () => {} };
  }
  return {
    ok: true,
    undo: () => {
      try {
        if (previous === null) storage!.removeItem(BILLS_KEY);
        else storage!.setItem(BILLS_KEY, previous);
      } catch {
        return;
      }
      useBillStore.setState(view(readDisk([]).bills));
    },
  };
}
