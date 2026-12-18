import WeatherIcon from './WeatherIcon.jsx';
import { getUnitLabels } from '../utils/formatters.js';

const ForecastCard = ({ day, units, index, weekMin, weekMax }) => {
  const labels = getUnitLabels(units);

  // Start and width of the temperature bar (in %)
  const range = weekMax - weekMin || 1;
  const barStart = ((day.min - weekMin) / range) * 100;
  const barWidth = ((day.max - day.min) / range) * 100;

  return (
    <div className="forecast-card card" style={{ animationDelay: `${index * 0.1}s` }}>
      <p className="forecast-day">{day.dayName}</p>
      <WeatherIcon icon={day.icon} description={day.description} size="icon-medium" />
      <p className="forecast-description">{day.description}</p>

      <div className="temp-bar">
        <div className="temp-bar-fill" style={{ left: `${barStart}%`, width: `${barWidth}%` }}></div>
      </div>

      <p className="forecast-temps">
        <span className="min">{Math.round(day.min)}{labels.temp}</span>
        <span className="max">{Math.round(day.max)}{labels.temp}</span>
      </p>
    </div>
  );
};

export default ForecastCard;
