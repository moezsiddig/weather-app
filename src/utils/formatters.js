// Get the local time of the city (time + timezone, in seconds)
const toCityDate = (unixSeconds, timezone) => {
  return new Date((unixSeconds + timezone) * 1000);
};

// Example: 7:46 AM
export const formatTime = (unixSeconds, timezone) => {
  return toCityDate(unixSeconds, timezone).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  });
};

// Example: Saturday, December 6
export const formatLongDate = (unixSeconds, timezone) => {
  return toCityDate(unixSeconds, timezone).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
};

export const getUnitLabels = (units) => {
  if (units === 'imperial') {
    return { temp: '°F', speed: 'mph' };
  }
  return { temp: '°C', speed: 'm/s' };
};

// Moon phase from 0 (new moon) to 7, 4 is the full moon.
// Count the days since a known new moon (January 6, 2000).
export const getMoonPhase = (unixSeconds) => {
  const knownNewMoon = 947182440;
  const moonCycle = 29.53;
  const days = (unixSeconds - knownNewMoon) / 86400;
  const moonAge = days % moonCycle;
  return Math.round((moonAge / moonCycle) * 8) % 8;
};

// Choose the icon from the API code, for example 01d or 10n
// (d = day, n = night)
export const getWeatherIcon = (iconCode, unixSeconds) => {
  const code = iconCode.slice(0, 2);
  const isNight = iconCode.endsWith('n');

  if (code === '01' && isNight) {
    return `moon-${getMoonPhase(unixSeconds)}`;
  }

  const icons = {
    '01': 'sun',
    '02': isNight ? 'cloud' : 'sun-cloud',
    '03': isNight ? 'cloud' : 'sun-cloud',
    '04': 'cloud',
    '09': 'rain',
    '10': isNight ? 'rain' : 'sun-rain',
    '11': 'storm',
    '13': 'snow',
    '50': 'mist',
  };

  return icons[code] || 'cloud';
};

// Change degrees to a direction, each one is 45 degrees
export const getWindDirection = (degrees) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

// Position of the sun: 0 is sunrise, 1 is sunset, null at night
export const getSunProgress = (now, sunrise, sunset) => {
  if (now < sunrise || now > sunset) {
    return null;
  }
  return (now - sunrise) / (sunset - sunrise);
};

// Position of the moon: 0 is sunset, 1 is the next sunrise.
// 86400 is the number of seconds in one day.
export const getNightProgress = (now, sunrise, sunset) => {
  if (now > sunset) {
    return (now - sunset) / (sunrise + 86400 - sunset);
  }
  if (now < sunrise) {
    return (now - (sunset - 86400)) / (sunrise - (sunset - 86400));
  }
  return null;
};

export const getTempClass = (temp, units) => {
  const tempC = Math.round(units === 'imperial' ? ((temp - 32) * 5) / 9 : temp);

  if (tempC <= 0) {
    return 'temp-cold';
  }
  if (tempC >= 25) {
    return 'temp-hot';
  }
  return '';
};

export const getWeatherTip = (main, temp, units) => {
  const tempC = units === 'imperial' ? ((temp - 32) * 5) / 9 : temp;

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

// Next 24 hours (8 items, one every 3 hours)
export const getHourlyForecast = (list, timezone) => {
  return list.slice(0, 8).map((item) => ({
    time: formatHour(item.dt, timezone),
    dt: item.dt,
    temp: item.main.temp,
    icon: item.weather[0].icon,
    description: item.weather[0].description,
    rainChance: Math.round((item.pop || 0) * 100),
  }));
};

// Example: 3 PM
export const formatHour = (unixSeconds, timezone) => {
  return toCityDate(unixSeconds, timezone).toLocaleTimeString('en-US', {
    hour: 'numeric',
    timeZone: 'UTC',
  });
};

export const getSkyType = (weather) => {
  if (!weather) {
    return { time: 'day', condition: 'clear' };
  }

  const main = weather.weather[0].main;
  const time = weather.weather[0].icon.endsWith('n') ? 'night' : 'day';

  let condition = 'mist';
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

// Group the 40 items of the forecast by day
export const groupForecastByDay = (list, timezone) => {
  const days = {};

  list.forEach((item) => {
    const cityDate = toCityDate(item.dt, timezone);
    const dateKey = cityDate.toISOString().slice(0, 10);
    const hour = cityDate.getUTCHours();

    if (!days[dateKey]) {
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

      // Keep the weather closest to 12:00
      if (Math.abs(hour - 12) < Math.abs(day.hour - 12)) {
        day.icon = item.weather[0].icon;
        day.description = item.weather[0].description;
        day.hour = hour;
      }
    }
  });

  const allDays = Object.values(days);

  // Skip today, it is already on the page
  const nextDays = allDays.length > 5 ? allDays.slice(1) : allDays;

  // Always use the day icon
  nextDays.forEach((day) => {
    day.icon = day.icon.replace('n', 'd');
  });

  return nextDays.slice(0, 5);
};
