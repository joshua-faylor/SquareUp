# Test evidence

Updated 2026-12-11 (America/Denver). Commands were run from the repository root in the local development environment.

| Command / inspection | Result | Evidence and limits |
|---|---|---|
| `npm run lint` | Pass | ESLint completed without diagnostics. |
| `npm run build` | Pass | Includes TypeScript project build and production builds for client/server. Phaser gameplay chunk is 1.50 MB minified (346 kB gzip); Vite reports its >500 kB advisory only for this lazy-loaded chunk. |
| `npm test` | Pass: 11 tests | 3 client state-normalization tests, 5 simulation tests and 3 real Colyseus integration tests passed, including private code join/readiness, eight-client limit and dropped-client rejoin. The sandboxed run could not open its local listener (`EPERM`); the requested suite passed with the authorized elevated runner. Colyseus SDK emits expected reconnection/host-migration warnings in the integration harness. |
| `npm audit --omit=dev` | No high/critical production advisories | 9 low/moderate transitive advisories remain in the installed Colyseus dependency graph (`elliptic` and `uuid`); a suggested forced fix crosses a Colyseus major version and was not applied. Re-run before publication because the advisory database changes. |
| Responsive screenshot review | Reviewed | Homepage at desktop and 390×844 portrait; lobby at phone size; gameplay at 844×390 landscape. Fixed a phone hero overlap and gameplay viewport sizing, then rechecked the changed screens. This is visual QA, not a substitute for actual device testing. |
| Supabase migration | Success | Applied the versioned room recovery schema in the logged-in healthy `SQUAREUP` project. Runtime service-role credentials have not been entered into Render, so server-side crash recovery is disabled. |
| GitHub Actions | Pass | CI run for `40dce81` passed. GitHub Pages deploy run [#4](https://github.com/joshua-faylor/SquareUp/actions/runs/48930964979) succeeded for client commit `f269009`. |
| Render server | Pass | Free `squareup-server` service is Live; `/health` returned `{"status":"ok","game":"squareup"}`. Latest server deployment is `d02008e`. |
| Hosted browser smoke | Pass with scope limits | On the current Pages client and live Render service, two independent browser clients created/joined room `MHAZ2W`, synchronized readiness, and both entered the Verdant Ruins stage. Both rendered the Phaser arena; browser logs showed no errors/warnings. Host departure displayed leadership transfer for the remaining player. Room exit returned the client to the base URL and the subsequent join form had no prefilled code. An earlier single-player idle session ended after 19 seconds; this is not a balance result. An in-flight pre-fix reconnect returned CORS/522 during deployment; fresh clients work, but server-restart reconnection remains unverified. |

The full acceptance matrix in `docs/testing.md` is not complete. In particular, no configured Supabase crash-recovery test, latency/load sweep, iOS/Android device test, 60-minute session, or eight-human playtest has run. Do not represent those as passed.
