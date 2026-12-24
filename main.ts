// Emberfall Vale — make.fun entrypoint (Node 22+, stdlib only).
// Copies the playable game + screenshots into $MAKEFUN_OUTPUT_DIR
// (default ./output) and writes a deterministic dossier.json + entry.txt.
// Two runs produce byte-identical output: no timestamps, no randomness,
// sorted file lists, stable JSON key order.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(root, "output");
mkdirSync(outDir, { recursive: true });

const copied: string[] = [];
for (const dir of ["game", "screenshots"]) {
  const src = join(root, dir);
  if (existsSync(src)) {
    cpSync(src, join(outDir, dir), { recursive: true });
    copied.push(dir);
  }
}

function listFiles(dir: string): string[] {
  const found: string[] = [];
  const walk = (d: string): void => {
    for (const name of readdirSync(d).sort()) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) walk(p);
      else found.push(relative(outDir, p).split("\\").join("/"));
    }
  };
  if (existsSync(dir)) walk(dir);
  return found.sort();
}

const files = [...listFiles(join(outDir, "game")), ...listFiles(join(outDir, "screenshots"))]
  .sort()
  .map((rel) => {
    const bytes = readFileSync(join(outDir, rel));
    return {
      path: rel,
      bytes: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    };
  });

const dossier = {
  title: "Emberfall Vale",
  tagline: "Relight the Ember Shrine in a living open-world valley.",
  genre: "2D top-down open-world action-adventure (single-file HTML5 canvas game)",
  howToPlay:
    "Open game/index.html in any modern browser — no build step, no network, no dependencies. " +
    "Click 'Enter the Vale', then explore freely: follow the quest tracker (top right) and the minimap. " +
    "Gather Emberheart crystals, speak with Elder Maren, defeat wolves, collect the shrine offering, " +
    "and journey north to relight the Ember Shrine.",
  controls: {
    move: "WASD or arrow keys (touch joystick on mobile)",
    sprint: "Shift (drains stamina)",
    attack: "Space or mouse click (sword swing)",
    interact: "E — talk to villagers, relight the shrine",
    heal: "F — eat a gathered herb (+45 health)",
    pause: "P or Esc",
    mute: "M",
    restart: "R on pause / game-over / win screens",
  },
  world: {
    sizeTiles: "176 x 132 tiles (5984 x 4488 px — many screens in every direction)",
    generation: "Seeded value-noise fBm terrain, identical on every load (seed 20261224)",
    biomes: ["lakes and shoreline", "sandy beaches", "meadows with wildflowers", "pine and oak forests", "rocky highlands", "snow-capped peaks"],
    settlements: ["Emberwick", "Pinehollow", "Lakeshore"],
    landmarks: ["Ember Shrine (north)", "roads connecting all villages and the shrine", "village plazas with lit windows at night"],
  },
  features: [
    "Fully explorable open world far larger than the screen, with smooth follow camera and screen shake",
    "Procedural seeded terrain with six biomes, water animation, forests, rocks and wildflowers",
    "Three named villages with houses, plazas and roads carved between them",
    "Five-quest story arc with tracker, progress counter and minimap target marker",
    "12 named NPC villagers who wander their villages and talk (E), including quest-giver Elder Maren",
    "Ambient wildlife: deer, rabbits and foxes roaming the wilds",
    "Wolf enemies that hunt the player, bite for damage, and grow bolder and stronger at night",
    "Sword combat with swing arc, knockback, hit flash, damage floaters and particles",
    "Inventory: Emberheart crystals, healing herbs, wood and coins scattered across the vale",
    "Health, stamina (sprint), XP and levelling — each level raises max health and sword damage",
    "Full day/night cycle (~4 minutes) with sunset wash, darkness, lantern glow and lit windows",
    "Dynamic weather: clear skies, rain with falling drops, and rolling mist",
    "Live minimap rendering the whole vale, villages, shrine, quest target and player",
    "HUD with health/stamina/XP bars, inventory, score, clock, weather and current location name",
    "Start screen with story and how-to-play, pause, game-over and victory screens with final score",
    "WebAudio sound effects (pickup, swing, hit, hurt, quest fanfare) with mute toggle",
    "Keyboard, mouse and touch controls (virtual joystick + ATK/ACT buttons)",
    "Zero dependencies: one self-contained HTML file, no CDN, fonts or network calls",
  ],
  quests: [
    "Gather 5 Emberheart crystals in meadows and forests",
    "Speak with Elder Maren in Emberwick",
    "Defeat 3 wolves prowling the wilds",
    "Collect 8 wood and 6 coins for the shrine offering",
    "Journey north to the Ember Shrine and relight it",
  ],
  winCondition: "Complete all five quests and relight the Ember Shrine.",
  loseCondition: "Health reaches zero (wolf attacks) — game-over screen shows score, level and quests completed.",
  scoring: "Crystals +100, coins +25, herbs/wood +15, wolf defeated +150, quest complete +250, shrine relit +1000.",
  tech: {
    entrypoint: "main.ts (Node 22+, stdlib only: node:fs, node:path, node:crypto, node:url)",
    game: "game/index.html — HTML5 canvas + vanilla JS, deterministic seeded world",
    determinism: "This dossier and the copied files are byte-identical across runs (sorted lists, content hashes, no timestamps).",
  },
  copiedDirectories: copied,
  files,
};

writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");

const entryTxt = [
  "Emberfall Vale — an open-world adventure",
  "",
  "Open game/index.html in a browser and click 'Enter the Vale'.",
  "Explore a seeded procedural valley (176x132 tiles): lakes, beaches,",
  "meadows, pine forests, rocky highlands and snow peaks, three villages",
  "(Emberwick, Pinehollow, Lakeshore) joined by roads, and the Ember",
  "Shrine in the north. Talk to 12 villagers, gather crystals/herbs/wood/",
  "coins, fight wolves that hunt harder at night, level up, and complete",
  "five quests to relight the shrine. Day/night cycle, rain and mist,",
  "minimap with quest marker, HUD, particles, WebAudio SFX, and",
  "keyboard + mouse + touch controls — all in one dependency-free file.",
  "",
  "Controls: WASD/arrows move · Shift sprint · Space/click sword ·",
  "E talk/interact · F eat herb · P pause · M mute · R restart.",
  "",
  "Files: game/index.html (the game), screenshots/ (previews),",
  "dossier.json (full feature dossier with file hashes).",
  "",
].join("\n");
writeFileSync(join(outDir, "entry.txt"), entryTxt);

console.log("Emberfall Vale: wrote dossier.json + entry.txt and copied " + copied.join(", ") + " to " + outDir);
console.log("Files in dossier: " + files.length);
