# SquareUp

SquareUp is a browser-based, 1–8 player co-op arena game. The client is a Vite, React and Phaser app; the Node/Colyseus server is authoritative for rooms, movement, encounters and combat. Shared TypeScript packages define game data and simulation rules.

## Local development

Requirements: Node.js 22 and npm.

```sh
npm ci
npm run dev
```

The Vite client runs at `http://localhost:5173/SquareUp/`; the game server listens at `ws://localhost:2567`. No account or paid service is needed for local play. See [deployment](docs/deployment.md) for the free-tier release setup and environment variables.

## Included

- Six reconstructed maps, three classes, eight enemy types, six bosses with 25 named attacks, 12 player colors and 60+ performance awards.
- Private code rooms, lobby readiness, eight-player cap, host migration, authoritative combat, reconnects and temporary server-side crash recovery.
- Desktop keyboard/mouse and landscape touch controls, settings, help, QR invites and PWA shell.

Content marked reconstructed in [the decision ledger](docs/decisions.md) is an implementation baseline where original source tables were unavailable; it is not a claim of historical approval.

## Current status

The hosted release candidate is available at [GitHub Pages](https://joshua-faylor.github.io/SquareUp/) with its authoritative free-tier server at [Render](https://squareup-server.onrender.com/health). The source repository is [joshua-faylor/SquareUp](https://github.com/joshua-faylor/SquareUp). Automated checks pass: lint, production build and 11 unit/integration tests. A live browser smoke test created a room, changed readiness, started a stage and rendered the arena. Responsive layouts were also inspected at desktop, phone portrait and landscape sizes.

The Supabase recovery schema is applied to the healthy `SQUAREUP` project, but crash recovery remains disabled until the owner enters the project service-role key in Render’s secret settings. The required eight-person human playtest, actual iOS/Android device coverage, crash-recovery exercise and remaining acceptance matrix are still release gates. This hosted build is a release candidate, not v1.0. See [progress](docs/progress.md), [test evidence](docs/test-results.md) and [known issues](docs/known-issues.md).
