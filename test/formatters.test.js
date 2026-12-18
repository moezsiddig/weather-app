// Unit tests for the helper functions, using Node's built-in test runner.
// Run them with: npm test
import { test } from 'node:test';
import assert from 'node:assert';
import {
  formatTime,
  getUnitLabels,
  getSkyType,
  getWeatherIcon,
  getMoonPhase,
  getWindDirection,
  getSunProgress,
  getNightProgress,
  getWeatherTip,
  getTempClass,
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

test('getWeatherIcon uses the icon code and the time of day', () => {
  assert.strictEqual(getWeatherIcon('01d'), 'sun');
  assert.strictEqual(getWeatherIcon('02d'), 'sun-cloud');
  assert.strictEqual(getWeatherIcon('02n'), 'cloud');
  assert.strictEqual(getWeatherIcon('13d'), 'snow');
  assert.strictEqual(getWeatherIcon('99d'), 'cloud'); // unknown code
});

test('getMoonPhase finds the phase of the moon', () => {
  // 27 December 2023 was a full moon, 11 January 2024 a new moon
  assert.strictEqual(getMoonPhase(Date.parse('2023-12-27T00:00Z') / 1000), 4);
  assert.strictEqual(getMoonPhase(Date.parse('2024-01-11T12:00Z') / 1000), 0);
  // A clear night shows the moon of that night
  assert.strictEqual(getWeatherIcon('01n', Date.parse('2023-12-27T00:00Z') / 1000), 'moon-4');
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

test('getNightProgress is between 0 and 1 at night, null in the day', () => {
  const sunrise = 6 * 3600; // 6:00
  const sunset = 18 * 3600; // 18:00, so the night is 12 hours
  assert.strictEqual(getNightProgress(21 * 3600, sunrise, sunset), 0.25); // 21:00, 3 hours after sunset
  assert.strictEqual(getNightProgress(24 * 3600, sunrise, sunset), 0.5); // midnight
  assert.strictEqual(getNightProgress(3 * 3600, sunrise, sunset), 0.75); // 3:00 in the morning
  assert.strictEqual(getNightProgress(12 * 3600, sunrise, sunset), null); // midday
});

test('getWeatherTip gives advice from the weather and the temperature', () => {
  assert.strictEqual(getWeatherTip('Rain', 15, 'metric').image, 'umbrella');
  assert.strictEqual(getWeatherTip('Clear', -5, 'metric').image, 'hat-mittens');
  assert.strictEqual(getWeatherTip('Clear', 25, 'metric').image, 'sunglasses');
  // 95°F is 35°C, so it is very hot
  assert.strictEqual(getWeatherTip('Clear', 95, 'imperial').image, 'water');
});

test('getTempClass is blue when it is freezing and orange when it is hot', () => {
  assert.strictEqual(getTempClass(-2, 'metric'), 'temp-cold');
  assert.strictEqual(getTempClass(0.4, 'metric'), 'temp-cold'); // the page shows 0°
  assert.strictEqual(getTempClass(10, 'metric'), '');
  assert.strictEqual(getTempClass(25, 'metric'), 'temp-hot');
  // The same weather has the same color in Fahrenheit: 28°F is -2°C, 50°F is 10°C
  assert.strictEqual(getTempClass(28, 'imperial'), 'temp-cold');
  assert.strictEqual(getTempClass(50, 'imperial'), '');
});

test('groupForecastByDay always uses the day icon for a day card', () => {
  const list = [makeItem('2026-12-06T21:00:00', 1, 2, '01n')];
  const days = groupForecastByDay(list, 0);
  assert.strictEqual(days[0].icon, '01d');
});
