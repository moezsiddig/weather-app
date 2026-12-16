import { getWeatherEmoji } from '../utils/formatters.js';

// The weather icon, as an emoji. Used in 3 places: the main card,
// the next 24 hours and the 5-day forecast. "size" is a CSS class.
const WeatherEmoji = ({ icon, description, size }) => {
  return (
    <span className={`weather-emoji ${size}`} role="img" aria-label={description}>
      {getWeatherEmoji(icon)}
    </span>
  );
};

export default WeatherEmoji;
