# Hosting, security and operations

## Free release shape

- Client: GitHub Pages at `https://joshua-faylor.github.io/SquareUp/` (Vite base `/SquareUp/`). A manual workflow is prepared at `.github/workflows/deploy-pages.yml`.
- Authoritative Node/Colyseus server: Render free web service using `render.yaml` and `/health`.
- Temporary crash recovery: Supabase free project. Migration `supabase/migrations/202612110001_room_recovery.sql` is applied to the healthy `SQUAREUP` project. Runtime keys are not in source.
- Total hosting budget: $0. No paid upgrades or add-ons.

The user requested GitHub connector work under `joshua-faylor` and the logged-in Chrome sessions for Supabase/Render. The Supabase migration is applied. Render currently has no services and there is no published repository or hosted client. The workspace instructions require approval before publication/deployment; stop before creating/publishing a service. After approval, create/connect the repository, set Pages source and secrets, create the free Render blueprint, set `VITE_SERVER_URL`, `CLIENT_ORIGINS`, `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`, then run the hosted checks. The Supabase service key must only be entered in Render secret settings and must never be committed or sent in chat.

## Runtime configuration

`.env.example` contains only non-secret placeholders. For local server recovery testing, configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in an ignored server-only environment file. The browser only receives `VITE_SERVER_URL`. Production `CLIENT_ORIGINS` must list the actual Pages origin. Use HTTPS/WSS, validate origin and messages, sanitize names, use cryptographically random codes and hashed resume tokens, and do not add analytics/accounts.

Initial intent: 10 rooms configurable, 8 players each, 60 input messages/s/player, 10 failed joins/minute/IP and 5 creates/minute/IP with shared Wi-Fi safeguards. Reject new rooms at capacity while protecting existing rooms. The implemented join lookup has a 10/minute/IP limiter; server-wide room/create limits and shared-IP testing still need verification.

## Free-tier behavior

Render free services can sleep/restart and cause cold-start delays; there is no availability guarantee. Do not use artificial keepalive traffic. Show the wake/retry status. Supabase free usage and inactivity limits can change; verify current terms before launch. Supabase crash restoration requires a configured server key. A hosted release candidate is for playtesting only, not production availability.

## PWA and release

The manifest, install icons, offline app shell and six local map assets are prepared. Offline access is limited to home/help/settings; rooms still require the server. Cache versions need review when deploying client/server protocol changes. CI runs lint/build/tests on pushes and PRs; Pages deployment remains manual.

No GitHub repository or Render service exists yet. Once release approval arrives, deploy the hosted RC, exercise health/cold-start/reconnect/security, and capture live screenshots before asking eight people to play. Do not certify v1.0 until the eight-human playtest issues are fixed and owner approval is granted.
