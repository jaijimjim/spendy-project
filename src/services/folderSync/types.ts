/**
 * OMX-066a spike — the slice of the File System Access API that folder sync uses. Real
 * `FileSystemDirectoryHandle`s satisfy these shapes; unit tests inject fakes.
 */
export type PermState = 'granted' | 'prompt' | 'denied';

export interface FileLike {
  name: string;
  size: number;
  type: string;
  lastModified: number;
  arrayBuffer(): Promise<ArrayBuffer>;
}

export interface FileHandleLike {
  kind: 'file';
  name: string;
  getFile(): Promise<FileLike>;
}

export interface DirHandleLike {
  kind: 'directory';
  name: string;
  values(): AsyncIterable<FileHandleLike | DirHandleLike>;
  getDirectoryHandle(name: string): Promise<DirHandleLike>;
  queryPermission?(d: { mode: 'read' }): Promise<PermState>;
  requestPermission?(d: { mode: 'read' }): Promise<PermState>;
}

/**
 * `root` = the user picked a parent (e.g. `Pictures`) once and ticked sub-folders; only ticked
 * sub-folders are ever opened. `folders` = fallback when the parent cannot be picked: one handle
 * per slip folder.
 */
export type SyncConfig =
  | { mode: 'root'; root: DirHandleLike; selected: string[] }
  | { mode: 'folders'; folders: DirHandleLike[] };

export interface SyncState {
  /**
   * Per folder (normalised name): files older than this (ms) are ignored without being hashed.
   * Missing ⇒ first sync of that folder (last 30 days only). Only moves forward when nothing in
   * the folder is waiting, so newest-first rounds never lose an older slip.
   */
  since: Record<string, number>;
  /** `folder|name|size|lastModified` of finished files (saved, discarded or duplicate). */
  done: string[];
  /** SHA-256 of finished images (bounded). */
  hashes: string[];
}

export const EMPTY_STATE: SyncState = { since: {}, done: [], hashes: [] };

export type FolderStatus = 'ok' | 'missing' | 'denied' | 'error';

export interface FolderReport {
  name: string;
  status: FolderStatus;
  /** Image files listed in the folder. */
  images: number;
  /** New images: newer than the cursor, not finished and not in the queue (before hashing). */
  candidates: number;
}

export interface PickedSlip {
  file: FileLike;
  name: string;
  /** Source folder name — kept as a bank hint (parser does not use it yet). */
  folder: string;
  hash: string;
  /** Identifies the file in `SyncState.done`. */
  key: string;
}

export interface ScanResult {
  batch: PickedSlip[];
  folders: FolderReport[];
  /** Candidates whose hash was already known (saved or queued before). */
  duplicates: number;
  /** Candidates left for the next round (queue limit, or unreadable just now). */
  remaining: number;
  state: SyncState;
}
