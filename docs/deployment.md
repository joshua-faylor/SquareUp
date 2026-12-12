# Hosting, security and operations

## Free release shape

- Client: GitHub Pages at `https://joshua-faylor.github.io/SquareUp/` (Vite base `/SquareUp/`). A manual workflow is prepared at `.github/workflows/deploy-pages.yml`.
- Authoritative Node/Colyseus server: Render free web service using `render.yaml` and `/health`.
- Temporary crash recovery: Supabase free project. Migration `supabase/migrations/202612110001_room_recovery.sql` is applied to the healthy `SQUAREUP` project. Runtime keys are not in source.
- Total hosting budget: $0. No paid upgrades or add-ons.

The source repository is [joshua-faylor/SquareUp](https://github.com/joshua-faylor/SquareUp); the published client is [GitHub Pages](https://joshua-faylor.github.io/SquareUp/), and the free authoritative server health endpoint is [Render](https://squareup-server.onrender.com/health). The Supabase migration is applied in the healthy `SQUAREUP` project. Live health and browser create-room/lobby/stage checks have passed. The Supabase URL is a public project identifier; the service-role key remains owner-entered in Render’s secret settings and must never be committed or sent in chat. Until the owner adds that key, the service continues to host multiplayer but optional crash recovery is disabled.

## Runtime configuration

`.env.example` contains only non-secret placeholders. For local server recovery testing, configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in an ignored server-only environment file. The browser only receives `VITE_SERVER_URL`. Production `CLIENT_ORIGINS` must list the actual Pages origin. Use HTTPS/WSS, validate origin and messages, sanitize names, use cryptographically random codes and hashed resume tokens, and do not add analytics/accounts.

Initial intent: 10 rooms configurable, 8 players each, 60 input messages/s/player, 10 failed joins/minute/IP and 5 creates/minute/IP with shared Wi-Fi safeguards. Reject new rooms at capacity while protecting existing rooms. The implemented join lookup has a 10/minute/IP limiter; server-wide room/create limits and shared-IP testing still need verification.

## Free-tier behavior

Render free services can sleep/restart and cause cold-start delays; there is no availability guarantee. Do not use artificial keepalive traffic. Show the wake/retry status. Supabase free usage and inactivity limits can change; verify current terms before launch. Supabase crash restoration requires a configured server key. A hosted release candidate is for playtesting only, not production availability.

## PWA and release

The manifest, install icons, offline app shell and six local map assets are prepared. Offline access is limited to home/help/settings; rooms still require the server. Cache versions need review when deploying client/server protocol changes. CI runs lint/build/tests on pushes and PRs; Pages deployment remains manual.

The hosted RC is live and deploys remain manual for GitHub Pages; Render service changes require a dashboard deploy. Health and room creation/readiness/stage launch were smoke-tested. Retest stale-token reconnect, configure and failure-test crash recovery after owner secret entry, then complete security/load/device checks and the eight-human test. Do not certify v1.0 until the playtest issues are fixed and owner approval is granted.
