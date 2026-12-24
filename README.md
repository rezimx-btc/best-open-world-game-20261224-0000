# Emberfall Vale — an open-world adventure

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/rezimx-btc/best-open-world-game-20261224-0000/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/rezimx-btc/best-open-world-game-20261224-0000/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

The Emberheart shattered over a living valley of lakes, pine forests,
snow-capped peaks and three villages. Gather its crystals, aid the
villagers, brave the wolves of the wilds — and relight the Ember Shrine
before the vale goes dark.

![Emberwick village](screenshots/01-emberwick-village.svg)
![Forest wolf fight](screenshots/02-forest-wolves.svg)
![The shrine at night in the rain](screenshots/03-shrine-night-rain.svg)
![Lakeshore and the snow peaks](screenshots/04-lakeshore-mountains.svg)

## The world

- **176 × 132 tiles** (5984 × 4488 px) of seeded procedural terrain —
  the same vale on every load, far larger than any screen.
- **Six biomes:** lakes and shoreline, sandy beaches, wildflower
  meadows, pine and oak forests, rocky highlands, snow-capped peaks.
- **Three villages** — Emberwick, Pinehollow, Lakeshore — with houses,
  plazas, lit windows at night, and roads carved between them and the
  **Ember Shrine** in the north.
- **12 named NPC villagers** who wander and talk, plus deer, rabbits
  and foxes roaming the wilds.
- **Wolves** hunt you — bolder, faster and harder-hitting at night.
- **Day/night cycle** (~4 minutes) with sunset, darkness and lantern
  glow, plus dynamic **weather**: clear skies, rain, rolling mist.
- **Five-quest story arc** with tracker, progress and a live minimap
  marking your next objective.

## How to play

Open `game/index.html` in any modern browser and click **Enter the
Vale**. No build step, no network, no dependencies — one file.

Follow the quest tracker (top right):

1. Gather 5 Emberheart crystals 💎 in meadows and forests
2. Speak with Elder Maren in Emberwick
3. Defeat 3 wolves 🐺 prowling the wilds
4. Collect 8 wood 🪵 and 6 coins 🪙 for the shrine offering
5. Journey north to the Ember Shrine ✦ and relight it

**Win:** complete all five quests and relight the shrine.
**Lose:** your health reaches zero. Score, level and quests completed
are shown either way. Levelling up raises max health and sword damage;
herbs heal.

## Controls

| Action | Keys |
| --- | --- |
| Move | `WASD` / arrow keys (touch joystick on mobile) |
| Sprint | `Shift` (drains stamina) |
| Sword attack | `Space` / mouse click (⚔ button on touch) |
| Talk / interact | `E` (ACT button on touch) |
| Eat herb (heal +45) | `F` |
| Pause | `P` / `Esc` |
| Mute | `M` |
| Restart | `R` on pause / game-over / win screens |

## Run the entrypoint

```sh
node main.ts            # Node 22+, stdlib only
```

This copies `game/` and `screenshots/` into `$MAKEFUN_OUTPUT_DIR`
(default `./output`) and writes a deterministic `dossier.json`
(title, features, controls, quests, win/lose, file sizes + SHA-256)
plus a short `entry.txt`. Two runs are byte-identical.

Regenerate the preview scenes with `node tools/gen-screenshots.mjs`.

## Structure

```
game/index.html        the complete game (canvas + vanilla JS, zero deps)
main.ts                entrypoint: copies game + screenshots, writes dossier
screenshots/           4 preview scenes (SVG)
tools/                 deterministic screenshot generator
README.md · LICENSE    MIT
```
