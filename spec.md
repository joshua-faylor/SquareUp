# SquareUp | Master specification
Planning baseline: 55 interview rounds, December 2026. Mobile-first landscape cooperative PvE twin-stick PWA for 1–8 friends. Colored circles fight squares, explore six large maps, activate checkpoints, defeat unique bosses, receive humorous awards, return to lobby and repeat. No audio, accounts, persistent progression, chat, practice arena, minimap, PvP, monetization or paid infrastructure. Eight concurrent players required; 80 stretch. Target 10–15 minutes per stage, not a time limit.

## Authority and provenance
Latest owner decisions override earlier proposals and the historical original in sources/. Requirements in these docs are authoritative where supported by the interview. **Reconstructed** means exact early proposal was not accessible in the current context; it is a usable design baseline, not a claim of verbatim approval. **Tunable** values are initial engineering/balance defaults. Codex may refine these with evidence; material mechanic changes require approval. See docs/decisions.md for conflicts and gaps. All SVGs are reconstructed static references, not final assets or exact exports.

## Index
- [Agent instructions](AGENTS.md)
- [Gameplay](docs/gameplay.md), [Enemies](docs/enemies.md), [Maps](docs/maps.md), [Bosses](docs/bosses.md)
- [Multiplayer](docs/multiplayer.md), [UI/UX](docs/ui-ux.md), [Visual design](docs/visual-design.md), [Awards](docs/awards.md)
- [Architecture](docs/architecture.md), [Deployment](docs/deployment.md), [Testing](docs/testing.md)
- [Implementation plan](docs/implementation-plan.md), [Decisions](docs/decisions.md), [Progress](docs/progress.md)
- [Reference inventory](references/README.md), [Historical source](sources/COOP_ARENA_CODEX_SPEC.md)

## Release gate
Complete all six maps, six bosses and 25 attack patterns, eight enemy archetypes, three classes, 60+ awards, 12 colors and three graphics modes. Automated tests, screenshot review, real hosted release candidate, eight-player human test, fixes and owner-approved v1.0. No claims of verified capacity until measured.
