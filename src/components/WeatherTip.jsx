import { getWeatherTip } from '../utils/formatters.js';

const WeatherTip = ({ weather, units }) => {
  const tip = getWeatherTip(weather.weather[0].main, weather.main.temp, units);

  return (
    <section className="weather-tip card">
      <h3 className="card-title">💡 Tip of the day</h3>
      <img className="tip-photo" src={`/tips/${tip.image}.png`} alt="" />
      <p className="tip-text">{tip.text}</p>
    </section>
  );
};

export default WeatherTip;
