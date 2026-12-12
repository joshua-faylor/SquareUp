# Known issues and release gates

- **No hosted release candidate yet.** GitHub repository/Pages publication and Render service creation are pending owner approval. Render currently has no services. A hosted deployment requires release approval.
- **Supabase runtime credentials are not configured.** The room-recovery schema is applied to the `SQUAREUP` project, but the server does not have its URL/service-role secret. The recovery code is therefore disabled until those secrets are installed in Render. Do not put them in source or chat.
- **Crash recovery is not integration-tested against Supabase.** Local reconnect and room membership are tested; crash snapshot restoration, expiry cleanup and recovery with real credentials still need a failure-injection run.
- **Coverage is early.** Eight automated tests pass, but the 26-item acceptance plan is incomplete. Mobile layouts were inspected in browser viewports, not on actual iOS/Android devices. No 60-minute/load/latency sweep or eight-human session has happened.
- **Balance is unmeasured.** Encounter composition, travel lengths, boss timings, enemy counts, revive speed and ability values have not been tuned with group play. Record measured changes after playtests.
- **Reconstructed source tables.** Exact historical enemy, award, attack and geometry tables were unavailable. Current content follows labeled implementation baselines in `docs/decisions.md`; review with the owner/playtesters before v1.0.
- **Large lazy gameplay bundle.** Phaser gameplay chunk is about 1.50 MB minified/346 kB gzip and triggers Vite's chunk-size advisory. It is loaded only on gameplay screens, but lower-end phone loading should be checked.
- **Dependency audit.** Production dependency graph has nine low/moderate transitive advisories from Colyseus dependencies. No high/critical production advisory was reported. Do not apply a forced major-version downgrade without compatibility tests.
- **Free-tier behavior.** Render can sleep or restart and adds cold-start delay; Supabase free project inactivity/limits must be monitored. The setup is $0 and has no availability guarantee. Never enable paid upgrades without explicit owner approval.
- **Playtest gate.** A release candidate is not v1.0. Fix all issues found in the required eight-human test before any v1.0 certification.
