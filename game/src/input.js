// Bloomfield Valley — mouse + keyboard input.
// One file, one job: turn pointer and key events into game intents that
// main.js acts on. Hit-testing helpers live here so render and input agree.

import { GRID_X, GRID_Y, PLOT, PLOT_GAP, GRID_COLS, GRID_ROWS, TOOLBAR, PANEL, BOTTOM_BAR } from './config.js';
import { toolByKey } from './tools.js';

export function canvasPos(canvas, evt) {
  const rect = canvas.getBoundingClientRect();
  const x = ((evt.clientX - rect.left) / rect.width) * canvas.width;
  const y = ((evt.clientY - rect.top) / rect.height) * canvas.height;
  return { x, y };
}

export function plotFromPoint(x, y) {
  const col = Math.floor((x - GRID_X) / (PLOT + PLOT_GAP));
  const row = Math.floor((y - GRID_Y) / (PLOT + PLOT_GAP));
  if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
  const px = GRID_X + col * (PLOT + PLOT_GAP);
  const py = GRID_Y + row * (PLOT + PLOT_GAP);
  if (x < px || x > px + PLOT || y < py || y > py + PLOT) return null;
  return { col, row, index: row * GRID_COLS + col };
}

export function pointIn(r, x, y) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

// Tool buttons in the left toolbar: 6 rows.
export function toolSlotAt(x, y) {
  if (!pointIn(TOOLBAR, x, y)) return -1;
  const rel = y - (TOOLBAR.y + 34);
  const slot = Math.floor(rel / 62);
  if (slot < 0 || slot > 5) return -1;
  return slot;
}

// Seed packets in the right panel: rows of 2 columns.
export function seedSlotAt(x, y) {
  const top = PANEL.y + 64;
  if (x < PANEL.x + 8 || x > PANEL.x + PANEL.w - 8) return -1;
  if (y < top || y > top + 6 * 42) return -1;
  const col = x < PANEL.x + PANEL.w / 2 ? 0 : 1;
  const row = Math.floor((y - top) / 42);
  const idx = row * 2 + col;
  return idx >= 0 && idx < 12 ? idx : -1;
}

// Buttons are described by main.js and passed in as {id, x, y, w, h}.
export function buttonAt(buttons, x, y) {
  for (const b of buttons) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b.id;
  }
  return null;
}

export function handleKey(evt, state, actions) {
  const k = evt.key;
  if (k >= '1' && k <= '6') {
    const tool = toolByKey(k);
    if (tool) {
      actions.selectTool(tool.id);
      evt.preventDefault();
      return true;
    }
  }
  if (k === ' ' || k === 'Enter') {
    if (state.screen === 'play') {
      actions.endDay();
      evt.preventDefault();
      return true;
    }
  }
  if (k === 'm' || k === 'M') {
    actions.toggleMute();
    return true;
  }
  if (k === 'Escape') {
    actions.toTitle();
    return true;
  }
  return false;
}
