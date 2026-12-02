// Bloomfield Valley — the 12 crops.
// Each crop: how many days it takes, what its seed costs, what it sells for,
// which seasons it loves (2x growth) and which it hates (0.5x), and the
// colours used to draw it at every growth stage. All original names.

export const CROPS = [
  {
    id: 'lettuce', name: 'Lettuce', growDays: 3, seedCost: 2, sell: 6,
    loves: ['spring', 'autumn'], hates: ['summer'],
    leaf: '#7ec850', fruit: '#a8e063', stem: '#4c8a2f', shape: 'leafy',
    blurb: 'Fast and forgiving. Three days from seed to salad.',
  },
  {
    id: 'carrot', name: 'Carrot', growDays: 4, seedCost: 3, sell: 9,
    loves: ['spring', 'autumn'], hates: ['summer'],
    leaf: '#4fae4a', fruit: '#ff8c2e', stem: '#3d8b37', shape: 'root',
    blurb: 'Sweet roots. Pull them up when the tops go tall.',
  },
  {
    id: 'strawberry', name: 'Strawberry', growDays: 5, seedCost: 5, sell: 14,
    loves: ['spring', 'summer'], hates: ['winter'],
    leaf: '#3f9e3a', fruit: '#e83e5f', stem: '#2f7a2c', shape: 'berry',
    blurb: 'Red jewels on low vines. Birds love them too.',
  },
  {
    id: 'tomato', name: 'Tomato', growDays: 6, seedCost: 4, sell: 15,
    loves: ['summer'], hates: ['winter'],
    leaf: '#3e9c46', fruit: '#e23b2e', stem: '#2f7a2c', shape: 'vine',
    blurb: 'The summer classic. Heavy vines, heavier baskets.',
  },
  {
    id: 'corn', name: 'Corn', growDays: 7, seedCost: 5, sell: 18,
    loves: ['summer'], hates: ['winter', 'autumn'],
    leaf: '#5aa843', fruit: '#ffd23e', stem: '#3f8a2f', shape: 'tall',
    blurb: 'Grows taller than the gardener. Golden ears in a week.',
  },
  {
    id: 'sunflower', name: 'Sunflower', growDays: 5, seedCost: 4, sell: 12,
    loves: ['summer'], hates: ['winter'],
    leaf: '#4c9a3f', fruit: '#ffc93e', stem: '#35702a', shape: 'flower',
    blurb: 'Follows the sun and brightens the whole row.',
  },
  {
    id: 'pumpkin', name: 'Pumpkin', growDays: 9, seedCost: 8, sell: 32,
    loves: ['autumn'], hates: ['winter', 'spring'],
    leaf: '#4c8a35', fruit: '#ff7a1a', stem: '#2f6b22', shape: 'round',
    blurb: 'Slow, fat and worth every day. The autumn jackpot.',
  },
  {
    id: 'potato', name: 'Potato', growDays: 6, seedCost: 3, sell: 11,
    loves: ['autumn', 'spring'], hates: ['summer'],
    leaf: '#55a04a', fruit: '#d9a066', stem: '#3d7a35', shape: 'root',
    blurb: 'Quiet underground worker. Dig deep for a full sack.',
  },
  {
    id: 'chili', name: 'Chili', growDays: 7, seedCost: 6, sell: 20,
    loves: ['summer'], hates: ['winter', 'autumn'],
    leaf: '#3f9440', fruit: '#d92020', stem: '#2c6e2c', shape: 'berry',
    blurb: 'Small peppers, big fire. Handle with gloves.',
  },
  {
    id: 'eggplant', name: 'Eggplant', growDays: 8, seedCost: 6, sell: 22,
    loves: ['summer', 'autumn'], hates: ['winter'],
    leaf: '#4a9440', fruit: '#7b3fa0', stem: '#35702a', shape: 'round',
    blurb: 'Glossy purple fruit on a proud bush.',
  },
  {
    id: 'watermelon', name: 'Watermelon', growDays: 10, seedCost: 10, sell: 40,
    loves: ['summer'], hates: ['winter', 'autumn', 'spring'],
    leaf: '#4c9a45', fruit: '#2fae5f', stem: '#35702a', shape: 'round',
    blurb: 'Ten days for the biggest prize in the valley.',
  },
  {
    id: 'blueberry', name: 'Blueberry', growDays: 8, seedCost: 7, sell: 24,
    loves: ['spring', 'summer'], hates: [],
    leaf: '#3d8a44', fruit: '#4a5fd5', stem: '#2c6e30', shape: 'berry',
    blurb: 'A patient bush that pays in handfuls of blue.',
  },
];

export const CROP_BY_ID = Object.fromEntries(CROPS.map((c) => [c.id, c]));

export function cropById(id) {
  return CROP_BY_ID[id] || null;
}

// Growth multiplier for a crop in a season: loved 1.5x, hated 0.5x, else 1x.
export function seasonGrowthFactor(crop, seasonId) {
  if (crop.loves.includes(seasonId)) return 1.5;
  if (crop.hates.includes(seasonId)) return 0.5;
  return 1;
}

// Stage 0..4 from growth 0..1.
export function stageOf(growth) {
  if (growth >= 1) return 4;
  if (growth >= 0.75) return 3;
  if (growth >= 0.45) return 2;
  if (growth >= 0.15) return 1;
  return 0;
}
