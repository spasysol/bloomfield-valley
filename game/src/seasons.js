// Bloomfield Valley — the 4 seasons, the calendar and the weather.
// Seasons change what grows, how fast soil dries and what the sky does.
// A year is 28 days: 7 days per season.

import { DAYS_PER_SEASON } from './config.js';

export const SEASONS = [
  {
    id: 'spring', name: 'Spring', dayLabel: 'Spring',
    sky: '#aee3f5', grass: '#7cc46a', soil: '#6b4a2f', accent: '#ff8fb3',
    blurb: 'Soft rain, gentle sun. Almost everything loves spring.',
    weather: [['sunny', 0.45], ['rain', 0.35], ['cloudy', 0.2]],
    dryRate: 22,
  },
  {
    id: 'summer', name: 'Summer', dayLabel: 'Summer',
    sky: '#ffe9a8', grass: '#8fce62', soil: '#7a5233', accent: '#ffb03a',
    blurb: 'Long hot days. Soil dries fast — keep the can handy.',
    weather: [['sunny', 0.6], ['heat', 0.2], ['cloudy', 0.15], ['rain', 0.05]],
    dryRate: 40,
  },
  {
    id: 'autumn', name: 'Autumn', dayLabel: 'Autumn',
    sky: '#f7c98f', grass: '#c9a24d', soil: '#5f4128', accent: '#e2703a',
    blurb: 'Cool air, fat pumpkins. The harvest season.',
    weather: [['cloudy', 0.4], ['sunny', 0.3], ['rain', 0.3]],
    dryRate: 25,
  },
  {
    id: 'winter', name: 'Winter', dayLabel: 'Winter',
    sky: '#dfe9f5', grass: '#a8b8c8', soil: '#4a3a2c', accent: '#7fb3e8',
    blurb: 'Frost on the beds. Only the hardy keep growing.',
    weather: [['snow', 0.35], ['cloudy', 0.35], ['sunny', 0.2], ['frost', 0.1]],
    dryRate: 15,
  },
];

export const SEASON_BY_ID = Object.fromEntries(SEASONS.map((s) => [s.id, s]));

export function seasonOfDay(day) {
  // day is 1-based, 1..28. Season index 0..3.
  const idx = Math.floor((day - 1) / DAYS_PER_SEASON) % 4;
  return SEASONS[idx];
}

export function dayInSeason(day) {
  return ((day - 1) % DAYS_PER_SEASON) + 1;
}

export const WEATHER = {
  sunny: { name: 'Sunny', icon: 'sun', desc: 'Clear skies. Plants drink normally.' },
  rain: { name: 'Rain', icon: 'rain', desc: 'Rain waters every bed +50 moisture.' },
  cloudy: { name: 'Cloudy', icon: 'cloud', desc: 'Grey skies. Soil dries slowly.' },
  heat: { name: 'Heatwave', icon: 'heat', desc: 'Scorching! Soil dries twice as fast.' },
  snow: { name: 'Snow', icon: 'snow', desc: 'Snow blankets the beds. Growth slows.' },
  frost: { name: 'Frost', icon: 'frost', desc: 'Frost nips tender crops — water them to save them.' },
};

export function rollWeather(season, rng) {
  const table = season.weather;
  let r = rng();
  for (const [id, p] of table) {
    if (r < p) return id;
    r -= p;
  }
  return 'sunny';
}

// How much a plot's moisture drops overnight in this weather.
export function overnightDry(season, weather) {
  let d = season.dryRate;
  if (weather === 'heat') d *= 2;
  if (weather === 'cloudy' || weather === 'snow') d *= 0.6;
  if (weather === 'rain') d = 0;
  return d;
}
