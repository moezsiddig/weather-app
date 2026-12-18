import { useState, useEffect } from 'react';
import { formatTime, getSunProgress, getNightProgress, getMoonPhase } from '../utils/formatters.js';

const getNowInSeconds = () => Math.floor(Date.now() / 1000);

// Example: 6h 20m
const formatDuration = (seconds) => {
  const totalMinutes = Math.round(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
};

const SunPath = ({ weather }) => {
  const timezone = weather.timezone;

  const [now, setNow] = useState(getNowInSeconds);

  useEffect(() => {
    const timer = setInterval(() => setNow(getNowInSeconds()), 60000);
    return () => clearInterval(timer);
  }, []);

  const sunrise = weather.sys.sunrise;
  const sunset = weather.sys.sunset;

  const sunProgress = getSunProgress(now, sunrise, sunset);
  const isDay = sunProgress !== null;
  const progress = Math.min(isDay ? sunProgress : getNightProgress(now, sunrise, sunset), 1);

  // 0 degrees is sunrise (left), 180 degrees is sunset (right)
  const angle = progress * 180;

  let horizon = 'horizon-night';
  if (isDay && (progress < 0.15 || progress > 0.85)) {
    horizon = 'horizon-golden';
  } else if (isDay) {
    horizon = 'horizon-day';
  }

  const nextSunrise = now < sunrise ? sunrise : sunrise + 86400;

  return (
    <section className="sun-path card">
      <h3 className="card-title">Sunrise &amp; Sunset</h3>

      <div className={`sun-arc-box ${horizon}`}>
        <div className="earth" role="img" aria-label="The Earth"></div>

        <div key={weather.id} className="sun-arm" style={{ transform: `rotate(${angle}deg)` }}>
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
