import { useState, useEffect } from 'react';
import { formatTime, getSunProgress, getNightProgress, getMoonPhase } from '../utils/formatters.js';

// The time right now, in unix seconds (like the times of the API)
const getNowInSeconds = () => Math.floor(Date.now() / 1000);

// Turn seconds into "6h 20m"
const formatDuration = (seconds) => {
  const totalMinutes = Math.round(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
};

// The sun moves on a half circle over the Earth, from sunrise (left) to sunset (right).
// At night the moon does the same, from sunset (left) to the next sunrise (right).
const SunPath = ({ weather }) => {
  const timezone = weather.timezone;

  // The real time now. Every minute we read the time again,
  // so the sun (or the moon) keeps moving while the page is open.
  const [now, setNow] = useState(getNowInSeconds);

  useEffect(() => {
    const timer = setInterval(() => setNow(getNowInSeconds()), 60000);
    return () => clearInterval(timer); // stop the timer when the card is removed
  }, []);

  const sunrise = weather.sys.sunrise;
  const sunset = weather.sys.sunset;

  const sunProgress = getSunProgress(now, sunrise, sunset);
  const isDay = sunProgress !== null;
  // Math.min: if the page stays open very long, the moon stops at the right end
  const progress = Math.min(isDay ? sunProgress : getNightProgress(now, sunrise, sunset), 1);

  // 0 → on the left (0°), 1 → on the right (180°)
  const angle = progress * 180;

  // The color of the horizon: orange near sunrise and sunset, yellow in the day, blue at night
  let horizon = 'horizon-night';
  if (isDay && (progress < 0.15 || progress > 0.85)) {
    horizon = 'horizon-golden';
  } else if (isDay) {
    horizon = 'horizon-day';
  }

  // At night: how long until the sun comes back?
  const nextSunrise = now < sunrise ? sunrise : sunrise + 86400;

  return (
    <section className="sun-path card">
      <h3 className="card-title">Sunrise &amp; Sunset</h3>

      <div className={`sun-arc-box ${horizon}`}>
        {/* The Earth in the middle: the sun and the moon turn around it.
            It is a map of the world that moves inside a circle (see .earth in App.css) */}
        <div className="earth" role="img" aria-label="The Earth"></div>

        {/* The arm turns around the bottom center. The sun (or the moon) is at the end of the arm.
            The key starts the rising animation again when the city changes. */}
        <div key={weather.id} className="sun-arm" style={{ transform: `rotate(${angle}deg)` }}>
          {/* We turn the picture back, so it stays straight */}
          <img
            className={isDay ? 'sun-dot' : 'sun-dot moon-on-path'}
            src={isDay ? '/icons/sun.png' : `/icons/moon-${getMoonPhase(now)}.png`}
            alt={isDay ? 'The sun now' : 'The moon tonight'}
            style={{ transform: `rotate(${-angle}deg)` }}
          />
        </div>
      </div>

      <div className="sun-times">
        <p>
          <span>Sunrise</span>
          {formatTime(sunrise, timezone)}
        </p>
        <p>
          <span>Sunset</span>
          {formatTime(sunset, timezone)}
        </p>
      </div>

      <p className="day-length">
        {isDay ? `${Math.round(progress * 100)}% of the day` : `${Math.round(progress * 100)}% of the night`}
        <br />
        {isDay ? `Day length: ${formatDuration(sunset - sunrise)}` : `Sunrise in ${formatDuration(nextSunrise - now)}`}
      </p>
    </section>
  );
};

export default SunPath;
