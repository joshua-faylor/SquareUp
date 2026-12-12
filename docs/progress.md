# Progress

Updated 2026-12-11 (America/Denver). The implementation has reached a local release-candidate state; it is not a v1.0 release.

## Milestones

| Milestone | State | Evidence / notes |
|---|---|---|
| 1. Foundation | Complete | npm workspaces, typed shared rules/data, Vite/React/Phaser client, Colyseus server, CI workflow and free-tier deployment descriptors. |
| 2. Multiplayer | Complete locally | Private six-character rooms, lobby, 1–8 clients, readiness, unique colors, migration and reconnect; integration-tested at eight clients. |
| 3. Combat | Complete locally | Server-authoritative movement, collision, projectiles, three class abilities, eight enemy types, revives and wipes. |
| 4. Maps and progression | Complete locally | Six map definitions, checkpoint encounters, class-switch checkpoint rules, room progression and stage stats. Geometry and numerical tuning still need human playtests. |
| 5. Bosses | Complete locally | Six bosses, 25 named attack definitions, phases, warning shapes and attack-specific server damage. Balance and device performance remain to be measured with players. |
| 6. UI and visual QA | Complete locally | Home, lobby, guide, settings and gameplay; desktop and mobile layouts were inspected and corrected at phone portrait and landscape sizes. |
| 7. Reliability | Implemented; external config pending | 210-second reconnect window, resume token flow, host migration, crash snapshot store, TTLs, tombstones and Supabase migration. Schema applied; Render still needs secret configuration. Crash recovery against a configured Supabase instance has not been exercised. |
| 8. PWA and hosted RC | Prepared; awaiting publication approval | Manifest, offline shell, icons, cache, CI and manual Pages workflow; Render free blueprint. No remote repository, Pages deployment or Render service exists yet. |
| 9. Production verification | Not started | Complete the 26-item acceptance matrix, real iOS/Android and eight-human playtests, fix observed issues, then seek separate v1.0 approval. |

## Completed decisions

- Stayed with the documented free stack: static client, free Node WebSocket service, and free Supabase recovery storage.
- Kept reconstructed game content labeled as implementation decisions rather than historical approval.
- Added recovery only behind server credentials; no browser code receives the Supabase service role.
- Did not create a paid service, expose secrets, or publish a production deployment.

## Current gate

Local implementation and checks are reviewable. The project instructions require approval before hosting/publication. At the end of this local milestone, request approval to create/publish the GitHub repository and hosted release candidate, then configure Render with Supabase credentials through its secret settings. Do not certify v1.0 until the eight-human playtest and fixes are complete.
