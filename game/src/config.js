// Bloomfield Valley — shared constants for the whole garden game.
// One file, one job: every number the other modules agree on lives here.

export const CANVAS_W = 1280;
export const CANVAS_H = 800;

// Garden grid: 6 columns x 4 rows = 24 beds.
export const GRID_COLS = 6;
export const GRID_ROWS = 4;
export const PLOT = 104; // plot square size in px
export const PLOT_GAP = 12;
export const GRID_X = 268;
export const GRID_Y = 168;

// Layout rectangles (used by input + render so they never drift apart).
export const HUD_H = 116;
export const TOOLBAR = { x: 16, y: 132, w: 232, h: 560 };
export const PANEL = { x: 1012, y: 132, w: 252, h: 560 };
export const BOTTOM_BAR = { x: 16, y: 704, w: 1248, h: 84 };

// A year is 4 seasons x 7 days = 28 days.
export const DAYS_PER_SEASON = 7;
export const SEASON_COUNT = 4;
export const DAYS_PER_YEAR = DAYS_PER_SEASON * SEASON_COUNT;

// Growth stages every crop walks through.
export const STAGE_NAMES = ['Seed', 'Sprout', 'Growing', 'Budding', 'Ready'];
export const STAGE_COUNT = 5;

// Starting resources.
export const START_COINS = 60;
export const START_FERTILIZER = 5;
export const FERTILIZER_COST = 8;

// Score + medal thresholds.
export const MEDALS = [
  { name: 'Bronze', min: 500, color: '#c98a4b' },
  { name: 'Silver', min: 1500, color: '#b8c0c8' },
  { name: 'Gold', min: 3000, color: '#f2c14e' },
  { name: 'Platinum', min: 6000, color: '#7fe3d0' },
];

// Deterministic RNG (mulberry32) so ?shot= screenshots always look the same.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function formatCoins(n) {
  return Math.floor(n).toLocaleString('en-US');
}
