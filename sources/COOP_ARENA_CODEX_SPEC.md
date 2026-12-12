# Cooperative Twin-Stick Arena Adventure — Codex Build Specification

Status: Implementation-ready product specification, v1.0 (2026-12-08)

## 1. Mission
Build a polished, mobile-first, landscape-oriented, real-time cooperative browser game for 1–8 players. Players are colored circles, enemies are squares, and the game uses dual floating touch joysticks. Teams explore a large themed top-down map, activate checkpoints, fight enemies, and defeat a unique boss to win the stage. Return to the lobby afterward and repeat with another map. The experience should be fun and demoable, not a skeletal prototype.

The user intends to publish the static client via GitHub Pages under the GitHub account `Joshua-Faylor` (confirm exact account and repository when connected). Do not claim repository creation or deployment until actually completed. A separately hosted real-time server is required. No durable database is required for v1.

## 2. Non-negotiable design rules
- 1–8 simultaneous cooperative players; shared, real-time enemy health and damage.
- Landscape gameplay, primarily touch phones; desktop keyboard/mouse fallback for development and accessibility.
- Floating movement joystick starts where the left thumb touches the left half; floating aim/fire joystick starts where the right thumb touches the right half. Joysticks track independent touch pointer IDs; do not hijack other touches. Right joystick fires continuously while dragged beyond a configurable dead zone and aims along its vector. Define optional tap-to-fire toward last aim direction to accommodate right-side taps; avoid firing unintentionally on ability buttons.
- Players are colored circles; enemies are distinct square shapes. Each player chooses an unused color in the current lobby. Player names are required and unique within a room after normalization (offer suffix suggestion on conflict).
- Classes: Damage, Defense, Support. Each has distinct health, movement, weapon cadence/damage/projectile style and one aimed special ability. Special ability button/gesture must be usable without stealing the right joystick pointer; prefer a compact dedicated ability button near the right edge, with aim using the last right-stick direction, plus drag-to-target preview for targeted support healing.
- Three major UI phases: home/help, create/join lobby, gameplay; victory returns to lobby. Help opens a dismissible card with X.
- Host chooses map and starts only when all connected players are ready. Every player selects a class and can customize color. Host is also a player. Joining via code and optionally QR/share URL.
- Maps have unique themed layouts, wide rooms connected by narrower walkways, blocked black void, 2–3 checkpoints, exploration, a distinct boss chamber, and different boss patterns. At least six selectable maps.
- Enemies and bosses display health bars above them, draining right-to-left; boss bar much wider. Local player HUD upper left: health changing green/yellow/red by remaining fraction; blue ability cooldown fills left-to-right. No minimap or noisy gameplay text.
- Downed players can be revived by living teammates within a radius. Progress resets when no rescuers remain in range or all rescuers are downed. More simultaneous rescuers reduce time; base revive duration increases with party size but is capped at 10 seconds.
- Boss has large health pool, distinct telegraphed AOE and dash/jump patterns. Dash warning is a red line/corridor; jump landing warning is a red circle; give fair delay and avoid unavoidable attacks.
- Boss defeat immediately ends the stage regardless of remaining regular enemies. Return to lobby with host choosing next map, everyone able to choose a new class and ready again.
- Checkpoints automatically save progress **in server memory for the current session only**; no persistent progression. Clearly define recovery after a team wipe below.

## 3. Technical architecture
Recommended monorepo:
```
/client             Vite + TypeScript + Phaser 3; React for menu/lobby overlays
/server             Node.js + TypeScript + Colyseus authoritative rooms
/shared             types, enums, balance constants, protocol validation
/maps               map definitions and procedural placement data
/tests              integration/e2e and multiplayer simulation tests
/docs               deployment and operations instructions
```
Use npm workspaces or pnpm workspaces consistently. Static frontend deploys to GitHub Pages; Colyseus runs on a separately hosted Node.js service supporting secure WebSockets (wss). Environment config: VITE_SERVER_URL (wss endpoint), server PORT, CORS allowed origin(s), optional PUBLIC_BASE_PATH. Never place secrets in the client. Configure Vite base path correctly for GitHub Pages project repositories. Include a local one-command dev workflow that runs client and server together.

Use a server-authoritative fixed-step simulation (target 20–30 ticks/sec) and client interpolation/rendering at device refresh rate. Clients send intent (movement vector, aim vector, firing state, special activation/target, revive intent where relevant), never authoritative damage or positions. Validate input bounds and rate-limit. Server simulates movement, collisions, bullets, AI, damage, healing, revive, boss phases, checkpoint activation, victory and room transitions. Broadcast snapshots/deltas with sequence/timestamp; use client-side local movement prediction/reconciliation if feasible, but correctness first. Handle reconnects gracefully with a short grace window; room state exists only while the session lives. Use stable player IDs distinct from display names.

No Bluetooth for v1: standard browser WebSockets over the internet are the transport. QR is a convenience for opening a room join URL. No database unless future persistent accounts/progression require it. No authentication for v1; room codes should be unpredictable, short, case-insensitive, and rate-limited. Do not expose admin actions to non-host clients. Use server-side map and class validation.

## 4. User flows and screens
### 4.1 Home
- Title, Play, How to Play.
- How to Play shows a modal card with concise touch controls, three classes, revive, checkpoints, boss victory; X in upper right, accessible close and Escape.
- Play goes immediately to create/join screen (no extra splash).

### 4.2 Create / Join screen
- Required player name field; trim, length 2–18 characters; sanitize display; show clear validation. Store name locally as convenience, but not game progress.
- Create Room primary button on top; Join Room button below; join code input appears for joining. Buttons disabled until valid name; joining additionally requires valid code.
- Creating generates code and joins creator as host. Joining with code enters same lobby immediately. Accept room URL parameter `?room=CODE` and prefill join flow; do not bypass required name.

### 4.3 Lobby
- Show room code, copy link and QR code, player list (up to eight), readiness, class and assigned color.
- Each player can select one of three classes and a unique available color; clearly disable taken colors. Automatically allocate from a colorblind-considerate palette of at least eight visually distinct colors; use outlines/labels for differentiation.
- Host selects one of six maps with preview/name/short description. Host can start only if 1–8 players are connected, each has class/color and every connected player (including host) is ready.
- Changing map resets ready state. Changing class or color also resets that player's ready state. Player joins/leaves reset host start eligibility as appropriate.
- If host disconnects, transfer host to longest-connected active player after grace window; if nobody remains, destroy room.
- On stage victory, return everyone to lobby, clear ready statuses, permit new map and class selection. **Class changes are unrestricted between stages.**

### 4.4 Gameplay
- Render world full screen; camera follows local player smoothly, clamps to map bounds, and reveals nearby map geometry. Each player sees their own camera.
- Player circles show distinct colors, small identifying names when near enough to be helpful; avoid permanent clutter.
- Enemies squares; enemy bars above squares. Boss larger distinct silhouette with wide bar above. No minimap.
- HUD top left only: local health bar and blue ability cooldown. A small unobtrusive ability activation button is an exception required for touch usability. No persistent quest logs, scoreboards, or intrusive overlays.
- Show relevant world-space telegraphs, revive progress rings, checkpoint visual feedback, and transient victory/wipe overlays.
- Landscape orientation: show a rotate-device overlay in portrait; use fullscreen request when initiated by user if supported, safe-area insets, prevent page scrolling during play. Do not rely on screen orientation lock being available on iOS Safari.

## 5. Player classes — starting balance (tune by playtesting)
All values below are defaults in a central config, not hardcoded throughout logic. Movement units are world units/second. All attacks have clear range, velocity and collision.

| Class | HP | Speed | Basic attack | Special | Cooldown |
|---|---:|---:|---|---|---:|
| Damage | 100 | 235 | 12 damage per hit, 6 shots/sec, narrow rapid projectiles | Aimed grenade, 65 radial damage, radius 100, ~0.7 s fuse, clear landing marker | 12 s |
| Defense | 165 | 195 | 24 damage per shot, 1.5 shots/sec, slower projectile with 55-radius splash, reduced range | Directional stun blast, radius/arc telegraph, 1.7 s stun vs regular enemies, 0.5 s boss stagger at most with immunity window | 16 s |
| Support | 130 | 215 | 10 damage per shot, 3 shots/sec, consistent medium cadence | Targeted heal zone within 360 units; 100-radius circle lasts 5 s, heals allies 12 HP/sec while inside, capped at max HP | 18 s |

Aim special by last right-stick direction or by pressing/dragging dedicated special button to choose target; show translucent preview and enforce max range. Support zone is ground-targeted, not automatically centered on caster. Damage grenade and Defense stun are also aimed. Basic attacks should work independently of special cooldown.

**Class-change ambiguity resolved for v1:** The user specified "players can change their class, but only once" and later "players can choose new classes" between stages. Implement **at most one mid-stage class change per player**, available only at an activated checkpoint; restore to new class's equivalent health percentage, clear special cooldown and prevent repeated mid-stage swaps. Class selection is unrestricted between stages. Put this rule in the UI and tests. This interpretation can be changed easily in configuration.

## 6. Combat, scaling and enemies
- All player attacks apply to the same server-side enemy health; simultaneous hits accumulate correctly. No separate enemy copies per player.
- Spawn enemies from authored encounter zones and trigger volumes rather than placing all enemies on top of players. Do not spawn inside walls, players, checkpoint circles, or boss room entrance.
- Regular enemies can be shared across maps, but spawn positions, combinations and encounter pacing vary.
- Suggested archetypes: Chaser (square pursuer with melee attack), Shooter (square ranged enemy), Tank (larger slow square), Dasher (telegraphed charge), and Healer/Buffer (supports nearby enemies). Different outlines/accents distinguish roles while retaining square silhouettes.
- Use pathfinding/navigation over walkable geometry (grid A* or navigation graph), separation and collision avoidance. Narrow corridors must not permanently trap enemies or players.
- For party size N, initial regular encounter budget = baseBudget * (1 + 0.65*(N-1)); distribute over encounter waves and zones, cap concurrent active enemies for mobile performance. Enemy HP multiplier = 1 + 0.25*(N-1); enemy damage multiplier = 1 + 0.08*(N-1). Boss HP multiplier = 1 + 0.8*(N-1). Tune with automated playtests so 8-player groups are challenged but not overwhelmed. Prefer modest per-player enemy damage scaling to avoid unavoidable burst damage.
- Design for 10–15 minutes average completion per map, not an enforced timer. Target ~2–4 min exploration/encounters before checkpoint 1, ~3–4 min through checkpoint 2, ~2–3 min final approach, ~2–4 min boss. Actual duration must be measured in playtesting.
- Spawn enemy attacks with visible anticipation and reasonable projectile speed; damage should be avoidable. Add short player damage invulnerability frames and visible feedback to prevent instantaneous multi-hit death.
- Player-player collision: circles cannot overlap or pass through each other. Resolve collision server-side with smooth sliding and anti-stuck behavior. Friendly fire off.

## 7. Downed and revive rules
- At 0 HP, player becomes downed and cannot move, shoot, or cast. Their circle remains visible with a downed indicator.
- Living players within 95 world units automatically contribute to revive; no separate revive button. Show circular progress indicator at downed player when someone is in range.
- Base revive duration for N connected players: `min(10, 3.5 + 0.9*(N-1))` seconds. For K living teammates simultaneously in range: effective required time `max(1.5, baseDuration / (1 + 0.5*(K-1)))`. Progress increases according to current helper count; recompute when helpers join/leave.
- If K becomes 0, reset progress immediately. A helper going down no longer counts. Multiple helpers speed revival. On completion revive at 40% max HP with 1.5 sec damage immunity.
- Solo mode cannot be revived by another player; on solo death, restart from last checkpoint. If all party members are downed, trigger team wipe and respawn together at last activated checkpoint after a short overlay. Clear active enemies and restore appropriate checkpoint encounter state. Use a limited retry cooldown rather than losing the whole session. Define checkpoint snapshot state deterministically.

## 8. Checkpoints and session lifecycle
- Each map has two or three authored checkpoints, located along expected progression route and activated automatically when at least one living player enters its trigger. Show world-space activation pulse; server records last activated checkpoint and which encounters are completed.
- Checkpoint snapshot is stored in room memory only. On wipe, restore all players at checkpoint, health full, special cooldown reset; restore enemy encounters after checkpoint according to a deterministic encounter reset policy, and reset boss if boss was engaged. Preserve already activated checkpoints.
- Do not persist checkpoint state in localStorage, database or GitHub. When server room expires (all leave and grace period ends, or server restarts), progress is gone. Refresh/reconnect within grace period should rejoin existing live session where feasible.
- The lobby is retained throughout consecutive stages; each stage is a fresh map run.

## 9. Map authoring
- Six selectable, deliberately different maps with walkable geometry and black blocked void. Use thematic floor colors/patterns only in walkable areas; void stays black. Layouts should feel distinct, not recolored clones.
- Store maps as JSON/Tiled-compatible structured data including dimensions, collision geometry, room/zone polygons, spawn point(s), enemy encounter placements, 2–3 checkpoints, boss room, boss spawn and trigger, decoration layers, and nav data. Use tile size ~48–64 world units, map size ~100–160 tiles on longest axis as a starting point, with optimization and camera tuning.
- All maps must have at least one main route and optional side branches; broad combat spaces connected by tight corridors, no impossible choke points, navigable by 8 collision-enabled players. Boss room should be clearly separated and accessible after progression; do not require killing all normal enemies to trigger boss.

| Map | Theme | Layout distinction | Boss | Boss signature |
|---|---|---|---|---|
| Verdant Ruins | Jungle | Branching vines, clearings, looped pathways | Thorn Guardian | Expanding thorn rings and targeted jump circles |
| Ironworks | Factory | Rectangular assembly bays, narrow conveyor corridors | Furnace Titan | Long red dash lane, rotating heat sectors |
| Sunken Vault | Underwater ruins | Ring-shaped chambers with radial connectors | Abyss Sentinel | Ripple circles and sequential dive/jump markers |
| Dustfall Canyon | Desert | Winding canyon choke points opening into plateaus | Sand Colossus | Sweeping sand arcs and charging corridor |
| Frostline Station | Snow research base | Hub-and-spoke rooms with service tunnels | Cryo Warden | Alternating cone attacks and ice impact circles |
| Neon Grid | Futuristic city | Intersecting streets, plazas and dead-end alleys | Circuit Overlord | Cross-shaped laser lanes and chained targeted dashes |

All bosses must be mechanically distinct (not merely different sprites/colors), have at least 3 attack types including an AOE, and scale health by party size. At least some use dash and some use jump. Boss attack telegraph lead time generally 0.8–1.4 seconds; dangerous moves must give a fair reaction window. Telegraph dash with red corridor/line, jump with red landing circle, other AOE with clear red shapes; fade/resolve at attack time. Boss behavior is server-controlled finite state machine with phases (e.g., under 65% and 30% HP), cooldowns, target selection and movement. Boss can be entered and defeated with enemies remaining elsewhere.

## 10. Multiplayer protocol and room rules
Suggested server messages:
- Client to server: `createRoom`, `joinRoom`, `setName`, `selectClass`, `selectColor`, `selectMap` (host only), `setReady`, `startStage` (host only), `input` (sequence, move, aim, firing), `activateSpecial` (target/direction), `requestClassChange` (at checkpoint), `leaveRoom`.
- Server to client: room metadata/player roster, lobby updates, start map definition/hash, authoritative snapshots (players, enemies, projectiles, health, telegraphs, checkpoints), stage events (downed/revived, wipe, boss defeated), room errors and stage victory.
- In practice use Colyseus room join/create APIs rather than reinventing them; messages listed above are conceptual application actions.
- Validate room capacity, unique color/name, ready state, host authorization, map/class choices, cooldowns, attack cadence, maximum movement, and special targeting on server.
- Reconnect by authenticated-in-room session token with grace period (~60 sec). Host handoff if host does not return. Disconnects during play: remove or temporarily freeze player safely; scale new waves based on active participants, do not abruptly heal already damaged bosses. Late join is lobby-only for v1; show a clear message if stage is in progress.
- Use secure wss in production; never assume browser can connect from HTTPS GitHub Pages to insecure ws endpoint.

## 11. Visual and audio polish
- Clean vector-based graphics; circles for players, squares for enemies, high contrast and legible outlines. Subtle themed floors, walls/void edges, shadows, particles, muzzle flashes, hit sparks, projectile trails, impact rings, healing particles and screen shake (light, optional).
- Boss should look visibly larger than normal enemies while remaining geometric. Add distinct colors/ornaments for each boss and attack.
- Animate ability cooldown filling blue left-to-right; health transitions from green (>60%) to yellow (30–60%) to red (<30%). Enemy and boss health bars drain from right toward left.
- Audio cues for fire, hit, ability, down, revive, checkpoint, boss telegraph, victory; mute control in settings/menu, respect browser audio activation policy. Avoid copyrighted assets and music.
- Target 60fps on modern mobile; degrade gracefully under load. Optimize with pooled projectiles, culling, lightweight geometry and capped active enemies/particles.

## 12. Accessibility, responsiveness and edge cases
- Scale controls for phones/tablets; joystick radius and dead zone configurable, support left/right touch simultaneously and a third finger for special. Prevent touch scrolling/zoom during active gameplay without harming menu accessibility.
- Desktop fallback: WASD movement, mouse aim, left click hold fire, Space or right click special; keyboard shortcuts documented.
- Portrait orientation overlay; handle browser resize, safe areas, app backgrounding, tab visibility, interrupted touch/pointer cancellation and reconnect.
- Friendly user-facing errors for invalid/full/expired room, network loss, duplicate names/colors, host leaving, server unavailable. Avoid UI trapping and blank screens.
- Never allow overlapping player circles or clipping into black void; resolve spawn conflicts at checkpoints and reconnection.
- No gameplay UI elements that obscure the local player or boss telegraphs; use compact overlays and transparency.

## 13. Delivery sequence for Codex
Implement end-to-end vertical slices, leaving the project runnable at every phase:
1. Scaffold workspace, TypeScript checks, lint, tests, CI, local dev scripts, GitHub Pages base path config and README.
2. Home/help/create/join/lobby with real Colyseus room creation, room codes, names, colors, classes, readiness, host map selection and shareable URL/QR.
3. One map (Verdant Ruins), server-authoritative movement, floating dual sticks, camera, geometry collisions and player-player collision; desktop fallback.
4. All three classes, shared damage, enemy archetypes, health bars, cooldowns, special targeting, heal zone, stun and grenade.
5. Revive system, scaling, checkpoint recovery, stage lifecycle and victory-to-lobby loop.
6. Jungle boss with telegraphs, phase changes, dash/jump where appropriate.
7. Add five remaining distinct maps and unique bosses; verify all six complete.
8. Visual/audio polish, network latency/reconnect handling, performance profiling and mobile usability.
9. Automated tests, simulated 1/2/4/8-client sessions, production deployment docs and final verification.

**Important:** Do not stop at scaffolding or placeholder UI. Prioritize a complete, working 1-map vertical slice, then expand to six fully playable maps. If time-constrained, clearly mark incomplete features in a checklist rather than silently mocking multiplayer or bosses.

## 14. Acceptance tests (must be demonstrated)
- Create room with name; another phone joins by code or QR; player roster updates live; 8th player joins and 9th is rejected.
- Unique color enforcement; name validation; host-only map selection; cannot start until all players ready; changing choices invalidates readiness appropriately.
- Two phones on same map see each other moving simultaneously; no overlapping players or walking through black areas; both attacks reduce the exact same enemy HP.
- Both floating sticks appear at initial thumb contact, remain independent, and vanish on release; firing follows right-stick direction; special aims and triggers without disrupting movement.
- Damage grenade causes AOE, Defense stun affects enemies, Support deploys a ground heal circle in range that heals teammates standing inside; cooldown fills correctly.
- Player goes down; one teammate revives; two teammates revive faster; moving all helpers away resets progress; party size increases base revive time to at most 10 sec.
- Checkpoints activate automatically, party wipe respawns at last checkpoint, and ending session discards checkpoint progress.
- All six maps have different traversable layouts, two or three checkpoints, themed environments, distinct bosses and telegraphed AOE. At least one boss dash warning uses a red corridor and one jump warning uses a red circle.
- Boss death wins even with normal enemies alive; all clients return to same lobby; host can choose next map and everyone can choose classes again.
- Mobile landscape experience remains playable on iOS Safari and Android Chrome; no scrolling or portrait clipping; desktop fallback works.
- A measured typical stage should last roughly 10–15 minutes with sensible team sizes; tune enemy budgets, movement distances and encounter counts using playtests.
- Production client served from GitHub Pages connects to secure public Colyseus server; refresh/reconnect and graceful server error handling tested.

## 15. Testing and engineering quality
- Unit tests for damage aggregation, class stats, cooldown validation, healing ticks, stun immunity, scaling formula, revive duration and reset, color uniqueness, room state and checkpoint snapshots.
- Integration tests for room creation/join, ready gating, host migration, combat, revive, boss victory and lobby reset.
- Browser e2e tests (Playwright recommended) for core menus, landscape overlay, class selection and joining; multiplayer test harness with multiple simulated clients.
- Log server events with room ID and sanitized player IDs; no secrets. Add health endpoint and minimal deployment observability.
- Use deterministic seeded random for encounters where possible. Keep authoritative logic in pure/testable modules separate from transport.

## 16. Decisions and configurable defaults
- Default mode: cooperative PvE only; no friendly fire or PvP.
- Map progression: free selection by host, not locked; boss victory completes stage regardless of ordinary enemies.
- Death/wipe: checkpoint retry, not permanent session failure.
- Checkpoints: 2–3 per map; session-only in-memory state.
- Class swap: one per player during a stage, at a checkpoint; unlimited between stages.
- Room creation and joining: name required; 1 player may start alone; room codes and QR links supported.
- Ability activation: dedicated small touch button plus directional targeting; keep HUD uncluttered.
- Hosting: GitHub Pages client + separate WebSocket server; no database initially.
- Networking: internet-based rooms, not Bluetooth.
- Start with listed balance values, then tune against 10–15 minute target and 1–8 player scaling.

## 17. What Codex should do first
1. Read this full specification, summarize the architecture and open implementation questions in README.
2. Initialize repository locally and implement working code with scripts `dev`, `build`, `test`, `lint`, `typecheck` and a combined dev server workflow.
3. Build a real multiplayer playable vertical slice, not screenshots/mockups. Ensure local testing requires no paid service.
4. Produce clear GitHub Pages and Node host deployment instructions, environment variable examples, and a checklist of verified functionality.
5. Once the GitHub account/repo access is connected, ask for confirmation before creating the repository or configuring external hosting if permission is not already granted.
