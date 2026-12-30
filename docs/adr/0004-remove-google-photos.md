# ADR-0004: Remove Google Photos import — pick slips from the device only

- Status: Accepted (Sprint 3, 30 ธ.ค. 69) · Story: OMX-065 · Supersedes the Google Photos parts of OMX-003a/b, OMX-004, OMX-028 AC3, OMX-030 AC1/AC2, OMX-031 AC4

## Context
Sprint 1 added an optional Google Photos import (Google Identity Services token flow + Photos Picker API). It never went live: it needs an OAuth Client ID, a consent screen in *Testing* with listed test users, and extra CSP origins (`accounts.google.com`, `oauth2.googleapis.com`, `photospicker.googleapis.com`, `*.googleusercontent.com`). The product owner decided (30 ธ.ค. 69): "ไม่เอา Google Photos แล้ว แต่จะให้อ่านจากในโทรศัพท์เลย" — slips are read from the phone itself. The existing `<input type="file" accept="image/jpeg,image/png,image/webp" multiple>` already opens the Android gallery / file picker and lets the user pick several slips at once (verified on a Samsung Galaxy S25 Ultra).

## Decision
- Delete the Google wrapper (`src/services/google/*`), `GooglePhotosPanel`, the Add-sheet row, the `__OMX_TEST__.googlePhotos` hook, the queue's `origin: 'upload' | 'google'` field, every `googlePhotos.*` / `addSheet.googlePhotos*` copy key and `VITE_GOOGLE_CLIENT_ID`.
- The Add page offers one way in: **choose slip images from this device** (gallery or files, several at a time), plus drag & drop on desktop and manual entry.
- **CSP is same-origin only:** `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src 'self'; worker-src 'self' blob:; connect-src 'self' blob: data:; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'`. `'wasm-unsafe-eval'` and `blob:`/`data:` remain only for the self-hosted Tesseract worker and WASM core (ADR-0001).
- CI builds once (the `with-google`/`without-google` matrix is gone); the post-deploy e2e no longer excludes "Google Photos" tests.

## Consequences
- **Data compatibility:** no schema change. The queue (and its `origin`) was memory-only and never persisted; stored envelopes and backups never contained a Google field. zod strips unknown keys, so any leftover `origin: 'google'` in old data still loads and imports (unit test in `src/domain/domain.test.ts`).
- Privacy story is simpler: the app contacts no third-party origin at all, and there is no OAuth token to protect.
- A repo variable/secret `VITE_GOOGLE_CLIENT_ID`, if one was created, is now unused and can be deleted. If branch protection requires the old check names `Build (without-google)` / `Build (with-google)`, replace them with `Build`.
- Possible follow-ups to make picking faster without a cloud service: syncing a local slip folder (File System Access API) or a Web Share Target — each needs its own story.
