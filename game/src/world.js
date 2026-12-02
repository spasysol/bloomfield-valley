// Bloomfield Valley — the garden world: plots, days, money and score.
// One file, one job: the live state of a year and every rule that moves it.

import {
  GRID_COLS, GRID_ROWS, DAYS_PER_YEAR, START_COINS, START_FERTILIZER,
  FERTILIZER_COST, MEDALS, makeRng, clamp,
} from './config.js';
import { CROPS, cropById, seasonGrowthFactor, stageOf } from './crops.js';
import { seasonOfDay, rollWeather, overnightDry, WEATHER } from './seasons.js';
import { checkQuests, questsDoneCount } from './quests.js';

export function newPlot() {
  return {
    tilled: false, cropId: null, growth: 0, water: 0,
    weed: false, wilt: 0, fed: false, sparkle: 0,
  };
}

export function newState(sandbox = false) {
  const plots = [];
  for (let i = 0; i < GRID_COLS * GRID_ROWS; i++) plots.push(newPlot());
  return {
    screen: 'title', // title | play | review
    sandbox,
    day: 1,
    coins: sandbox ? 9999 : START_COINS,
    score: 0,
    plots,
    seeds: Object.fromEntries(CROPS.map((c) => [c.id, sandbox ? 99 : 0])),
    harvest: Object.fromEntries(CROPS.map((c) => [c.id, 0])),
    fertilizer: sandbox ? 99 : START_FERTILIZER,
    selectedCrop: 'lettuce',
    selectedTool: 'hoe',
    weather: 'sunny',
    message: sandbox
      ? 'Sandbox mode: unlimited seeds and coins, nothing wilts.'
      : 'Welcome to Bloomfield Valley! Till a bed with the Hoe (1).',
    stats: {
      harvested: 0, earned: 0, maxCoins: sandbox ? 9999 : START_COINS,
      watered: 0, weedsCleared: 0, pumpkins: 0, planted: 0,
      questsDone: 0, sold: 0,
    },
    plantedTypes: new Set(),
    quests: null, // filled by caller (quests.js) to avoid a cycle
    medals: [],
    hoverPlot: -1,
    mouse: { x: 0, y: 0, inside: false },
    rng: makeRng(20261201),
    yearDone: false,
    muted: false,
  };
}

export function season(state) {
  return seasonOfDay(state.day);
}

export function plotAt(state, col, row) {
  if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
  return state.plots[row * GRID_COLS + col];
}

export function plotIndex(col, row) {
  return row * GRID_COLS + col;
}

// --- Tool actions -----------------------------------------------------------

export function applyTool(state, col, row) {
  const plot = plotAt(state, col, row);
  if (!plot || state.screen !== 'play') return 'Use tools while playing.';
  const tool = state.selectedTool;

  if (tool === 'hoe') {
    if (plot.weed) {
      plot.weed = false;
      state.stats.weedsCleared += 1;
      state.score += 2;
      return 'Weed cleared! The bed breathes again.';
    }
    if (!plot.tilled) {
      plot.tilled = true;
      plot.water = 30;
      state.score += 1;
      return 'Bed tilled. Soft soil, ready for seeds.';
    }
    return 'Already tilled. Plant something here!';
  }

  if (tool === 'can') {
    if (!plot.tilled) return 'Till the grass first with the Hoe.';
    plot.water = 100;
    plot.wilt = 0;
    plot.sparkle = 30;
    state.stats.watered += 1;
    state.score += 1;
    return 'Splish! Bed soaked to 100% moisture.';
  }

  if (tool === 'seeds') {
    if (!plot.tilled) return 'Till the grass first with the Hoe.';
    if (plot.cropId) return 'Something already grows here.';
    if (plot.weed) return 'Clear the weed with the Hoe first.';
    const crop = cropById(state.selectedCrop);
    if (!crop) return 'Pick a seed from the Seed Shop first.';
    if (!state.sandbox && state.seeds[crop.id] <= 0) {
      return `No ${crop.name} seeds left — buy more in the Seed Shop.`;
    }
    if (!state.sandbox) state.seeds[crop.id] -= 1;
    plot.cropId = crop.id;
    plot.growth = 0;
    plot.fed = false;
    state.plantedTypes.add(crop.id);
    state.stats.planted += 1;
    state.score += 3;
    return `Planted ${crop.name}. Water it and watch it grow!`;
  }

  if (tool === 'basket') {
    if (!plot.cropId) return 'Nothing to harvest here.';
    const crop = cropById(plot.cropId);
    if (plot.growth < 1) {
      const stage = stageOf(plot.growth);
      return `${crop.name} is not ripe yet (${['Seed', 'Sprout', 'Growing', 'Budding', 'Ready'][stage]}).`;
    }
    state.harvest[crop.id] += 1;
    state.stats.harvested += 1;
    if (crop.id === 'pumpkin') state.stats.pumpkins += 1;
    state.score += 10;
    plot.cropId = null;
    plot.growth = 0;
    plot.fed = false;
    plot.sparkle = 40;
    return `Harvested a ${crop.name}! Sell it in the Harvest panel.`;
  }

  if (tool === 'shovel') {
    if (!plot.cropId && !plot.tilled && !plot.weed) return 'Nothing to dig here.';
    plot.cropId = null;
    plot.growth = 0;
    plot.tilled = false;
    plot.water = 0;
    plot.weed = false;
    plot.wilt = 0;
    plot.fed = false;
    return 'Bed cleared back to grass.';
  }

  if (tool === 'fertilizer') {
    if (!plot.cropId) return 'Fertilizer only helps a growing crop.';
    if (plot.fed) return 'Already fed — one scoop per crop.';
    if (!state.sandbox && state.fertilizer <= 0) return 'Out of fertilizer. Buy more (8 coins) in the shop.';
    if (!state.sandbox) {
      if (state.coins < FERTILIZER_COST) return 'Not enough coins for fertilizer (8).';
      state.coins -= FERTILIZER_COST;
      state.fertilizer -= 1;
    }
    plot.fed = true;
    plot.sparkle = 40;
    state.score += 2;
    return 'Fed with rich compost! +50% growth tomorrow.';
  }

  return 'Nothing happened.';
}

// --- Shop -------------------------------------------------------------------

export function buySeed(state, cropId) {
  const crop = cropById(cropId);
  if (!crop) return 'Unknown seed.';
  if (state.sandbox) {
    state.seeds[cropId] += 5;
    return `Sandbox: +5 ${crop.name} seeds.`;
  }
  if (state.coins < crop.seedCost) return `Need ${crop.seedCost} coins for ${crop.name} seeds.`;
  state.coins -= crop.seedCost;
  state.seeds[cropId] += 1;
  state.selectedCrop = cropId;
  return `Bought 1 ${crop.name} seed for ${crop.seedCost} coins.`;
}

export function buyFertilizer(state) {
  if (state.sandbox) {
    state.fertilizer += 5;
    return 'Sandbox: +5 fertilizer.';
  }
  if (state.coins < FERTILIZER_COST) return `Need ${FERTILIZER_COST} coins for fertilizer.`;
  state.coins -= FERTILIZER_COST;
  state.fertilizer += 1;
  return 'Bought 1 fertilizer scoop.';
}

export function sellAll(state) {
  let total = 0;
  let count = 0;
  for (const crop of CROPS) {
    const n = state.harvest[crop.id];
    if (n > 0) {
      total += n * crop.sell;
      count += n;
      state.harvest[crop.id] = 0;
    }
  }
  if (count === 0) return 'Basket is empty — harvest something first.';
  state.coins += total;
  state.stats.earned += total;
  state.stats.sold += count;
  state.score += total;
  state.stats.maxCoins = Math.max(state.stats.maxCoins, state.coins);
  return `Sold ${count} crops for ${total} coins at the market!`;
}

// --- Days, growth, weather --------------------------------------------------

export function endDay(state) {
  if (state.screen !== 'play') return;
  const s = season(state);
  const weather = state.weather;

  for (const plot of state.plots) {
    if (plot.sparkle > 0) plot.sparkle -= 1;
    if (!plot.tilled) continue;
    if (weather === 'rain') plot.water = Math.min(100, plot.water + 50);

    if (plot.cropId) {
      const crop = cropById(plot.cropId);
      const moist = plot.water > 20;
      if (moist) {
        let rate = (1 / crop.growDays) * seasonGrowthFactor(crop, s.id);
        if (weather === 'snow') rate *= 0.5;
        if (plot.fed) rate *= 1.5;
        plot.growth = clamp(plot.growth + rate, 0, 1);
        plot.wilt = 0;
      } else {
        plot.wilt += 1;
        if (plot.wilt >= 3 && !state.sandbox) {
          // Wilted past saving: the crop dies.
          plot.cropId = null;
          plot.growth = 0;
          plot.wilt = 0;
          plot.fed = false;
        }
      }
      if (weather === 'frost' && !crop.loves.includes('winter') && crop.id !== 'blueberry') {
        plot.growth = Math.max(0, plot.growth - 0.2);
      }
    }
    plot.water = Math.max(0, plot.water - overnightDry(s, weather));
    plot.fed = false;
  }

  // Weeds creep in overnight.
  const rng = state.rng;
  if (rng() < 0.45) {
    const i = Math.floor(rng() * state.plots.length);
    const p = state.plots[i];
    if (p.tilled && !p.weed) p.weed = true;
  }

  state.day += 1;
  state.score += 5; // surviving another day is worth something
  if (state.day > DAYS_PER_YEAR) {
    state.yearDone = true;
    state.screen = 'review';
    awardMedals(state);
    return;
  }
  state.weather = rollWeather(season(state), state.rng);
  const w = WEATHER[state.weather];
  state.message = `Day ${state.day} — ${season(state).name}. ${w.name}: ${w.desc}`;
}

export function awardMedals(state) {
  state.medals = MEDALS.filter((m) => state.score >= m.min).map((m) => m.name);
}

export function currentMedal(state) {
  let best = null;
  for (const m of MEDALS) if (state.score >= m.min) best = m;
  return best;
}

// Called after any action that might complete a quest.
export function afterAction(state) {
  const done = checkQuests(state);
  state.stats.maxCoins = Math.max(state.stats.maxCoins, state.coins);
  return done;
}

export function questsDone(state) {
  return questsDoneCount(state);
}

export function readyCount(state) {
  return state.plots.filter((p) => p.cropId && p.growth >= 1).length;
}

export function growingCount(state) {
  return state.plots.filter((p) => p.cropId && p.growth < 1).length;
}
