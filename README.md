# ORIGIN Web v0.2 — Evidence Intelligence and LostData

ORIGIN v0.2 incrementally extends the existing Next.js 15 / React 19 / TypeScript / Tailwind application. It adds a local FastAPI + SQLite backend, a provenance-aware Evidence Ledger, document extraction/OCR and deterministic LostData requirement checks. Four other modules remain **Planned · not operational**.

## Project structure

```text
src/app/                    Next.js dashboard, investigations, modules, Ledger and settings
src/components/              Shared shell, investigation composer and LostData workflow
src/lib/api.ts               Browser-safe API client and v0.1 recovery export/import
src/lib/storage.ts           Legacy localStorage/IndexedDB compatibility and explicit clear
backend/app/main.py          FastAPI routes and local persistence orchestration
backend/app/models/          SQLAlchemy entities and category/status constraints
backend/app/extraction/      PDF, DOCX, UTF-8 and Tesseract OCR extraction
backend/app/lostdata/        Deterministic keyword-overlap gap analysis
backend/migrations/          Alembic environment and initial schema revision
backend/tests/               API, persistence, recovery, extraction/OCR and gap tests
```

## Requirements

- Node.js 20 or later and pnpm 11.25.x (pinned by the project).
- Python 3.11 or later (tested with Python 3.12).
- Tesseract OCR with English language data for image and scanned-PDF OCR. On Debian/Ubuntu: `sudo apt-get install tesseract-ocr tesseract-ocr-eng`.

## Install and run locally

From the project root:

```bash
pnpm install --frozen-lockfile
cp .env.example .env.local
python3 -m venv backend/.venv
backend/.venv/bin/pip install -r backend/requirements.txt
```

The example configures a 10 MiB per-file limit, local SQLite under `backend/data/`, localhost CORS on port 3000 and `NEXT_PUBLIC_ORIGIN_API_BASE_URL=http://127.0.0.1:8000/api`. It contains no secrets; the public API URL is not a credential.

Run Alembic once, then start the API in terminal 1 (from project root):

```bash
set -a; source .env.local; set +a
PYTHONPATH=backend backend/.venv/bin/alembic -c backend/alembic.ini upgrade head
PYTHONPATH=backend backend/.venv/bin/uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000
```

In terminal 2, also from project root:

```bash
pnpm dev
```

Open `http://localhost:3000`. Check the service at `http://127.0.0.1:8000/api/health`. To validate the project:

```bash
pnpm typecheck
pnpm lint
pnpm build
cd backend
PYTHONPATH=app .venv/bin/pytest -q tests
```

For an Android phone on the same Wi-Fi, use the computer's LAN address for the frontend and API (for example `http://192.168.x.x:3000` and `http://192.168.x.x:8000/api`), bind Uvicorn to `0.0.0.0`, set `NEXT_PUBLIC_ORIGIN_API_BASE_URL` to the reachable API address, and add the frontend origin to `ORIGIN_CORS_ORIGINS`. Restart both services after changing environment variables. Limit firewall access to a trusted LAN; this is not an open public deployment setup.

## Data model and privacy

SQLite stores investigations, source metadata, extraction records, ledger entries, LostData analyses and findings. Original files and extracted page-segment JSON live under the local storage directory; SHA-256 is recorded for each uploaded file. There is no account system, access control, remote synchronization or encryption-at-rest claim. SQLite and local files are intended for **local development or controlled use**, not unrestricted public multi-user deployment. Back up the data directory separately.

The server checks supported extensions, signatures for PDF/images/DOCX, DOCX package structure, configured size and per-investigation file limits. Filenames are reduced to basenames and storage paths use generated IDs. CORS defaults to localhost origins.

## Extraction and LostData

Supported input: PDF, DOCX, TXT, Markdown, PNG, JPG/JPEG and WebP. PyMuPDF extracts PDF text page-by-page and renders scanned pages for Tesseract OCR when selectable text is absent. `python-docx` reads paragraphs and tables; text files use strict UTF-8; image OCR can report confidence. Errors, warnings and processing status are retained. OCR can be wrong; compare it with the supplied original.

LostData compares each user-stated requirement against extracted text with keyword overlap. It classifies results as Present in source, Not found in supplied material, Ambiguous, Incomplete or Unable to determine, with explanation, matched/missing terms and a source excerpt/location where available. These are heuristic labels, not semantic fact-checking. “Not found” means the queried terms were not found in the extracted material; it does not prove that information never existed. Extracted text and saved findings are unverified.

## Evidence Ledger

The Ledger distinguishes Source Material, Extracted Facts, Verified Facts, Interpretations and Hypotheses. It retains provenance type/note, optional source/location, confidence and verification status. No extraction or analysis is automatically verified; changes are user-triggered. The backend also supports Unresolved and Disputed verification statuses.

## v0.1 data recovery

The legacy stores are `localStorage` key `origin.investigations.v1` and IndexedDB database `origin.local-files.v1`, store `attachments`. While the original browser profile is available, open **Settings → Export v0.1**. The JSON includes attachment bytes when IndexedDB can provide them. Store the export safely, then import it with **Choose export**. IDs are retained where practical, duplicate investigation IDs are skipped, and per-file outcomes are reported. Import never clears browser storage. If the browser already evicted an attachment, its bytes cannot be recovered; the record is reported with that limitation. Keep the recovery JSON until imported originals have been checked.

## Verification performed for this delivery

The Settings export/import flow and investigation workflow were exercised in isolated Chromium at 390×844. Export contained the exact 73-byte synthetic IndexedDB attachment; import retained its bytes and SHA-256 (`2368843ad7242e7911763045c8057fe17bf5963c055afeb30c5dac64cc2c0146`), repeat import was identified as a duplicate, and the original localStorage record and IndexedDB bytes remained unchanged. The browser workflow then created an investigation, uploaded and extracted a synthetic source, ran LostData, saved findings/excerpts, added a source/location/note annotation, and persisted Unverified, Verified, Disputed and Unresolved entries. After restarting both the FastAPI process and managed frontend, Chromium confirmed all four entries, all four status choices, the source annotation, and the 73-byte legacy browser attachment still present. At 390×844, document width remained 390px (no horizontal overflow). This was a desktop Chromium viewport emulation, not a physical Android-device test.

Final validation for this delivery: frontend typecheck, lint and production build; backend tests; an isolated Alembic upgrade; HTTP health checks; and ZIP archive integrity. The backend suite covers synthetic PDF, DOCX, TXT, Markdown, image OCR and scanned-PDF OCR, plus qualified gap classifications and restart/recovery cases. See `TODO.md` for the detailed pass results and limitations.

## Other modules

Invisible Observer, TimeLens, PatternMind and KnowledgeBridge remain **Planned · not operational**. LostData is the only operational intelligence workflow in v0.2.
