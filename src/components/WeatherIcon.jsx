import { getWeatherIcon } from '../utils/formatters.js';

// Each icon moves a little, in its own way (the animations are in App.css)
const getMotion = (name) => {
  if (name === 'sun') {
    return 'motion-spin'; // the sun turns slowly
  }
  if (name.startsWith('moon')) {
    return 'motion-glow'; // the moon shines softly
  }
  if (name === 'storm') {
    return 'motion-flash'; // the lightning flashes
  }
  return 'motion-drift'; // the clouds move left and right
};

// The weather icon, as a picture from public/icons. Used in 2 places:
// the next 24 hours and the 5-day forecast. "size" is a CSS class.
// "time" is needed for the moon: at night it shows the moon phase of that time.
const WeatherIcon = ({ icon, time, description, size }) => {
  const name = getWeatherIcon(icon, time);

  return (
    <img className={`weather-icon ${size} ${getMotion(name)}`} src={`/icons/${name}.png`} alt={description} />
  );
};

export default WeatherIcon;
