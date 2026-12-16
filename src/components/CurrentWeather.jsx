import WeatherDetail from './WeatherDetail.jsx';
import WeatherEmoji from './WeatherEmoji.jsx';
import { formatTime, formatLongDate, getUnitLabels, getWindDirection } from '../utils/formatters.js';

const CurrentWeather = ({ weather, units }) => {
  const labels = getUnitLabels(units);
  const timezone = weather.timezone;

  // Visibility comes in meters, we show it in kilometers
  const visibilityKm = (weather.visibility / 1000).toFixed(1);

  // The wind angle tells where the wind comes FROM.
  // The arrow shows where it goes TO, so we turn it 180° more.
  const windDegrees = weather.wind.deg || 0;
  const windArrow = (
    <span className="wind-arrow" style={{ transform: `rotate(${windDegrees + 180}deg)` }}>
      ⬆
    </span>
  );

  return (
    <section className="current-weather card">
      <div className="current-main">
        <div>
          <h2 className="city-name">
            {weather.name}, {weather.sys.country}
          </h2>
          <p className="date">
            {formatLongDate(weather.dt, timezone)} · 🕒 {formatTime(weather.dt, timezone)} local time
          </p>
          <p className="description">{weather.weather[0].description}</p>
          <p className="min-max">
            H: {Math.round(weather.main.temp_max)}° &nbsp; L: {Math.round(weather.main.temp_min)}°
          </p>
        </div>

        <div className="temperature-box">
          <WeatherEmoji icon={weather.weather[0].icon} description={weather.weather[0].description} size="emoji-large" />
          <p className="temperature">
            {Math.round(weather.main.temp)}
            <span>{labels.temp}</span>
          </p>
        </div>
      </div>

      <div className="details-grid">
        <WeatherDetail icon="🌡️" label="Feels like" value={`${Math.round(weather.main.feels_like)}${labels.temp}`} />
        <WeatherDetail icon="💧" label="Humidity" value={`${weather.main.humidity}%`} />
        <WeatherDetail
          icon={windArrow}
          label="Wind"
          value={`${weather.wind.speed} ${labels.speed} ${getWindDirection(windDegrees)}`}
        />
        <WeatherDetail icon="⏲️" label="Pressure" value={`${weather.main.pressure} hPa`} />
        <WeatherDetail icon="👁️" label="Visibility" value={`${visibilityKm} km`} />
        <WeatherDetail icon="☁️" label="Clouds" value={`${weather.clouds.all}%`} />
      </div>
    </section>
  );
};

export default CurrentWeather;
