// Bloomfield Valley — deterministic ?shot= presets for screenshots.
// Each preset builds a fixed, lively game state so the screenshots the
// maker takes are real renders of the game's own code, at its best.

import { newState, endDay } from './world.js';
import { newQuestState } from './quests.js';
import { CROPS } from './crops.js';

function finishState(state) {
  state.quests = newQuestState();
  state.bestScore = 0;
  return state;
}

// A half-grown garden: crops at several stages, watering can in hand,
// seed + harvest inventory stocked, season calendar on screen.
export function shotPlay() {
  const state = finishState(newState(false));
  state.screen = 'play';
  state.day = 9;
  state.coins = 128;
  state.score = 342;
  state.weather = 'sunny';
  state.selectedTool = 'can';
  state.selectedCrop = 'tomato';
  state.seeds = { lettuce: 3, carrot: 2, strawberry: 2, tomato: 4, corn: 1, sunflower: 2, pumpkin: 1, potato: 2, chili: 1, eggplant: 1, watermelon: 0, blueberry: 1 };
  state.harvest = { lettuce: 2, carrot: 3, strawberry: 1, tomato: 0, corn: 0, sunflower: 0, pumpkin: 0, potato: 1, chili: 0, eggplant: 0, watermelon: 0, blueberry: 0 };
  state.stats.harvested = 7;
  state.stats.earned = 64;
  state.stats.watered = 18;
  state.stats.maxCoins = 128;
  state.message = 'Day 9 — Summer. Your tomatoes are budding. Water the dry beds!';
  // Plant a spread of crops at mixed stages.
  const layout = [
    ['lettuce', 1.0], ['carrot', 0.9], ['tomato', 0.62], ['corn', 0.4], ['sunflower', 1.0], ['strawberry', 0.3],
    ['pumpkin', 0.5], ['potato', 0.8], ['chili', 0.25], ['eggplant', 0.55], ['watermelon', 0.15], ['blueberry', 0.7],
    ['lettuce', 0.45], ['tomato', 1.0], ['carrot', 0.2], ['corn', 0.85], ['strawberry', 1.0], ['sunflower', 0.5],
    ['potato', 0.35], ['pumpkin', 0.9], ['chili', 0.65], ['eggplant', 0.1], ['blueberry', 1.0], ['watermelon', 0.45],
  ];
  layout.forEach(([id, growth], i) => {
    const p = state.plots[i];
    p.tilled = true;
    p.cropId = id;
    p.growth = growth;
    p.water = 30 + ((i * 37) % 70);
    state.plantedTypes.add(id);
  });
  // A weed in one corner bed, one thirsty bed.
  state.plots[23].weed = true;
  state.plots[5].water = 8;
  state.plots[5].wilt = 2;
  // Gardener stands in the garden holding the watering can.
  state.mouse = { x: 560, y: 420, inside: true };
  state.hoverPlot = 8;
  state.quests[0].done = true;
  state.quests[6].done = true;
  return state;
}

// Title screen with a lively garden behind it.
export function shotStart() {
  const state = finishState(newState(false));
  state.screen = 'title';
  state.bestScore = 1280;
  return state;
}

// Harvest moment: many ripe crops glowing, basket full, autumn light.
export function shotHarvest() {
  const state = shotPlay();
  state.day = 16;
  state.weather = 'rain';
  state.selectedTool = 'basket';
  state.message = 'Day 16 — Autumn. Rain waters every bed! Harvest the glowing crops.';
  for (const p of state.plots) {
    if (p.cropId) {
      p.growth = 1;
      p.water = 90;
    }
  }
  state.plots[3].growth = 0.6;
  state.plots[10].growth = 0.4;
  state.harvest = { lettuce: 4, carrot: 5, strawberry: 3, tomato: 2, corn: 1, sunflower: 2, pumpkin: 1, potato: 3, chili: 1, eggplant: 0, watermelon: 0, blueberry: 2 };
  state.coins = 246;
  state.score = 980;
  state.mouse = { x: 620, y: 300, inside: true };
  state.hoverPlot = 2;
  return state;
}

// Year review: final score, medals, quest tally.
export function shotEnd() {
  const state = shotPlay();
  state.day = 29;
  state.screen = 'review';
  state.score = 3420;
  state.coins = 512;
  state.stats.harvested = 41;
  state.stats.earned = 486;
  state.stats.watered = 63;
  state.stats.weedsCleared = 9;
  state.stats.sold = 38;
  state.plantedTypes = new Set(CROPS.map((c) => c.id));
  state.quests.forEach((q, i) => { if (i < 9) q.done = true; });
  state.stats.questsDone = 9;
  state.medals = ['Bronze', 'Silver', 'Gold'];
  state.bestScore = 3420;
  return state;
}

export function shotState(name) {
  if (name === 'play') return shotPlay();
  if (name === 'harvest') return shotHarvest();
  if (name === 'end') return shotEnd();
  return shotStart();
}
