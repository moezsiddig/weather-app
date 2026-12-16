import './SkyBackground.css';
import { getSkyType } from '../utils/formatters.js';

// How many small elements we draw for each effect
const STAR_COUNT = 40;
const RAIN_COUNT = 60;
const SNOW_COUNT = 45;
const FOG_COUNT = 3;

// Make a list of numbers [0, 1, 2, ...] so we can use .map() to draw many elements
const makeList = (count) => {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push(i);
  }
  return list;
};

// We don't use Math.random(), because React may draw the component many times
// and the drops would jump to new places each time.
// Instead, a small calculation with the index (i) spreads them across the screen:
// (i * 37) % 100 gives 0, 37, 74, 11, 48, 85, 22... (always between 0 and 99)
const spread = (i, step) => (i * step) % 100;

const SkyBackground = ({ weather }) => {
  const sky = getSkyType(weather);
  const isDay = sky.time === 'day';
  const condition = sky.condition;

  const showSun = isDay && (condition === 'clear' || condition === 'clouds');
  const showMoon = !isDay && (condition === 'clear' || condition === 'clouds');
  const showStars = !isDay && condition === 'clear';
  const showRain = condition === 'rain' || condition === 'storm';
  const darkClouds = condition === 'rain' || condition === 'storm';

  let cloudCount = 0;
  if (condition === 'clouds') {
    cloudCount = 4;
  } else if (condition === 'rain' || condition === 'snow' || condition === 'storm') {
    cloudCount = 5;
  }

  return (
    // A new key when the weather type changes makes the sky fade in again
    <div
      key={`${sky.time}-${condition}`}
      // "sky-welcome" only before the first search (no weather yet)
      className={`sky sky-${sky.time} sky-${condition} ${weather ? '' : 'sky-welcome'}`}
      aria-hidden="true"
    >
      {showStars &&
        makeList(STAR_COUNT).map((i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${spread(i, 37)}%`,
              top: `${spread(i, 53) * 0.6}%`, // only in the top 60% of the sky
              animationDelay: `${(i % 7) * 0.4}s`,
            }}
          ></span>
        ))}

      {showSun && <div className="sun"></div>}
      {showMoon && <div className="moon"></div>}

      {makeList(cloudCount).map((i) => (
        <div
          key={i}
          className={darkClouds ? 'cloud cloud-dark' : 'cloud'}
          style={{
            top: `${4 + i * 9}%`,
            width: `${160 + (i % 3) * 60}px`,
            animationDuration: `${45 + i * 10}s`,
            animationDelay: `-${i * 12}s`, // a negative delay starts the cloud in the middle of its trip
          }}
        ></div>
      ))}

      {showRain &&
        makeList(RAIN_COUNT).map((i) => (
          <span
            key={i}
            className="drop"
            style={{
              left: `${spread(i, 37)}%`,
              animationDuration: `${0.6 + (i % 5) * 0.1}s`,
              animationDelay: `${(i % 10) * 0.15}s`,
            }}
          ></span>
        ))}

      {condition === 'snow' &&
        makeList(SNOW_COUNT).map((i) => (
          <span
            key={i}
            className="flake"
            style={{
              left: `${spread(i, 41)}%`,
              width: `${5 + (i % 3) * 3}px`,
              height: `${5 + (i % 3) * 3}px`,
              animationDuration: `${7 + (i % 6)}s`,
              animationDelay: `${(i % 9) * 0.8}s`,
            }}
          ></span>
        ))}

      {condition === 'storm' && <div className="lightning"></div>}

      {condition === 'mist' &&
        makeList(FOG_COUNT).map((i) => (
          <div
            key={i}
            className="fog"
            style={{
              top: `${20 + i * 25}%`,
              animationDuration: `${20 + i * 8}s`,
            }}
          ></div>
        ))}
    </div>
  );
};

export default SkyBackground;
