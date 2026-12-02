// Bloomfield Valley — game shell: loop, screens, clicks and keys.
// One file, one job: own the state, run the frame loop, and route input.

import { CANVAS_W, CANVAS_H, makeRng } from './config.js';
import { CROPS, cropById } from './crops.js';
import { TOOLS } from './tools.js';
import { newQuestState } from './quests.js';
import {
  newState, applyTool, buySeed, buyFertilizer, sellAll, endDay,
  afterAction, awardMedals,
} from './world.js';
import { render, titleButtons, reviewButtons, bottomBarButtons, panelButtons } from './render.js';
import { canvasPos, plotFromPoint, toolSlotAt, seedSlotAt, buttonAt, handleKey } from './input.js';
import {
  setMuted, playPlant, playWater, playHarvest, playCoin, playError, playQuest, playDay,
} from './audio.js';
import { shotState } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');

let state;
let showHow = false;

function freshState(sandbox) {
  const s = newState(sandbox);
  s.quests = newQuestState();
  s.bestScore = loadBest();
  return s;
}

function loadBest() {
  try {
    return Number(window.localStorage.getItem('bloomfield-best') || 0) || 0;
  } catch (e) {
    return 0;
  }
}

function saveBest() {
  try {
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      window.localStorage.setItem('bloomfield-best', String(state.bestScore));
    }
  } catch (e) {
    // Storage may be blocked on hosted pages; best score is a bonus, not a need.
  }
}

function startGame(sandbox) {
  state = freshState(sandbox);
  state.screen = 'play';
  state.message = sandbox
    ? 'Sandbox mode: unlimited seeds and coins, nothing wilts. Have fun!'
    : 'Day 1 — Spring. Till a bed with the Hoe (1), then plant a seed (3).';
}

function celebrateQuests(done) {
  if (!done.length) return;
  playQuest();
  const names = done.map((q) => q.name).join(', ');
  state.message = `Quest complete: ${names}! +${done.reduce((a, q) => a + q.reward, 0)} coins, +100 score each.`;
}

function soundFor(tool, msg) {
  if (/No |Not enough|Nothing|Already|first|Out of/.test(msg)) {
    playError();
    return;
  }
  if (tool === 'can') playWater();
  else if (tool === 'seeds') playPlant();
  else if (tool === 'basket') playHarvest();
  else playPlant();
}

function doEndDay() {
  playDay();
  endDay(state);
  if (state.screen === 'review') {
    saveBest();
    return;
  }
  const done = afterAction(state);
  celebrateQuests(done);
}

function onClick(evt) {
  const { x, y } = canvasPos(canvas, evt);
  state.mouse = { x, y, inside: true };

  if (state.screen === 'title') {
    if (showHow) {
      showHow = false;
      return;
    }
    const id = buttonAt(titleButtons(), x, y);
    if (id === 'start') startGame(false);
    else if (id === 'sandbox') startGame(true);
    else if (id === 'how') showHow = true;
    return;
  }

  if (state.screen === 'review') {
    const id = buttonAt(reviewButtons(), x, y);
    if (id === 'again') startGame(false);
    else if (id === 'sandbox') startGame(true);
    else if (id === 'title') {
      state = freshState(false);
      state.screen = 'title';
    }
    return;
  }

  // Play screen.
  const toolSlot = toolSlotAt(x, y);
  if (toolSlot >= 0) {
    state.selectedTool = TOOLS[toolSlot].id;
    state.message = `${TOOLS[toolSlot].name}: ${TOOLS[toolSlot].tip}`;
    return;
  }

  const seedIdx = seedSlotAt(x, y);
  if (seedIdx >= 0) {
    state.selectedCrop = CROPS[seedIdx].id;
    state.selectedTool = 'seeds';
    const crop = CROPS[seedIdx];
    state.message = `${crop.name} selected — ${crop.blurb} Seed ${crop.seedCost}c, sells for ${crop.sell}c, ${crop.growDays} days.`;
    return;
  }

  const panelId = buttonAt(panelButtons(state), x, y);
  if (panelId === 'buy-seed') {
    state.message = buySeed(state, state.selectedCrop);
    playCoin();
    celebrateQuests(afterAction(state));
    return;
  }
  if (panelId === 'buy-fert') {
    state.message = buyFertilizer(state);
    playCoin();
    return;
  }
  if (panelId === 'sell-all') {
    state.message = sellAll(state);
    playCoin();
    celebrateQuests(afterAction(state));
    return;
  }

  const barId = buttonAt(bottomBarButtons(), x, y);
  if (barId === 'endday') {
    doEndDay();
    return;
  }

  const plot = plotFromPoint(x, y);
  if (plot) {
    const msg = applyTool(state, plot.col, plot.row);
    state.message = msg;
    soundFor(state.selectedTool, msg);
    celebrateQuests(afterAction(state));
    if (state.screen === 'review') saveBest();
  }
}

function onMove(evt) {
  const { x, y } = canvasPos(canvas, evt);
  state.mouse = { x, y, inside: true };
  const plot = plotFromPoint(x, y);
  state.hoverPlot = plot ? plot.index : -1;
}

function onKey(evt) {
  handleKey(evt, state, {
    selectTool: (id) => {
      state.selectedTool = id;
      const t = TOOLS.find((t) => t.id === id);
      if (t) state.message = `${t.name}: ${t.tip}`;
    },
    endDay: () => doEndDay(),
    toggleMute: () => {
      state.muted = !state.muted;
      setMuted(state.muted);
      state.message = state.muted ? 'Sound muted (M to unmute).' : 'Sound on.';
    },
    toTitle: () => {
      if (state.screen === 'play') saveBest();
      state = freshState(false);
      state.screen = 'title';
      showHow = false;
    },
  });
}

function frame() {
  // Sparkles fade even between clicks.
  if (state.screen === 'play') {
    for (const p of state.plots) if (p.sparkle > 0) p.sparkle -= 0.2;
  }
  render(ctx, state, showHow);
  window.requestAnimationFrame(frame);
}

function init() {
  if (shotName) {
    state = shotState(shotName);
    state.bestScore = state.bestScore || loadBest();
  } else {
    state = freshState(false);
    state.screen = 'title';
  }
  canvas.addEventListener('click', onClick);
  canvas.addEventListener('mousemove', onMove);
  canvas.addEventListener('mouseleave', () => {
    state.mouse.inside = false;
    state.hoverPlot = -1;
  });
  window.addEventListener('keydown', onKey);
  window.requestAnimationFrame(frame);
}

init();
