import { test } from 'node:test';
import assert from 'node:assert';
import { getCitySuggestions } from '../src/utils/cityNames.js';

test('getCitySuggestions shows the cities that start with the letters', () => {
  assert.deepStrictEqual(getCitySuggestions('am'), ['Amman', 'Amsterdam']);
  assert.deepStrictEqual(getCitySuggestions(' TOR'), ['Toronto']); // spaces and capital letters
  assert.strictEqual(getCitySuggestions('a').length, 5); // 5 at most
});

test('getCitySuggestions returns nothing for empty text or no match', () => {
  assert.deepStrictEqual(getCitySuggestions(''), []);
  assert.deepStrictEqual(getCitySuggestions('xyz'), []);
});
