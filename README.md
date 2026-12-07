# Emberwick Light

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/5nkx2zwdbh-beep/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/5nkx2zwdbh-beep/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Emberwick Light is a hand-painted point-and-click adventure in vanilla
JavaScript and canvas. You are Wren, the lighthouse keeper's apprentice.
A storm is standing up over the harbour, the fleet is still out, and the
great lamp is cold. Check the mailbox, find the iron crank, fill the oil
can, unlock the tower, and remember Bram's rule: oil first, crank second,
flame last. Every scene, character, sound and line of dialogue is drawn
and synthesized in code — no image files, no audio files, no libraries,
no network.

## Run it

```sh
node serve.ts
# then open http://localhost:8080 in a desktop browser
```

Click the ground to walk. Pick a verb — Look, Take, Use, Talk — then
click a hotspot. Click an item in the satchel, then click where to use
it. Space advances dialogue, M toggles sound, R restarts.

## Layout

- `game/index.html` — the page; loads `game/src/main.js` as a module.
- `game/src/main.js` — engine: state, input, verbs, inventory, dialogue.
- `game/src/story.js` — items, hotspots, dialogue lines, objectives.
- `game/src/art.js` — both painted scenes, Wren, and the item icons.
- `game/src/audio.js` — synthesized sea, gull, crank and match sounds.
- `screenshots/` — four real renders of the game (cover, harbour, lamp, ending).
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `serve.ts` — a tiny static server for local play.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
