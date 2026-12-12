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
| 8. PWA and hosted RC | Complete | Public repository, GitHub Pages and Render free service are live. Health check passed. The hosted two-client check created a private room, joined the second client, synchronized readiness both ways, started the authoritative stage on both clients, rendered both arenas, and observed host leadership transfer on departure. Console inspection found no errors or warnings. Leaving returns to the clean URL and an empty join-code field. Latest Pages publish is run 4 for `f269009` and passed. |
| 9. Production verification | In progress; human/service gates remain | Local lint, build and 11 automated tests pass; CI passes on `f269009`. To finish, enter the owner-managed Supabase service-role key into Render and verify crash recovery, run the remaining practical acceptance checks including actual iOS/Android devices and a 60-minute session, then conduct the required eight-human playtest and fix all findings. Only then consider v1.0 certification. |

## Completed decisions

- Stayed with the documented free stack: static client, free Node WebSocket service, and free Supabase recovery storage.
- Kept reconstructed game content labeled as implementation decisions rather than historical approval.
- Added recovery only behind server credentials; no browser code receives the Supabase service role.
- Used the free GitHub Pages, Render and Supabase tiers; no paid service or secret was published.

## Current gate

The hosted RC is reviewable at [GitHub Pages](https://joshua-faylor.github.io/SquareUp/), with the public source at [GitHub](https://github.com/joshua-faylor/SquareUp). Owner-only setup is still required to enable Supabase recovery: the service-role key must be entered directly in Render's secret settings, never shared in chat or source. Do not certify v1.0 until crash recovery is tested, device coverage and the eight-human playtest are complete, and the resulting issues are fixed.

The facilitator checklist for the eight-person/60-minute/device playtest is in `docs/playtest-guide.md`. Render's environment editor is staged with `SUPABASE_SERVICE_ROLE_KEY` as the key name and an empty value; the owner must enter the value and save/redeploy before recovery can be tested.
