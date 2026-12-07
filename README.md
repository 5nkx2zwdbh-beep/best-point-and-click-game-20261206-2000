# Emberwick Light

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/5nkx2zwdbh-beep/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/5nkx2zwdbh-beep/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Emberwick Light** is a classic point-and-click adventure built on a vanilla JS HTML5 canvas. Explore the windswept cliffside lighthouse of Emberwick, inspect atmospheric rooms, gather items, and solve interconnected mechanical and light-beam puzzles to relight the beacon before the storm hits.

## How to Run

node serve.ts

Then open `http://localhost:8080` in your browser. (Set `PORT` to override the default port.)

## Controls

- **Left-click** on the floor to walk or on **hotspots** to interact using the active verb.
- **Verbs**: Select **Look**, **Use**, **Pick Up**, or **Talk** from the bottom bar.
- **Inventory**: Click an item to select it, then click a scene hotspot to combine or use it.
- **Space**: Skip dialogue / advance text.
- **M**: Toggle audio mute.
- **R**: Restart the game.

## Project Layout

- `game/` — Static HTML5 canvas game files (`index.html`, scripts, assets).
- `screenshots/` — 3–4 gameplay screenshots (`.png`/`.jpg`, <= 256 KB each).
- `main.ts` — Validation and packaging script for `make.fun` dossier output.
- `serve.ts` — Lightweight local static server for `game/`.
- `README.md` — Project overview, controls, and run instructions.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
