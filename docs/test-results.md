# Test evidence

Updated 2026-12-11 (America/Denver). Commands were run from the repository root in the local development environment.

| Command / inspection | Result | Evidence and limits |
|---|---|---|
| `npm run lint` | Pass | ESLint completed without diagnostics. |
| `npm run build` | Pass | Includes TypeScript project build and production builds for client/server. Phaser gameplay chunk is 1.50 MB minified (346 kB gzip); Vite reports its >500 kB advisory only for this lazy-loaded chunk. |
| `npm test` | Pass: 8 tests | 5 simulation tests and 3 real Colyseus integration tests passed, including private code join/readiness, eight-client limit and dropped-client rejoin. Requires local network listeners, so it was run with the authorized elevated test runner. Colyseus SDK emitted harmless unregistered-message warnings in the test harness. |
| `npm audit --omit=dev` | No high/critical production advisories | 9 low/moderate transitive advisories remain in the installed Colyseus dependency graph (`elliptic` and `uuid`); a suggested forced fix crosses a Colyseus major version and was not applied. Re-run before publication because the advisory database changes. |
| Responsive screenshot review | Reviewed | Homepage at desktop and 390×844 portrait; lobby at phone size; gameplay at 844×390 landscape. Fixed a phone hero overlap and gameplay viewport sizing, then rechecked the changed screens. This is visual QA, not a substitute for actual device testing. |
| Supabase migration | Success | Applied the versioned room recovery schema in the logged-in healthy `SQUAREUP` project. SQL Editor reported “Success. No rows returned.” |
| Render dashboard | Read-only check | Logged-in workspace currently has no services. No service created or deployment started. |

The full acceptance matrix in `docs/testing.md` is not complete. In particular, no configured Supabase crash-recovery test, latency/load sweep, iOS/Android device test, 60-minute session, or eight-human playtest has run. Do not represent those as passed.
