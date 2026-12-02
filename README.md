# Bloomfield Valley — 12 Crops • 6 Tools • 4 Seasons • 12 Quests

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/spasysol/bloomfield-valley/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/spasysol/bloomfield-valley/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
![license MIT](https://img.shields.io/badge/license-MIT-green)

**Bounty:** [Make the best gardening game — best-gardening-game-20261201-2200](https://make.fun/bounty/best-gardening-game-20261201-2200) ($100, free entry)

**Till, plant, water, harvest — and beat the year before Winter ends it.**

Bloomfield Valley is a complete 2D gardening game played on a 24-bed garden over a 28-day year. Every day is a real choice: what to plant now, what the season rewards, and whether to spend your last coins on seeds, fertilizer, or nothing at all.

## How it plays

- **12 crops** — Lettuce, Carrot, Strawberry, Tomato, Corn, Sunflower, Pumpkin, Potato, Chili, Eggplant, Watermelon and Blueberry. Each has its own grow time (3–10 days), seed cost, sell price and season loves/hates: loved seasons grow 1.5×, hated ones 0.5×. Every crop is drawn at 5 growth stages, from seed dots to ripe fruit.
- **6 tools** — Hoe (till + clear weeds), Watering Can (soak a bed), Seed Pouch (plant the selected seed), Harvest Basket (pick ripe crops), Shovel (dig out a dead crop), Fertilizer (+50% growth tomorrow). Keys 1–6 or click the toolbar; the gardener on screen carries the tool in hand.
- **4 seasons** — Spring, Summer, Autumn, Winter, 7 days each, shown as a 28-day calendar strip on screen. Summer dries soil twice as fast, rain waters every bed, frost nips tender crops, snow slows growth.
- **12 quests** — First Sprout to Master Gardener, each paying coins and score, tracked live in the side panel.
- **Economy** — buy seeds in the Seed Shop, sell harvests at the market, watch coins and score climb. Medals at 500 (Bronze), 1500 (Silver), 3000 (Gold) and 6000 (Platinum).
- **Day cycle** — press Space or End Day: crops grow, soil dries, weather rolls, weeds creep in. Thirsty crops wilt after 3 dry days. At Day 28 the Year Review shows your score, medals and stats.
- **Replay + Sandbox** — play again for a new year, or open Sandbox mode: unlimited seeds and coins, nothing wilts. Best score is saved locally.

## Screens

Score, coins and medals are always at the top, the 28-day season calendar beside them; the toolbelt on the left, the Seed Shop and Harvest Basket on the right. Screenshots in `screenshots/` show the title screen, live play with the watering can in hand, a rainy harvest day, and the Year Review with medals.

## Play it

Open `game/index.html` in a desktop browser — pure HTML + CSS + JavaScript, Canvas 2D, zero dependencies, no build step, no network requests, runs offline from static files. Sound is synthesized with WebAudio (no audio files); **M** mutes, **Esc** returns to the title.

## Files

- `game/index.html`, `game/style.css` — page and cabinet frame
- `game/src/config.js` — shared constants, layout, deterministic RNG
- `game/src/crops.js` — the 12 crops: grow days, prices, seasons, art colours
- `game/src/seasons.js` — the 4 seasons, the calendar, weather tables
- `game/src/tools.js` — the 6 tools and their keys
- `game/src/quests.js` — the 12 quests and their completion checks
- `game/src/world.js` — garden state: plots, days, growth, shop, score, medals
- `game/src/audio.js` — synthesized WebAudio sound effects
- `game/src/input.js` — mouse + keyboard input and hit-testing
- `game/src/render.js` — all Canvas 2D drawing: HUD, beds, plants, gardener, screens
- `game/src/shots.js` — deterministic `?shot=start|play|harvest|end` presets for screenshots
- `game/src/main.js` — game shell: frame loop, screen state machine, clicks and keys
- `main.ts` — the entry program: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

## License

MIT — see `LICENSE`.
