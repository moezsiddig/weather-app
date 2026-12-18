import './SkyBackground.css';
import { getSkyType } from '../utils/formatters.js';
import { getCityPhoto } from '../utils/cityPhotos.js';

// How many small elements we draw for each effect
const RAIN_COUNT = 60;
const SNOW_COUNT = 45;
const FOG_COUNT = 3;

// Make a list of numbers [0, 1, 2, ...] so we can use .map() to draw many elements
const makeList = (count) => {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push(i);
  }
  return list;
};

// We don't use Math.random(), because React may draw the component many times
// and the drops would jump to new places each time.
// Instead, a small calculation with the index (i) spreads them across the screen:
// (i * 37) % 100 gives 0, 37, 74, 11, 48, 85, 22... (always between 0 and 99)
const spread = (i, step) => (i * step) % 100;

const SkyBackground = ({ weather }) => {
  const sky = getSkyType(weather);
  const condition = sky.condition;

  // A famous place of the city, if we have a photo of it.
  // It replaces only the photo from the CSS file: the dark shade stays the same.
  const cityPhoto = getCityPhoto(weather, sky.time);
  const photoStyle = cityPhoto
    ? {
        backgroundImage: `linear-gradient(var(--sky-shade), var(--sky-shade)), url(${cityPhoto.url})`,
        backgroundPosition: `center, ${cityPhoto.position} center`,
      }
    : {};

  // The photo already has the sun, the moon, the stars and the clouds,
  // so we only draw the things that move: rain, snow, lightning and fog
  const showRain = condition === 'rain' || condition === 'storm';

  return (
    // A new key when the weather type or the photo changes makes the sky fade in again
    <div
      key={`${sky.time}-${condition}-${cityPhoto ? cityPhoto.url : ''}`}
      // "sky-welcome" only before the first search (no weather yet)
      className={`sky sky-${sky.time} sky-${condition} ${weather ? '' : 'sky-welcome'}`}
      style={photoStyle}
      aria-hidden="true"
    >
      {/* The first screen: a short video of the sea that plays again and again.
          "muted" is needed, because browsers do not start a video with sound.
          "poster" is the photo we see while the video is loading. */}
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
