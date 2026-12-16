// Unit tests for the helper functions, using Node's built-in test runner.
// Run them with: npm test
import { test } from 'node:test';
import assert from 'node:assert';
import {
  formatTime,
  getUnitLabels,
  getSkyType,
  getWeatherEmoji,
  getWindDirection,
  getSunProgress,
  getWeatherTip,
  groupForecastByDay,
} from '../src/utils/formatters.js';

// Make one fake forecast item (the same shape as the real API)
const makeItem = (dateText, tempMin, tempMax, icon) => {
  return {
    dt: Date.parse(dateText + 'Z') / 1000,
    main: { temp_min: tempMin, temp_max: tempMax },
    weather: [{ icon: icon, description: 'test ' + icon }],
  };
};

test('formatTime shows the local time of the city', () => {
  // 12:00 UTC in a city that is 2 hours ahead (7200 seconds) is 2:00 PM
  const noonUtc = Date.parse('2026-12-06T12:00:00Z') / 1000;
  assert.strictEqual(formatTime(noonUtc, 7200), '2:00 PM');
});

test('getUnitLabels returns the right labels', () => {
  assert.deepStrictEqual(getUnitLabels('metric'), { temp: '°C', speed: 'm/s' });
  assert.deepStrictEqual(getUnitLabels('imperial'), { temp: '°F', speed: 'mph' });
});

test('getSkyType uses the weather and the time of day', () => {
  assert.deepStrictEqual(getSkyType(null), { time: 'day', condition: 'clear' });
  assert.deepStrictEqual(
    getSkyType({ weather: [{ main: 'Clear', icon: '01d' }] }),
    { time: 'day', condition: 'clear' }
  );
  assert.deepStrictEqual(
    getSkyType({ weather: [{ main: 'Drizzle', icon: '09n' }] }),
    { time: 'night', condition: 'rain' }
  );
  assert.deepStrictEqual(
    getSkyType({ weather: [{ main: 'Thunderstorm', icon: '11d' }] }),
    { time: 'day', condition: 'storm' }
  );
  assert.deepStrictEqual(
    getSkyType({ weather: [{ main: 'Haze', icon: '50d' }] }),
    { time: 'day', condition: 'mist' }
  );
});

test('groupForecastByDay finds the min and max of each day', () => {
  const list = [
    makeItem('2026-12-06T09:00:00', 2, 4, '01d'),
    makeItem('2026-12-06T12:00:00', 5, 8, '02d'),
    makeItem('2026-12-06T15:00:00', 1, 6, '03d'),
    makeItem('2026-12-07T12:00:00', -3, 0, '13d'),
  ];

  const days = groupForecastByDay(list, 0);

  assert.strictEqual(days.length, 2);
  assert.strictEqual(days[0].date, '2026-12-06');
  assert.strictEqual(days[0].min, 1);
  assert.strictEqual(days[0].max, 8);
  assert.strictEqual(days[0].icon, '02d'); // the 12:00 icon
  assert.strictEqual(days[1].dayName, 'Mon');
});

test('groupForecastByDay returns 5 days and skips today when there are 6', () => {
  const list = [];
  for (let day = 6; day <= 11; day++) {
    list.push(makeItem(`2026-12-${String(day).padStart(2, '0')}T12:00:00`, day, day + 5, '01d'));
  }

  const days = groupForecastByDay(list, 0);

  assert.strictEqual(days.length, 5);
  assert.strictEqual(days[0].date, '2026-12-07');
  assert.strictEqual(days[4].date, '2026-12-11');
});

test('getWeatherEmoji uses the icon code and the time of day', () => {
  assert.strictEqual(getWeatherEmoji('01d'), '☀️');
  assert.strictEqual(getWeatherEmoji('01n'), '🌙');
  assert.strictEqual(getWeatherEmoji('13d'), '❄️');
  assert.strictEqual(getWeatherEmoji('99d'), '🌡️'); // unknown code
});

test('getWindDirection turns degrees into N, E, S, W...', () => {
  assert.strictEqual(getWindDirection(0), 'N');
  assert.strictEqual(getWindDirection(90), 'E');
  assert.strictEqual(getWindDirection(225), 'SW');
  assert.strictEqual(getWindDirection(350), 'N'); // close to 360 is North again
});

test('getSunProgress is between 0 and 1 in the day, null at night', () => {
  assert.strictEqual(getSunProgress(150, 100, 200), 0.5);
  assert.strictEqual(getSunProgress(100, 100, 200), 0);
  assert.strictEqual(getSunProgress(50, 100, 200), null);
  assert.strictEqual(getSunProgress(250, 100, 200), null);
});

test('getWeatherTip gives advice from the weather and the temperature', () => {
  assert.strictEqual(getWeatherTip('Rain', 15, 'metric').emoji, '☂️');
  assert.strictEqual(getWeatherTip('Clear', -5, 'metric').emoji, '🧣');
  assert.strictEqual(getWeatherTip('Clear', 25, 'metric').emoji, '😎');
  // 95°F is 35°C, so it is very hot
  assert.strictEqual(getWeatherTip('Clear', 95, 'imperial').emoji, '🥵');
});

test('groupForecastByDay always uses the day icon for a day card', () => {
  const list = [makeItem('2026-12-06T21:00:00', 1, 2, '01n')];
  const days = groupForecastByDay(list, 0);
  assert.strictEqual(days[0].icon, '01d');
});
