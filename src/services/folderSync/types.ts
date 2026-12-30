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

export interface FolderCursor {
  /** Files older than this (ms) are ignored without being opened for hashing. */
  since: number;
  /** `name|size|lastModified` of files at/after `since` already handled (same-ms safety). */
  seen: string[];
}

export interface SyncState {
  /** Per folder (normalised name). Missing ⇒ first sync of that folder (last 30 days only). */
  folders: Record<string, FolderCursor>;
  /** SHA-256 of images already handed to the queue (bounded). */
  hashes: string[];
}

export const EMPTY_STATE: SyncState = { folders: {}, hashes: [] };

export type FolderStatus = 'ok' | 'missing' | 'denied' | 'error';

export interface FolderReport {
  name: string;
  status: FolderStatus;
  /** Image files listed in the folder. */
  images: number;
  /** Images newer than the cursor (before hashing). */
  candidates: number;
}

export interface PickedSlip {
  file: FileLike;
  name: string;
  /** Source folder name — kept as a bank hint (parser does not use it yet). */
  folder: string;
  hash: string;
}

export interface ScanResult {
  batch: PickedSlip[];
  folders: FolderReport[];
  /** Candidates whose hash was already known (saved or queued before). */
  duplicates: number;
  /** Candidates left for the next round because of the queue limit. */
  remaining: number;
  state: SyncState;
}
