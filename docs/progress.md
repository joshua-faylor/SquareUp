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
| 7. Reliability | Implemented; recovery config pending | 210-second reconnect window, resume token flow, host migration, crash snapshot store, TTLs, tombstones and Supabase migration. Schema applied; Render service is live, but owner entry of the service-role key and crash-recovery failure injection remain. |
| 8. PWA and hosted RC | Complete | Public repository, GitHub Pages and Render free service are live. Health check passed. Browser smoke test created a room, marked ready, started a stage and rendered the arena. Room-state initialization fix is in `d02008e`; local leave and schema-backed lifecycle-message handling are in `505487f`. A final URL-cleanup refinement is undergoing hosted verification. |
| 9. Production verification | In progress | Automated checks pass. Complete remaining acceptance matrix items, configure and test crash recovery, run actual iOS/Android and eight-human playtests, fix observed issues, then seek separate v1.0 approval. |

## Completed decisions

- Stayed with the documented free stack: static client, free Node WebSocket service, and free Supabase recovery storage.
- Kept reconstructed game content labeled as implementation decisions rather than historical approval.
- Added recovery only behind server credentials; no browser code receives the Supabase service role.
- Used the free GitHub Pages, Render and Supabase tiers; no paid service or secret was published.

## Current gate

The hosted RC is reviewable, with owner-only setup still required for Supabase recovery. Do not certify v1.0 until the service credential is configured and recovery tested, the eight-human playtest and actual device coverage are complete, and the resulting issues are fixed.
