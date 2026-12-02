// Bloomfield Valley — the 6 tools.
// The gardener carries one tool at a time; click a bed to use it.
// Keys 1-6 select tools, mouse click applies them.

export const TOOLS = [
  {
    id: 'hoe', name: 'Hoe', key: '1', cost: 0,
    verb: 'Till',
    desc: 'Till grass into a soft bed. Clears weeds too.',
    tip: 'Click untilled grass to till it. Click a weed to clear it.',
  },
  {
    id: 'can', name: 'Watering Can', key: '2', cost: 0,
    verb: 'Water',
    desc: 'Pour water on a bed. Crops only grow while moist.',
    tip: 'Click a bed to soak it to 100% moisture.',
  },
  {
    id: 'seeds', name: 'Seed Pouch', key: '3', cost: 0,
    verb: 'Plant',
    desc: 'Plant the selected seed in a tilled, empty bed.',
    tip: 'Pick a seed in the Seed Shop panel, then click a bed.',
  },
  {
    id: 'basket', name: 'Harvest Basket', key: '4', cost: 0,
    verb: 'Harvest',
    desc: 'Pick ripe crops into your harvest basket.',
    tip: 'Click a glowing Ready crop to harvest it.',
  },
  {
    id: 'shovel', name: 'Shovel', key: '5', cost: 0,
    verb: 'Clear',
    desc: 'Dig out a dead or unwanted crop to free the bed.',
    tip: 'Click a wilted or planted bed to clear it.',
  },
  {
    id: 'fertilizer', name: 'Fertilizer', key: '6', cost: 8,
    verb: 'Feed',
    desc: 'Rich compost: +50% growth tomorrow. Costs 8 coins a scoop.',
    tip: 'Click a growing crop to feed it. Buy more in the shop.',
  },
];

export const TOOL_BY_ID = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

export function toolById(id) {
  return TOOL_BY_ID[id] || TOOLS[0];
}

export function toolByKey(key) {
  return TOOLS.find((t) => t.key === key) || null;
}
