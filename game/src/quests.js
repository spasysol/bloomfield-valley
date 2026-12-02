// Bloomfield Valley — the 12 quests.
// Quests give the year a spine: plant, water, harvest, earn and survive.
// Each quest tracks one counter and pays coins + score when it completes.

export const QUESTS = [
  { id: 'first-sprout', name: 'First Sprout', desc: 'Harvest your very first crop.', target: 1, stat: 'harvested', reward: 15 },
  { id: 'green-thumb', name: 'Green Thumb', desc: 'Harvest 10 crops in one year.', target: 10, stat: 'harvested', reward: 40 },
  { id: 'full-basket', name: 'Full Basket', desc: 'Harvest 30 crops in one year.', target: 30, stat: 'harvested', reward: 100 },
  { id: 'market-day', name: 'Market Day', desc: 'Earn 150 coins from selling harvests.', target: 150, stat: 'earned', reward: 50 },
  { id: 'rich-harvest', name: 'Rich Harvest', desc: 'Hold 500 coins at once.', target: 500, stat: 'maxCoins', reward: 80 },
  { id: 'botanist', name: 'Botanist', desc: 'Plant all 12 crop types this year.', target: 12, stat: 'plantedTypes', reward: 120 },
  { id: 'water-wise', name: 'Water Wise', desc: 'Water 40 beds.', target: 40, stat: 'watered', reward: 40 },
  { id: 'weed-warrior', name: 'Weed Warrior', desc: 'Clear 12 weeds with the hoe.', target: 12, stat: 'weedsCleared', reward: 45 },
  { id: 'golden-crop', name: 'Golden Crop', desc: 'Harvest a ripe Pumpkin.', target: 1, stat: 'pumpkins', reward: 60 },
  { id: 'seasoned', name: 'Seasoned', desc: 'Survive to Day 8.', target: 8, stat: 'day', reward: 30 },
  { id: 'year-round', name: 'Year Round', desc: 'Reach Winter, Day 22.', target: 22, stat: 'day', reward: 70 },
  { id: 'master-gardener', name: 'Master Gardener', desc: 'Reach a score of 3000.', target: 3000, stat: 'score', reward: 150 },
];

export function newQuestState() {
  return QUESTS.map((q) => ({ id: q.id, done: false }));
}

export function questById(id) {
  return QUESTS.find((q) => q.id === id) || null;
}

// Read the tracked value for a quest from the run stats.
export function questValue(quest, stats, state) {
  switch (quest.stat) {
    case 'harvested': return stats.harvested;
    case 'earned': return stats.earned;
    case 'maxCoins': return stats.maxCoins;
    case 'plantedTypes': return state.plantedTypes.size;
    case 'watered': return stats.watered;
    case 'weedsCleared': return stats.weedsCleared;
    case 'pumpkins': return stats.pumpkins;
    case 'day': return state.day;
    case 'score': return state.score;
    default: return 0;
  }
}

// Check every unfinished quest; returns the quests that just completed.
export function checkQuests(state) {
  const done = [];
  for (const qs of state.quests) {
    if (qs.done) continue;
    const q = questById(qs.id);
    if (!q) continue;
    if (questValue(q, state.stats, state) >= q.target) {
      qs.done = true;
      state.coins += q.reward;
      state.score += 100;
      state.stats.questsDone += 1;
      done.push(q);
    }
  }
  return done;
}

export function questsDoneCount(state) {
  return state.quests.filter((q) => q.done).length;
}
