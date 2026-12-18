import WeatherIcon from './WeatherIcon.jsx';
import { getUnitLabels } from '../utils/formatters.js';

const HourlyForecast = ({ hours, units }) => {
  const labels = getUnitLabels(units);

  if (hours.length === 0) {
    return null;
  }

  const temps = hours.map((hour) => Math.round(hour.temp));
  const coldest = Math.min(...temps);
  const warmest = Math.max(...temps);

  const getTempClass = (temp) => {
    if (coldest === warmest) {
      return '';
    }
    if (temp === coldest) {
      return 'coldest';
    }
    if (temp === warmest) {
      return 'warmest';
    }
    return '';
  };

  return (
    <section className="hourly">
      <h3 className="section-title">Next 24 Hours</h3>
      <div className="hourly-list card">
        {hours.map((hour, index) => (
          <div key={hour.time + index} className="hour-item">
            <p className="hour-time">{index === 0 ? 'Now' : hour.time}</p>
            <WeatherIcon icon={hour.icon} time={hour.dt} description={hour.description} size="icon-small" />
            <p className={`hour-temp ${getTempClass(temps[index])}`}>
              {temps[index]}
              {labels.temp}
            </p>
            <p className="hour-rain">{hour.rainChance > 0 ? `💧 ${hour.rainChance}%` : ''}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HourlyForecast;
