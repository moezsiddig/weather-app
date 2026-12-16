import { getWeatherTip } from '../utils/formatters.js';

// A small advice for the day (umbrella, jacket, water...)
const WeatherTip = ({ weather, units }) => {
  const tip = getWeatherTip(weather.weather[0].main, weather.main.temp, units);

  return (
    <section className="weather-tip card">
      <h3 className="card-title">💡 Tip of the day</h3>
      <p className="tip-emoji">{tip.emoji}</p>
      <p className="tip-text">{tip.text}</p>
    </section>
  );
};

export default WeatherTip;
