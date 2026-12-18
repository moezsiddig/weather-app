// Small helper functions used by the components.
// They do not use React, so they are easy to test (see test/formatters.test.js).

// OpenWeather gives times in seconds (Unix time) and the city's distance
// from UTC in seconds (timezone). We add them together and read the date
// in UTC, so we always get the local time of the city, not of our computer.
const toCityDate = (unixSeconds, timezone) => {
  return new Date((unixSeconds + timezone) * 1000);
};

// Example: 1765000000 -> "7:46 AM"
export const formatTime = (unixSeconds, timezone) => {
  return toCityDate(unixSeconds, timezone).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  });
};

// Example: "Saturday, December 6"
export const formatLongDate = (unixSeconds, timezone) => {
  return toCityDate(unixSeconds, timezone).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
};

// The labels change with the selected units
export const getUnitLabels = (units) => {
  if (units === 'imperial') {
    return { temp: '°F', speed: 'mph' };
  }
  return { temp: '°C', speed: 'm/s' };
};

// Which part of its cycle is the moon in? Returns a number from 0 to 7:
// 0 = new moon, 2 = first quarter, 4 = full moon, 6 = last quarter.
// The moon takes 29.53 days to go from one new moon to the next,
// so we count the days since a new moon we know (6 January 2000, 18:14 UTC).
export const getMoonPhase = (unixSeconds) => {
  const knownNewMoon = 947182440; // that date in unix seconds
  const moonCycle = 29.53;
  const days = (unixSeconds - knownNewMoon) / 86400; // 86400 seconds in a day
  const moonAge = days % moonCycle; // days since the last new moon
  return Math.round((moonAge / moonCycle) * 8) % 8;
};

// Choose the icon (a picture in public/icons) from the OpenWeather icon code.
// The first two characters are the weather ("01" = clear, "10" = rain...),
// the last character is "d" (day) or "n" (night).
// On a clear night we show the real moon, in its phase at that time.
export const getWeatherIcon = (iconCode, unixSeconds) => {
  const code = iconCode.slice(0, 2);
  const isNight = iconCode.endsWith('n');

  if (code === '01' && isNight) {
    return `moon-${getMoonPhase(unixSeconds)}`;
  }

  const icons = {
    '01': 'sun', // clear sky
    '02': isNight ? 'cloud' : 'sun-cloud', // few clouds
    '03': isNight ? 'cloud' : 'sun-cloud', // scattered clouds
    '04': 'cloud', // broken / overcast clouds
    '09': 'rain', // shower rain
    '10': isNight ? 'rain' : 'sun-rain', // rain
    '11': 'storm', // thunderstorm
    '13': 'snow', // snow
    '50': 'mist', // mist, fog, haze
  };

  return icons[code] || 'cloud'; // a default icon if the code is unknown
};

// Turn the wind angle (0 to 360 degrees) into a direction: N, NE, E, SE...
// 0° = North, 90° = East, 180° = South, 270° = West.
// Each direction covers 45°, so we divide by 45 and round.
export const getWindDirection = (degrees) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

// Where is the sun now? 0 = sunrise, 1 = sunset.
// Before sunrise or after sunset it is night, so we return null.
export const getSunProgress = (now, sunrise, sunset) => {
  if (now < sunrise || now > sunset) {
    return null;
  }
  return (now - sunrise) / (sunset - sunrise);
};

// Where is the moon now in the night? 0 = sunset, 1 = the next sunrise.
// In the day it returns null.
// The API gives the sunrise and sunset of today only, so we add or remove
// one day (86400 seconds) to find the other end of the night.
export const getNightProgress = (now, sunrise, sunset) => {
  if (now > sunset) {
    // evening: the night ends at the sunrise of tomorrow
    return (now - sunset) / (sunrise + 86400 - sunset);
  }
  if (now < sunrise) {
    // early morning: the night started at the sunset of yesterday
    return (now - (sunset - 86400)) / (sunrise - (sunset - 86400));
  }
  return null;
};

// The CSS class of the big temperature: blue when it is freezing, orange when it is hot.
// We compare in Celsius and round first, so the color always matches the number on the page.
export const getTempClass = (temp, units) => {
  const tempC = Math.round(units === 'imperial' ? ((temp - 32) * 5) / 9 : temp);

  if (tempC <= 0) {
    return 'temp-cold';
  }
  if (tempC >= 25) {
    return 'temp-hot';
  }
  return ''; // white
};

// A small advice for the user, from the weather and the temperature.
// We always compare in Celsius, so we convert if the user chose Fahrenheit.
export const getWeatherTip = (main, temp, units) => {
  const tempC = units === 'imperial' ? ((temp - 32) * 5) / 9 : temp;

  // "image" is the name of a real photo in public/tips (cut out, with no background)
  if (main === 'Thunderstorm') {
    return { image: 'storm', text: 'Thunderstorm outside. It is better to stay indoors.' };
  }
  if (main === 'Rain' || main === 'Drizzle') {
    return { image: 'umbrella', text: 'It is raining. Do not forget your umbrella!' };
  }
  if (main === 'Snow') {
    return { image: 'mittens', text: 'Snow today. Wear warm boots and gloves.' };
  }
  if (tempC <= 0) {
    return { image: 'hat-mittens', text: 'Freezing cold. Wear a heavy coat, a hat and gloves.' };
  }
  if (tempC < 10) {
    return { image: 'hat', text: 'Cold weather. Wear a warm jacket and a hat.' };
  }
  if (tempC < 20) {
    return { image: 'sweater', text: 'Cool weather. A light jacket or a sweater is enough.' };
  }
  if (tempC < 30) {
    return { image: 'sunglasses', text: 'Nice weather. Enjoy your day!' };
  }
  return { image: 'water', text: 'Very hot. Drink a lot of water and stay in the shade.' };
};

// The next 24 hours: the first 8 items of the forecast (8 x 3 hours = 24 hours)
export const getHourlyForecast = (list, timezone) => {
  return list.slice(0, 8).map((item) => ({
    time: formatHour(item.dt, timezone),
    dt: item.dt, // needed for the moon phase
    temp: item.main.temp,
    icon: item.weather[0].icon,
    description: item.weather[0].description,
    rainChance: Math.round((item.pop || 0) * 100), // pop = probability of rain (0 to 1)
  }));
};

// Example: "3 PM"
export const formatHour = (unixSeconds, timezone) => {
  return toCityDate(unixSeconds, timezone).toLocaleTimeString('en-US', {
    hour: 'numeric',
    timeZone: 'UTC',
  });
};

// Decide which weather photo and which effect (rain, snow...) we show behind the app.
// time:      "day" or "night" (the icon code ends with "d" in the day and "n" at night,
//            so it follows the local time of the city, not of our computer)
// condition: "clear", "clouds", "rain", "storm", "snow" or "mist"
export const getSkyType = (weather) => {
  if (!weather) {
    return { time: 'day', condition: 'clear' }; // before the first search
  }

  const main = weather.weather[0].main;
  const time = weather.weather[0].icon.endsWith('n') ? 'night' : 'day';

  let condition = 'mist'; // Mist, Fog, Haze, Smoke, Dust...
  if (main === 'Clear') {
    condition = 'clear';
  } else if (main === 'Clouds') {
    condition = 'clouds';
  } else if (main === 'Rain' || main === 'Drizzle') {
    condition = 'rain';
  } else if (main === 'Thunderstorm') {
    condition = 'storm';
  } else if (main === 'Snow') {
    condition = 'snow';
  }

  return { time: time, condition: condition };
};

// The forecast API returns 40 items: one every 3 hours for 5 days.
// This function groups them by day and keeps for each day:
// the lowest temperature, the highest temperature,
// and the icon of the time closest to 12:00 (midday).
export const groupForecastByDay = (list, timezone) => {
  const days = {};

  list.forEach((item) => {
    const cityDate = toCityDate(item.dt, timezone);
    const dateKey = cityDate.toISOString().slice(0, 10); // "2026-12-06"
    const hour = cityDate.getUTCHours();

    if (!days[dateKey]) {
      // First item of this day
      days[dateKey] = {
        date: dateKey,
        dayName: cityDate.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }),
        min: item.main.temp_min,
        max: item.main.temp_max,
        icon: item.weather[0].icon,
        description: item.weather[0].description,
        hour: hour,
      };
    } else {
      const day = days[dateKey];
      day.min = Math.min(day.min, item.main.temp_min);
      day.max = Math.max(day.max, item.main.temp_max);

      // Keep the weather that is closest to midday
      if (Math.abs(hour - 12) < Math.abs(day.hour - 12)) {
        day.icon = item.weather[0].icon;
        day.description = item.weather[0].description;
        day.hour = hour;
      }
    }
  });

  const allDays = Object.values(days);

  // Usually we get 6 days: today (only a few hours left) + 5 more days.
  // In that case we skip today, because the current weather already shows it.
  const nextDays = allDays.length > 5 ? allDays.slice(1) : allDays;

  // A day card shows the weather of the day, so we always use the day icon
  // (the last day sometimes only has night hours, for example "01n" becomes "01d")
  nextDays.forEach((day) => {
    day.icon = day.icon.replace('n', 'd');
  });

  return nextDays.slice(0, 5);
};
