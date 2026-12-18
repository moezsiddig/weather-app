// Unit tests for the city photos. Run them with: npm test
import { test } from 'node:test';
import assert from 'node:assert';
import { getCityPhoto } from '../src/utils/cityPhotos.js';

test('getCityPhoto finds the city from its coordinates, day and night', () => {
  const cairo = { coord: { lat: 30.06, lon: 31.25 } };
  assert.strictEqual(getCityPhoto(cairo, 'day').url, '/cities/cairo-day.jpg');
  assert.strictEqual(getCityPhoto(cairo, 'night').url, '/cities/cairo-night.jpg');

  // "My location" in Ottawa returns the name "ByWard Market"
  const byWardMarket = { name: 'ByWard Market', coord: { lat: 45.43, lon: -75.69 } };
  assert.strictEqual(getCityPhoto(byWardMarket, 'day').url, '/cities/ottawa-day.jpg');
});

test('getCityPhoto returns null when there is no photo', () => {
  const parisTexas = { name: 'Paris', coord: { lat: 33.66, lon: -95.56 } };
  assert.strictEqual(getCityPhoto(parisTexas, 'day'), null);
  assert.strictEqual(getCityPhoto(null, 'day'), null);
});
