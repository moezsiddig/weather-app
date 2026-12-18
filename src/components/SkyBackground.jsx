import './SkyBackground.css';
import { getSkyType } from '../utils/formatters.js';
import { getCityPhoto } from '../utils/cityPhotos.js';

const RAIN_COUNT = 60;
const SNOW_COUNT = 45;
const FOG_COUNT = 3;

// Make a list of numbers to use with map()
const makeList = (count) => {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push(i);
  }
  return list;
};

// Spread the drops across the screen.
// Math.random() would move them on every render.
const spread = (i, step) => (i * step) % 100;

const SkyBackground = ({ weather }) => {
  const sky = getSkyType(weather);
  const condition = sky.condition;

  // Use the photo of the city if there is one,
  // if not, the CSS file shows the weather photo
  const cityPhoto = getCityPhoto(weather, sky.time);
  const photoStyle = {};

  if (cityPhoto) {
    photoStyle.backgroundImage = `linear-gradient(var(--sky-shade), var(--sky-shade)), url(${cityPhoto.url})`;
    photoStyle.backgroundPosition = `center, ${cityPhoto.position} center`;
  }

  const showRain = condition === 'rain' || condition === 'storm';

  return (
    <div
      key={`${sky.time}-${condition}-${cityPhoto ? cityPhoto.url : ''}`}
      className={`sky sky-${sky.time} sky-${condition} ${weather ? '' : 'sky-welcome'}`}
      style={photoStyle}
      aria-hidden="true"
    >
      {!weather && (
        <video className="sea-video" src="/video/sea.mp4" poster="/video/sea.jpg" autoPlay muted loop playsInline></video>
      )}

      {showRain &&
        makeList(RAIN_COUNT).map((i) => (
          <span
            key={i}
            className="drop"
            style={{
              left: `${spread(i, 37)}%`,
              animationDuration: `${0.6 + (i % 5) * 0.1}s`,
              animationDelay: `${(i % 10) * 0.15}s`,
            }}
          ></span>
        ))}

      {condition === 'snow' &&
        makeList(SNOW_COUNT).map((i) => (
          <span
            key={i}
            className="flake"
            style={{
              left: `${spread(i, 41)}%`,
              width: `${5 + (i % 3) * 3}px`,
              height: `${5 + (i % 3) * 3}px`,
              animationDuration: `${7 + (i % 6)}s`,
              animationDelay: `${(i % 9) * 0.8}s`,
            }}
          ></span>
        ))}

      {condition === 'storm' && <div className="lightning"></div>}

      {condition === 'mist' &&
        makeList(FOG_COUNT).map((i) => (
          <div
            key={i}
            className="fog"
            style={{
              top: `${20 + i * 25}%`,
              animationDuration: `${20 + i * 8}s`,
            }}
          ></div>
        ))}
    </div>
  );
};

export default SkyBackground;
