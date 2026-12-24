// Deterministic SVG preview scenes for Emberfall Vale (no deps).
// Run: node tools/gen-screenshots.mjs  -> writes screenshots/*.svg
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "screenshots");
mkdirSync(out, { recursive: true });

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function pine(x, y, s, c) {
  return `<g><ellipse cx="${x + 4}" cy="${y + 8 * s}" rx="${15 * s}" ry="${5 * s}" fill="rgba(0,0,0,.25)"/>` +
    `<rect x="${x - 3 * s}" y="${y - 4 * s}" width="${6 * s}" height="${14 * s}" fill="#6b4a2b"/>` +
    [0, 1, 2].map(i => `<polygon points="${x - (20 - i * 5) * s},${y - (6 + i * 13) * s} ${x + (20 - i * 5) * s},${y - (6 + i * 13) * s} ${x},${y - (26 + i * 13) * s}" fill="${c[i]}"/>`).join("") + `</g>`;
}
function oak(x, y, s) {
  return `<g><ellipse cx="${x + 4}" cy="${y + 9 * s}" rx="${15 * s}" ry="${5 * s}" fill="rgba(0,0,0,.25)"/>` +
    `<rect x="${x - 3 * s}" y="${y - 4 * s}" width="${6 * s}" height="${14 * s}" fill="#6b4a2b"/>` +
    `<circle cx="${x}" cy="${y - 18 * s}" r="${16 * s}" fill="#2e7d3f"/><circle cx="${x - 8 * s}" cy="${y - 24 * s}" r="${11 * s}" fill="#3fa055"/>` +
    `<circle cx="${x + 7 * s}" cy="${y - 27 * s}" r="${9 * s}" fill="#57b96e"/></g>`;
}
function house(x, y, hue, lit) {
  return `<g transform="translate(${x},${y})"><ellipse cx="4" cy="26" rx="36" ry="9" fill="rgba(0,0,0,.3)"/>` +
    `<rect x="-28" y="-8" width="56" height="34" fill="#e8dcc0"/>` +
    `<polygon points="-34,-8 0,-36 34,-8" fill="hsl(${hue},55%,42%)"/>` +
    `<polygon points="-34,-8 0,-36 0,-8" fill="rgba(255,255,255,.18)"/>` +
    `<rect x="-7" y="6" width="14" height="20" fill="#6b4a2b"/>` +
    `<rect x="-22" y="-1" width="11" height="11" fill="${lit ? "#ffd76a" : "#9fd4e8"}"/>` +
    `<rect x="11" y="-1" width="11" height="11" fill="${lit ? "#ffd76a" : "#9fd4e8"}"/></g>`;
}
function hero(x, y) {
  return `<g transform="translate(${x},${y})"><ellipse cx="0" cy="16" rx="14" ry="5" fill="rgba(0,0,0,.3)"/>` +
    `<path d="M-10,9 Q-12,-13 0,-16 Q12,-13 10,9 Q0,13 -10,9" fill="#b85c1e"/>` +
    `<circle cx="0" cy="-20" r="8" fill="#f2c79b"/><text x="0" y="-42" font-size="17" text-anchor="middle">🧭</text>` +
    `<g transform="translate(14,-8) rotate(38)"><rect x="0" y="-2.5" width="32" height="5" fill="#dfe8f2"/>` +
    `<rect x="0" y="-6" width="3" height="12" fill="#ffd98c"/><rect x="-8" y="-2" width="8" height="4" fill="#6b4a2b"/></g></g>`;
}
function hud(quest, prog, clock, inv) {
  return `<g font-family="Georgia,serif">
    <rect x="14" y="14" width="238" height="118" rx="12" fill="rgba(16,20,38,.80)" stroke="rgba(255,214,140,.5)"/>
    <text x="28" y="40" font-size="19" fill="#ffd98c">🔥 Emberfall Vale</text>
    <rect x="28" y="50" width="210" height="11" rx="5" fill="rgba(255,255,255,.16)"/><rect x="28" y="50" width="178" height="11" rx="5" fill="#e0453a"/>
    <rect x="28" y="68" width="210" height="11" rx="5" fill="rgba(255,255,255,.16)"/><rect x="28" y="68" width="150" height="11" rx="5" fill="#3fae6a"/>
    <rect x="28" y="86" width="210" height="11" rx="5" fill="rgba(255,255,255,.16)"/><rect x="28" y="86" width="96" height="11" rx="5" fill="#7b5cff"/>
    <text x="28" y="120" font-size="15" fill="#f5ecd7">${esc(inv)}</text>
    <rect x="946" y="14" width="320" height="104" rx="12" fill="rgba(16,20,38,.80)" stroke="rgba(255,214,140,.5)"/>
    <text x="962" y="38" font-size="12" letter-spacing="3" fill="#ffd98c">✦ QUEST</text>
    <text x="962" y="62" font-size="16" fill="#f5ecd7">${esc(quest)}</text>
    <text x="962" y="84" font-size="14" fill="#a8e063">${esc(prog)}</text>
    <text x="962" y="106" font-size="14" fill="#cfe3ff">${esc(clock)}</text></g>`;
}
function minimap(px, py) {
  const r = rng(77); let cells = "";
  const cols = ["#2b6cb0", "#e8d29a", "#69a854", "#3e7d44", "#8d8d99", "#f4f7fb"];
  for (let y = 0; y < 15; y++) for (let x = 0; x < 20; x++) {
    const d = Math.hypot(x - 10, y - 7.5); const c = d > 8.6 ? cols[0] : cols[2 + Math.floor(r() * 4)];
    cells += `<rect x="${1092 + x * 8.4}" y="${566 + y * 8.4}" width="8.6" height="8.6" fill="${c}"/>`;
  }
  return `<g><rect x="1086" y="560" width="180" height="138" rx="12" fill="rgba(16,20,38,.85)" stroke="rgba(255,214,140,.5)"/>${cells}` +
    `<circle cx="1142" cy="644" r="4" fill="#ffd76a"/><circle cx="1212" cy="606" r="4" fill="#ffd76a"/>` +
    `<text x="1176" y="588" font-size="12" text-anchor="middle" fill="#fff">✦</text>` +
    `<circle cx="${px}" cy="${py}" r="5" fill="#fff" stroke="#e0453a" stroke-width="2.5"/>` +
    `<text x="1094" y="578" font-size="11" font-family="Georgia" fill="#fff3cf">🗺 Emberfall Vale</text></g>`;
}
function frame(title, defs, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">` +
    `<title>${esc(title)}</title><defs>${defs}</defs>${body}` +
    `<rect width="1280" height="720" fill="url(#vig)"/></svg>\n`;
}
const vig = `<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="58%" stop-color="rgba(0,0,0,0)"/><stop offset="100%" stop-color="rgba(0,0,0,.34)"/></radialGradient>`;
const grassGrad = `<linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74b35c"/><stop offset="1" stop-color="#4d8a42"/></linearGradient>`;

function scatter(seed, n, fn, avoid) {
  const r = rng(seed); let s = "";
  for (let i = 0; i < n; i++) { const x = 30 + r() * 1220, y = 60 + r() * 630; if (avoid && avoid(x, y)) continue; s += fn(x, y, 0.75 + r() * 0.6, r); }
  return s;
}

/* 1 — Emberwick village at midday */
{
  const trees = scatter(11, 26, (x, y, s, r) => r() < 0.5 ? pine(x, y, s, ["#1f5c33", "#276f3e", "#2f8549"]) : oak(x, y, s),
    (x, y) => x > 380 && x < 920 && y > 210 && y < 560);
  const body = `<rect width="1280" height="720" fill="url(#grass)"/>
    <path d="M0,720 C300,560 520,470 640,380 C760,290 1020,180 1280,90 L1280,150 C1040,240 800,340 680,425 C540,525 320,620 60,720 Z" fill="#c9a86a"/>
    <ellipse cx="640" cy="395" rx="270" ry="150" fill="#b8a888" opacity=".55"/>
    ${trees}
    ${house(470, 300, 18, false)}${house(810, 290, 210, false)}${house(430, 470, 130, false)}${house(850, 465, 280, false)}${house(640, 255, 40, false)}
    <text x="640" y="185" font-family="Georgia" font-weight="bold" font-size="24" text-anchor="middle" fill="#fff3cf" stroke="rgba(0,0,0,.55)" stroke-width="4" paint-order="stroke">🏘 Emberwick</text>
    <text x="560" y="430" font-size="30">👵</text><text x="540" y="400" font-family="Georgia" font-size="15" fill="#fff3cf">Elder Maren ❗</text>
    <text x="730" y="440" font-size="28">🧑‍🌾</text><text x="700" y="520" font-size="26">🐇</text>
    ${hero(640, 420)}
    <text x="300" y="600" font-size="24">💎</text><text x="980" y="590" font-size="24">🌿</text><text x="1020" y="240" font-size="24">🪙</text>
    ${hud("Gather 5 Emberheart crystals 💎", "Progress: 2 / 5 · Quest 1 of 5", "☀️ 11:24 · 📍 Emberwick", "💎 2   🌿 3   🪵 1   🪙 6")}
    ${minimap(1142, 644)}`;
  writeFileSync(join(out, "01-emberwick-village.svg"), frame("Emberfall Vale — Emberwick village", vig + grassGrad, body));
}
/* 2 — pine forest quest, wolves */
{
  const trees = scatter(23, 70, (x, y, s, r) => r() < 0.8 ? pine(x, y, s * 1.25, ["#17452a", "#1f5c33", "#276f3e"]) : oak(x, y, s),
    (x, y) => Math.hypot(x - 640, y - 400) < 190);
  const body = `<rect width="1280" height="720" fill="#33663c"/>
    <ellipse cx="640" cy="410" rx="330" ry="220" fill="#4d8a42" opacity=".8"/>
    ${trees}
    <text x="470" y="330" font-size="30">💎</text><text x="830" y="300" font-size="30">💎</text><text x="760" y="520" font-size="28">🪵</text>
    <text x="430" y="470" font-size="44">🐺</text><text x="880" y="450" font-size="44">🐺</text>
    <rect x="402" y="424" width="56" height="8" fill="rgba(0,0,0,.55)"/><rect x="403" y="425" width="34" height="6" fill="#e0453a"/>
    <text x="640" y="330" font-family="Georgia" font-weight="bold" font-size="20" text-anchor="middle" fill="#ffb84d">-22</text>
    ${hero(640, 415)}
    <path d="M668,392 A52,52 0 0 1 700,448" stroke="rgba(255,255,255,.65)" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${hud("Defeat 3 wolves 🐺 in the wilds", "Progress: 1 / 3 · Quest 3 of 5", "🌅 18:41 · 📍 the wilds", "💎 5   🌿 2   🪵 4   🪙 9")}
    ${minimap(1180, 630)}`;
  writeFileSync(join(out, "02-forest-wolves.svg"), frame("Emberfall Vale — forest wolf fight", vig, body));
}
/* 3 — night rain at the shrine */
{
  const r = rng(41); let rain = "";
  for (let i = 0; i < 130; i++) { const x = r() * 1280, y = r() * 720; rain += `<line x1="${x}" y1="${y}" x2="${x - 5}" y2="${y + 17}" stroke="rgba(174,205,255,.5)" stroke-width="1.6"/>`; }
  const trees = scatter(31, 34, (x, y, s) => pine(x, y, s * 1.15, ["#122e20", "#17452a", "#1f5c33"]),
    (x, y) => Math.hypot(x - 640, y - 360) < 260);
  const body = `<rect width="1280" height="720" fill="#24402e"/>
    <ellipse cx="640" cy="430" rx="360" ry="210" fill="#5c5340" opacity=".85"/>
    ${trees}
    <g><rect x="556" y="250" width="20" height="150" fill="#9a93ad"/><rect x="704" y="250" width="20" height="150" fill="#9a93ad"/>
    <rect x="550" y="238" width="32" height="13" fill="#aaa4bd"/><rect x="698" y="238" width="32" height="13" fill="#aaa4bd"/>
    <rect x="530" y="206" width="220" height="18" fill="#9a93ad"/>
    <circle cx="640" cy="330" r="150" fill="rgba(255,170,70,.20)"/><circle cx="640" cy="330" r="80" fill="rgba(255,190,80,.28)"/>
    <text x="640" y="352" font-size="58" text-anchor="middle">🔥</text>
    <text x="640" y="182" font-family="Georgia" font-weight="bold" font-size="25" text-anchor="middle" fill="#fff3cf" stroke="rgba(0,0,0,.6)" stroke-width="4" paint-order="stroke">✦ Ember Shrine</text></g>
    ${hero(640, 500)}
    <rect width="1280" height="720" fill="rgba(8,10,38,.42)"/>${rain}
    ${hud("Relight the Ember Shrine ✦", "Progress: 0 / 1 · Quest 5 of 5", "🌙 22:07 · 🌧 rain · 📍 Ember Shrine", "💎 7   🌿 4   🪵 8   🪙 14")}
    ${minimap(1176, 592)}`;
  writeFileSync(join(out, "03-shrine-night-rain.svg"), frame("Emberfall Vale — shrine at night in the rain", vig, body));
}
/* 4 — lakeside + mountains panorama */
{
  const trees = scatter(53, 30, (x, y, s, r) => r() < 0.6 ? pine(x, y, s, ["#1f5c33", "#276f3e", "#2f8549"]) : oak(x, y, s),
    (x, y) => y < 300 || (x > 760 && y > 380));
  let sparkle = ""; const r = rng(9);
  for (let i = 0; i < 40; i++) sparkle += `<rect x="${800 + r() * 440}" y="${420 + r() * 260}" width="${18 + r() * 26}" height="3" rx="1.5" fill="rgba(255,255,255,.35)"/>`;
  const peaks = [[90, 300, 190], [300, 320, 250], [540, 300, 205], [760, 325, 265], [1010, 305, 215], [1210, 320, 240]]
    .map(([x, y, h]) => `<polygon points="${x - h * 0.72},${y} ${x},${y - h} ${x + h * 0.72},${y}" fill="#8d8d99"/>` +
      `<polygon points="${x - h * 0.26},${y - h * 0.64} ${x},${y - h} ${x + h * 0.26},${y - h * 0.64} ${x + h * 0.1},${y - h * 0.52} ${x},${y - h * 0.6} ${x - h * 0.1},${y - h * 0.52}" fill="#f4f7fb"/>`).join("");
  const body = `<rect width="1280" height="720" fill="url(#sky)"/>
    <circle cx="1120" cy="105" r="46" fill="#ffd76a"/><circle cx="1120" cy="105" r="78" fill="rgba(255,215,106,.25)"/>
    ${peaks}
    <rect y="300" width="1280" height="420" fill="url(#grass)"/>
    <path d="M760,720 L760,470 C900,410 1120,430 1280,400 L1280,720 Z" fill="#2b6cb0"/>
    <path d="M760,720 L760,470 C900,410 1120,430 1280,400 L1280,428 C1120,458 905,438 788,492 L788,720 Z" fill="#e8d29a"/>
    ${sparkle}${trees}
    ${house(300, 520, 200, false)}${house(470, 560, 15, false)}
    <text x="385" y="452" font-family="Georgia" font-weight="bold" font-size="23" text-anchor="middle" fill="#fff3cf" stroke="rgba(0,0,0,.55)" stroke-width="4" paint-order="stroke">🏘 Lakeshore</text>
    <text x="600" y="500" font-size="34">🦌</text><text x="180" y="630" font-size="26">🦊</text>
    ${hero(640, 585)}
    ${hud("Collect 8 wood 🪵 and 6 coins 🪙", "Progress: 11 / 14 · Quest 4 of 5", "☀️ 15:52 · 📍 Lakeshore", "💎 6   🌿 5   🪵 7   🪙 4")}
    ${minimap(1212, 650)}`;
  const sky = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec3ee"/><stop offset="1" stop-color="#dff2fb"/></linearGradient>`;
  writeFileSync(join(out, "04-lakeshore-mountains.svg"), frame("Emberfall Vale — Lakeshore and the snow peaks", vig + grassGrad + sky, body));
}
console.log("wrote 4 screenshots to", out);
