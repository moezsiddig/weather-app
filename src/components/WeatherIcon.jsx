import { getWeatherIcon } from '../utils/formatters.js';

const getMotion = (name) => {
  if (name === 'sun') {
    return 'motion-spin';
  }
  if (name.startsWith('moon')) {
    return 'motion-glow';
  }
  if (name === 'storm') {
    return 'motion-flash';
  }
  return 'motion-drift';
};

const WeatherIcon = ({ icon, time, description, size }) => {
  const name = getWeatherIcon(icon, time);

  return (
    <img className={`weather-icon ${size} ${getMotion(name)}`} src={`/icons/${name}.png`} alt={description} />
  );
};

export default WeatherIcon;
