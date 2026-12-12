# Changelog

## 0.1.0 — hosted release candidate (2026-12-11)

- Built the React/Phaser client, authoritative Colyseus rooms and shared game data/simulation packages.
- Added six reconstructed maps, classes, enemy and boss encounters, progression, awards, lobby, settings, touch controls, PWA shell and responsive layouts.
- Added room rejoin and optional Supabase crash recovery; applied the server-only recovery schema to the `SQUAREUP` project.
- Added lint, build, unit/integration checks, CI and manual free-tier deployment descriptors.
- Published the free-tier GitHub Pages client and Render authoritative server; health, room creation, readiness, stage launch and arena rendering were verified in the hosted browser.
- Fixed local room cleanup, server lifecycle message handling and stale room-code URL state on leave.
- Published the current client through GitHub Pages and verified two-client room creation, join, ready-state synchronization, stage launch, arena rendering, host leadership transfer and room URL cleanup against the free Render server.
- CI and the Pages deploy workflow both passed on `f269009`.
- Validation: lint/build pass; 11 automated tests pass; desktop, phone portrait, lobby and landscape gameplay screenshots reviewed.
- Supabase schema is applied, but the service-role key must still be entered by the owner to enable crash recovery. Eight-human test and remaining device/acceptance checks remain. This is not v1.0.
