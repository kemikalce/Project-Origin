# ORIGIN Web v0.2 — Delivery status

## Baseline and preservation

- **Preserved:** v0.1 checkpoint `980686c2684903c2ab52d66e494694c149f83efb` remains in Git history. This delivery is incremental on `main`; it does not replace the v0.1 foundation or start v0.3.
- **Retained:** dashboard, navigation, light/dark themes, responsive layouts, investigation workflows and legacy browser storage remain in the source. Invisible Observer, TimeLens, PatternMind and KnowledgeBridge remain **Planned · not operational**.

## Backend, migration and recovery

- **Implemented and tested:** local FastAPI + SQLAlchemy + SQLite investigation/source/extraction/Ledger/LostData persistence; Alembic initial schema migration; safe file storage, validation and recovery/import routes.
- **Browser verified (isolated Chromium, 390×844):** Settings export included the exact 73-byte IndexedDB attachment payload. Import to SQLite retained exact attachment bytes and SHA-256 `2368843ad7242e7911763045c8057fe17bf5963c055afeb30c5dac64cc2c0146`; repeat import reported a duplicate; original localStorage and IndexedDB data remained unchanged.
- **Restart verified:** the backend was restarted against the same SQLite file and the full browser workflow’s four Ledger entries, statuses and annotation persisted. The managed Next development server was restarted too; post-restart Chromium assertions confirmed the investigation’s four entries, all status options, annotation, legacy browser record and attachment bytes.
- **Limitation:** export can recover only attachment bytes still available in the user's browser profile. Import does not clear browser data; users should retain and verify their recovery export.

## Evidence Ledger

- **Browser verified:** distinct Source Material, Extracted Facts, Verified Facts, Interpretations and Hypotheses categories; user-editable Unverified, Verified, Disputed and Unresolved statuses; source-document selection, relevant location and source notes; saved findings and provenance visible after service restart.
- Extraction and LostData analysis are not silently promoted to verified claims. Provenance and original source/location remain attached when available.

## LostData and extraction

- **Implemented and automated-tested:** upload, extraction status/text/source access, research requirement input, deterministic gap analysis, reviewable findings and saving selected findings to the Ledger. Labels are qualified as Present in source, Not found in supplied material, Ambiguous, Incomplete or Unable to determine; missing terms are not represented as proof of historical absence, and the system does not fabricate missing content.
- **Automated-tested with synthetic inputs:** PDF, DOCX, TXT, Markdown, PNG/JPG image OCR with Tesseract, and scanned-PDF OCR; extraction failures/warnings and source locations are represented. OCR and keyword-overlap results require human review and do not establish semantic entailment.

## Validation results

- **Passed:** `pnpm typecheck`.
- **Passed:** `pnpm lint`.
- **Passed:** production `pnpm build` (final source; managed dev server stopped for the build and restarted afterward).
- **Passed:** backend suite, 11 tests (`cd backend && PYTHONPATH=app .venv/bin/pytest -q tests`); one Starlette/httpx deprecation warning.
- **Passed:** isolated Alembic migration to a clean SQLite database; HTTP frontend/API health checks; API regression checks for upload serialization and Ledger statuses.
- **Passed:** real-browser v0.1 recovery and investigation-to-Ledger workflow before and after service restarts. Chromium mobile viewport 390×844 showed no horizontal overflow.
- **Not performed:** testing on a physical Android handset/browser. Chromium viewport emulation is not a substitute for a device test.

## Controlled-use limitations

- SQLite and local file storage are for local development or controlled use, not unrestricted public multi-user deployment. There is no account system, access control, remote synchronization or encryption-at-rest claim.
- Four non-operational workspaces remain visibly marked **Planned · not operational**. LostData uses deterministic keyword overlap, not semantic fact-checking; extraction/OCR can be incomplete or incorrect.

## Delivery

- Complete source archive: `/home/ubuntu/origin-web-v0.2-source.zip` (rebuilt from final source and ZIP integrity checked; excludes runtime databases and caches).
- v0.1 checkpoint remains preserved separately in Git history; the incremental v0.2 delivery checkpoint is recorded after the final push.
