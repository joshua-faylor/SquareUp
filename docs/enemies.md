# Enemy library
Eight archetypes required; original source identifies Chaser, Shooter, Tank, Dasher, Healer/Buffer. Exact later eight-item table unavailable; following is a reconstructed baseline retaining these five roles and adding three distinct roles. All square silhouettes; distinct size, outline and markings, telegraphed melee, per-enemy cooldowns. No drops. Values tunable.
| Archetype | HP | Speed | Attack / behavior | Appearance |
|---|---:|---:|---|---|
| Chaser | 45 | 155 | 10 melee, .45s windup, 1.2s interval | red square |
| Shooter | 55 | 105 | 9 projectile, 1.5s interval, range 380 | orange square with barrel |
| Tank | 150 | 65 | 20 melee, .8s warning, 2s interval | thick armored square |
| Dasher | 70 | 120 | 18 charge, red lane .9s warning, 4s cooldown | chevron square |
| Healer | 65 | 95 | heal nearby enemies 8/s, capped, no resurrection | green cross square |
| Swarm | 20 | 190 | 5 melee, .3s warning, .9s interval | small paired markings |
| Artillery | 80 | 70 | 20 targeted AOE, 1.2s warning, 4s interval | concentric square |
| Sentinel | 100 | 0 | 12 aimed volley, 2s interval | turret square |

Individual proximity + LOS activation, distance targeting with Defense threat, limited pursuit and return to home zone. Pathfinding with local avoidance; never permanently block corridors. Authored encounters, fixed positions with modest seeded composition variation. Regular encounters bypassable except checkpoint-associated clearance. Dormant enemies retain state; only nearby/engaged AI fully simulated. Use spatial indexing, pathfinding budgets, swept collision. Initial scaling (tunable): count multiplier 1+.65*(N-1), HP 1+.10*(N-1), damage unchanged; boss HP 1+.8*(N-1). Scale counts more than HP, lock N at start. Validate against eight players and performance. Exact historical scaling differs; current design prioritizes slightly higher HP.
