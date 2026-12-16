import { formatTime, getSunProgress } from '../utils/formatters.js';

// A half circle from sunrise (left) to sunset (right),
// with the sun at its place right now.
const SunPath = ({ weather }) => {
  const timezone = weather.timezone;
  const sunrise = weather.sys.sunrise;
  const sunset = weather.sys.sunset;
  const progress = getSunProgress(weather.dt, sunrise, sunset);

  // 0 → the sun is on the left (0°), 1 → on the right (180°)
  const angle = progress === null ? 0 : progress * 180;

  // Length of the day, example: 10h 15m
  const dayMinutes = Math.round((sunset - sunrise) / 60);
  const hours = Math.floor(dayMinutes / 60);
  const minutes = dayMinutes % 60;

  return (
    <section className="sun-path card">
      <h3 className="card-title">☀️ Sunrise &amp; Sunset</h3>

      <div className="sun-arc-box">
        <div className="sun-arc"></div>

        {progress !== null && (
          // The arm turns around the bottom center. The sun is at the end of the arm.
          <div className="sun-arm" style={{ transform: `rotate(${angle}deg)` }}>
            {/* We turn the sun back, so the emoji stays straight */}
            <span className="sun-dot" style={{ transform: `rotate(${-angle}deg)` }}>
              ☀️
            </span>
          </div>
        )}

        {progress === null && <span className="moon-dot">🌙</span>}
      </div>

      <div className="sun-times">
        <p>
          <span>Sunrise</span>
          {formatTime(sunrise, timezone)}
        </p>
        <p className="day-length">
          {progress === null ? 'The sun has set' : `${Math.round(progress * 100)}% of the day`}
          <br />
          Day length: {hours}h {minutes}m
        </p>
        <p>
          <span>Sunset</span>
          {formatTime(sunset, timezone)}
        </p>
      </div>
    </section>
  );
};

export default SunPath;
