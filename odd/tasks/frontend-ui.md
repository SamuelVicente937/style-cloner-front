# Frontend UI (Sprint 4)

Objective: implement the Style-Cloner frontend on top of the merged backend API. Branch: `feat/frontend-ui`. Delivery: ask-on-risk (local work-unit commits; push/PR on request). Test runner: Vitest + Testing Library (`bun run test`).

## Specs

- S1: Connect `useAnalyze` to `POST /api/analyze` (user-accepted next step: "¿Arrancamos por conectar `useAnalyze` a `POST /api/analyze`?" → "arranca brooo, haz todo, pruebas").
- S2: Implement the five stub components (`UrlInput`, `PalettePreview`, `TypographyPreview`, `OutputTabs`, `DownloadButton`) and the Home page ("haz todo").
- S3: Tests for the implemented behavior ("pruebas"). Set up a test runner, since none exists (AGENTS.md: "if you add tests as part of Sprint 4 work, you also need to set up the runner as its own task").
- S4: Downloads resolve the backend-relative `downloadUrl` against `VITE_API_URL`, not the frontend origin (AGENTS.md).
- S5 (assumption): `OutputTabs` previews exactly the `tokens.css` / `tokens.json` the backend generator puts in the ZIP.

## Tasks

| ID | Specs | Route | Status | Commit |
|----|-------|-------|--------|--------|
| T1 | S3 | inline | done | 47b583f |
| T2 | S1 | inline | done | b828dfa |
| T3 | S2 | inline | done | 717b142 |
| T4 | S2, S4, S5 | inline | done | 0cdb1a1 |
| T5 | S2 | inline | done | cae7ff5 |

Route evidence: no Writer trigger (units depend on each other / under ~100 lines each); all inline.
Risk: item 5 (adds dev dependencies: vitest, jsdom, Testing Library).

## Log

- L1 (2026-12-06): "arranca brooo, haz todo, pruebas y leugo apaga la compu"
- L2: Vitest 3 is incompatible with Vite 8; installed Vitest 5.1.2 (peer `vite ^6.4 || ^7 || ^8`). Lockfile lives in the outer Bun workspace (not versioned).
- L3: T4 differential check: lib/tokens output is byte-identical (SHA) to the real backend ZIP tokens.css/tokens.json, including escaped families and empty groups.
- L4: Real E2E (backend + vite preview + Puppeteer on stripe.com) found a backend bug: the parser emits #rrggbbaa but the generator only accepted #rrggbb, causing a 500. Fixed in style_cloner_back fix/generator-alpha-hex (f58ee1f). Rerun: palette, typography and tabs rendered; ZIP fetch returned 200 application/zip.
- L5: Open follow-up: Groq intermittently returns json_validate_failed or the wrong shape, surfacing as 500 "Internal server error" (upstream flakiness, not fixed). Independent verifier for Risk item 5 not run (user asked to finish and shut down).
- L6: Final checks: 33/33 tests, tsc -b exit 0, oxlint clean, vite build ok. Nothing pushed.
