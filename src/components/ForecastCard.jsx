import WeatherEmoji from './WeatherEmoji.jsx';
import { getUnitLabels } from '../utils/formatters.js';

const ForecastCard = ({ day, units, index, weekMin, weekMax }) => {
  const labels = getUnitLabels(units);

  // Where does the bar of this day start and end? (in % of the 5-day range)
  // Example: the week goes from 0° to 20°, this day from 5° to 15°
  // → the bar starts at 25% and its width is 50%
  const range = weekMax - weekMin || 1; // "|| 1" so we never divide by 0
  const barStart = ((day.min - weekMin) / range) * 100;
  const barWidth = ((day.max - day.min) / range) * 100;

  return (
    // Each card starts its animation a little later than the one before it
    <div className="forecast-card card" style={{ animationDelay: `${index * 0.1}s` }}>
      <p className="forecast-day">{day.dayName}</p>
      <WeatherEmoji icon={day.icon} description={day.description} size="emoji-medium" />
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
