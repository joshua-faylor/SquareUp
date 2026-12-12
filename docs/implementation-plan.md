# Milestones and acceptance plan

Milestone status and evidence are tracked in [progress.md](progress.md). Local milestones 1–6 are implemented; reliability code and Supabase schema are prepared, while credentials and crash-failure injection remain. Hosted RC publication awaits owner approval. Milestones 9 and v1.0 remain gated on actual device coverage and the eight-human playtest.

## Acceptance and verification

Vitest unit and Colyseus integration tests exist. Add broad protocol, progression, boss, reconnect and failure-injection coverage; use browser automation and simulated clients as practical. Every test must record exact command, result, date, environment and evidence. Do not fabricate. Required eight concurrent human players; 80 is stretch. Target 60 FPS, 30 minimum on supported test devices; server tick 30 Hz generally under 33.3 ms, 20 Hz state updates; 60-minute continuous session; no unhandled normal errors. Test 30/80/150/250/400 ms RTT, jitter, reconnect, background. Actual iOS and Android landscape touch and desktop, screenshots of all screens and sizes, contrast and no clipping. Human eight-player session is required before v1.0; automated bots cannot substitute.

| ID | Test | Expected |
|---|---|---|
| AT-01 | Room create/join 1–8 | 9th rejected; name/code validation |
| AT-02 | Unique colors and readiness | Atomic selection; reset affected readiness |
| AT-03 | Host disconnect | Immediate ordered migration, no reclaim |
| AT-04 | Input and collision | Independent sticks; no overlap, swept bullets and range |
| AT-05 | Shared damage | Concurrent hits reduce one HP state |
| AT-06 | Class abilities | Grenade equal AOE; stun immunity; strongest heal only |
| AT-07 | Class switch | Absolute capped HP, ready ability, existing effects finish |
| AT-08 | Eight enemies | All distinct AI, telegraphs, leashes, no drops |
| AT-09 | Six maps | Distinct geometry, 14 CP, 3–4 min travel, 10–15 min target |
| AT-10 | Boss attacks | All 25, phases, fair warnings, no contact damage |
| AT-11 | Checkpoint activation | Clear encounter, all active living, half missing HP, downed teleport |
| AT-12 | Boss lock | No exits or new CP; outsiders may enter; health retained |
| AT-13 | Revival | Multiple helpers faster, interruption retains progress, full HP |
| AT-14 | Ordinary wipe | 5s, restore CP stats/time, dead enemies remain, boss reset |
| AT-15 | No CP or third wipe | Failure lobby, reset stage |
| AT-16 | Last projectile | Victory during 5s countdown |
| AT-17 | Disconnected damage | 30s vulnerable then diminishing protection; dead reconnect downed |
| AT-18 | AFK/settings | No protection, fixed deadlines, downed exemption |
| AT-19 | Empty room | Suspend simulation; deadlines continue; destroy when expired |
| AT-20 | Crash | Restore durable snapshot without wipe penalty; outage playable |
| AT-21 | Awards | All eligible players, join order, host skip, stats rollback |
| AT-22 | Settings | Instant persistence, graphics parity, high contrast, preview |
| AT-23 | PWA | Offline menus, safe updates, rotate and fullscreen fallback |
| AT-24 | Security | Malformed/flooded/unauthorized requests rejected |
| AT-25 | Deployment | HTTPS/WSS, cold start, maintenance, no secrets |
| AT-26 | Load and human test | Eight simulated and eight real players; evidence; 80 stretch |
