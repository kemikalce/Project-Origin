# ORIGIN Web v0.2 — Implementation plan

## Baseline and scope

- Increment from the audited v0.1 source without redesigning the Next.js application. The clean, pushed recovery point is commit `980686c2684903c2ab52d66e494694c149f83efb` on canonical `main`.
- Preserve the existing Next.js 15 / React 19 / TypeScript / Tailwind 4 UI, responsive layouts, dark/light theme, dashboard, navigation and four planned module workspaces.
- Move investigation/source/evidence persistence to a local FastAPI + SQLAlchemy + SQLite service. Keep browser theme state local. Preserve v0.1 local records and IndexedDB attachment bytes until a user explicitly exports or imports them; never auto-delete browser storage.
- Run the frontend and API as separate local development processes. Browser requests use a configurable `NEXT_PUBLIC_ORIGIN_API_BASE_URL` and FastAPI CORS allowlist. Bind the API to loopback by default. This is local/controlled-use software, not an authenticated public multi-user service.

## Structure

- Existing `src/app`, `src/components`, `src/lib`, `public` and their visual identity remain the frontend.
- Add `backend/app/main.py`, `api/`, `core/`, `database/`, `models/`, `schemas/`, `services/`, `extraction/`, `lostdata/`, plus `backend/migrations/` (Alembic) and `backend/tests/`.
- Store SQLite, original uploads, extracted-text JSON and generated local artifacts beneath an ignored `backend/data/`; filenames on disk are generated from UUIDs, never user-supplied paths.
- `src/lib/api.ts` owns typed HTTP calls. Convert existing page data loads and mutations to the API. `src/lib/storage.ts` remains only as a versioned, read-only v0.1 browser export/import reader; no migration clears its keys or IndexedDB store.

## Data and provenance model

- SQLAlchemy entities: investigations, source documents, extraction records, evidence ledger entries, saved LostData analyses and findings.
- Preserve investigation/source IDs on v0.1 import when valid. Apply foreign keys, unique IDs, per-investigation duplicate file/hash handling and explicit enum/check constraints.
- Source files and extracted content live as files beneath `backend/data`, with paths and SHA-256 stored in SQLite. Each extraction segment retains a page, line or paragraph location where available.
- Evidence categories are Source Material, Extracted Facts, Verified Facts, Interpretations and Hypotheses. Verification state is a separate field, including Unknown/Unresolved. Extraction never creates a Verified Fact. Every entry carries a provenance type/note and optional source-document/location links.

## LostData processing

- Validate supported extensions *and* content signatures on the server, enforce count/size limits, reject unsafe names/paths and malformed documents, and surface failures instead of implying success.
- Use PyMuPDF for PDF pages, python-docx for DOCX, strict UTF-8 text decoding for TXT/Markdown, Pillow + Tesseract for images, and page rendering + Tesseract for scanned PDF pages where available.
- Save processing status, extraction method, warnings, confidence where meaningful, timestamps and text-file location. The UI polls status and displays the extracted source beside a safe original-file download.
- Implement a deterministic, explainable keyword-presence comparison against user-provided requirements. Each finding is Present in source, Not found in supplied material, Ambiguous, Incomplete or Unable to determine, with terms, matched source excerpt/location and a limits statement. This is not semantic recovery, independent verification or proof that absent information never existed.
- Allow the user to save selected findings into the ledger. Present findings become unverified Extracted Facts; non-present/gap results remain Unresolved analysis/interpretation records and never become facts about the real world.

## Browser-data migration and recovery

- Add explicit export/import controls. Export v0.1 records and IndexedDB attachment bytes to a versioned JSON backup; import each investigation without replacing existing records.
- The same-browser migration reads `origin.investigations.v1` and IndexedDB `origin.local-files.v1` / `attachments`; preserve IDs, metadata and file bytes where possible. Report duplicates and per-record/per-file failures. Never clear the old browser stores.
- API backup/import is bounded, validates names and sizes, checks source signatures, and quarantines unsupported legacy content from extraction while retaining original bytes when safe to store.

## Validation and delivery

- Add automated API/model/extraction/migration tests with generated synthetic PDF, DOCX, TXT/Markdown, raster and scanned-PDF fixtures; no private user documents.
- Exercise backend startup, migration, CRUD across restart, upload signatures/size limits, extraction results/errors, OCR, keyword classifications, provenance/status separation and import idempotency.
- Run frontend install, typecheck, lint and production build; run backend tests and HTTP integration tests against temporary SQLite/storage paths; smoke-test all frontend routes and responsive structure by source/HTTP checks.
- Update README/TODO with exact commands, supported limits, test results and limitations. Keep Python data and environment files untracked. Generate and integrity-check a source-only ZIP; push a final canonical `main` checkpoint. Do not enable one-way Webdev server/database features or publish without an explicit deployment request.
