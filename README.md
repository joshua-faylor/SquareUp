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

Local release-candidate implementation is built and tested. Lint, typecheck, production builds and eight automated unit/integration tests pass. Responsive screens were inspected in a desktop viewport and at phone and landscape sizes. The free-tier deployment files and Supabase recovery migration are prepared. The recovery schema is applied to the healthy `SQUAREUP` Supabase project.

No GitHub repository or Render service has been published/created. Hosted deployment and attaching private Supabase service credentials require release approval. The required eight-person human playtest, mobile-device coverage and full acceptance matrix remain before v1.0. See [progress](docs/progress.md), [test evidence](docs/test-results.md) and [known issues](docs/known-issues.md).
