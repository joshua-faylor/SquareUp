# SquareUp hosted release-candidate playtest

Use this guide with the public candidate at <https://joshua-faylor.github.io/SquareUp/>. The current release is a playtest candidate, not v1.0. Hosting uses free tiers and may have a cold start; allow up to a minute for the first room request. Do not share the Supabase secret, and avoid recording participant personal information.

## Required session

- Eight human players join one room at the same time: one host and seven guests. Automated clients do not count.
- Run for at least 60 minutes. Capture start/end times and note any disconnect, crash, server restart, or room recreation.
- Include real iOS and Android landscape touch devices and a desktop keyboard/mouse client during acceptance. Record OS/device/browser and viewport; browser emulation does not count as a device test.
- Try all three classes, at least two maps, one checkpoint, one boss encounter, a revive, and an ordinary wipe/retry. Exercise movement, aiming/firing, ability, class swap, color uniqueness, readiness and leaving/rejoining.
- Keep screenshots of home, lobby, gameplay and result/retry screens at the actual device dimensions. Hide or crop room codes before sharing screenshots outside the group.

## Session flow

1. Open the link on all devices. Confirm no account or installation is required to join. The host creates a room; seven guests join by code or invite link.
2. Check names, unique colors, role selection, host-only map choice and readiness. Have one guest leave and rejoin before launch.
3. Play a stage together. Rotate movement, aiming and ability use. Watch for clipping, unreadable text, input dead zones, desync, unfair attack telegraphs, incorrect damage, freezes or frame-rate drops.
4. Trigger checkpoint, class change, revive, wipe/retry and boss. Confirm all clients show consistent players, health, encounter and progression state.
5. If safe to do so, have the host leave during the session and confirm ordered leadership transfer. Avoid force-restarting the live server during the required human session; test server-crash recovery separately after configuring Supabase.
6. At 60 minutes, stop and review the issue log together. Do not certify v1.0 until every blocking/major issue is fixed and the required checks are repeated.

## Record each finding

| Field | Value |
|---|---|
| Issue ID / date / AT ID | |
| Device, OS, browser, viewport | |
| Repro steps and expected result | |
| Actual result, frequency and affected players | |
| Screenshot/video reference (room code hidden) | |
| Severity: blocker / major / minor / polish | |
| Fixed commit and retest result | |

Use the acceptance IDs in `docs/testing.md`. Also record total concurrent players, session duration, cold-start delay, disconnect/rejoin behavior, rough FPS observations, map/boss reached, and any unhandled browser/server error. Add findings to `docs/known-issues.md`, fix them, and update `docs/test-results.md` with evidence. Eight players playing a single short round does not satisfy the separate 60-minute session or device checks.
