// Shown before the first search
const popularCities = ['Toronto', 'Vancouver', 'London', 'Dubai', 'Tokyo'];

const features = [
  { icon: '🌡️', text: 'Now, in °C or °F' },
  { icon: '🕒', text: 'Next 24 hours' },
  { icon: '📅', text: '5-day forecast' },
];

const Welcome = ({ onSelect }) => {
  return (
    <section className="welcome">
      <p className="welcome-icon">⛅</p>
      <h2>Check the weather anywhere</h2>
      <p className="welcome-text">Type a city name, use your location, or try one of these cities:</p>
      <div className="welcome-cities">
        {popularCities.map((city) => (
          <button key={city} type="button" className="chip city-chip" onClick={() => onSelect(city)}>
            {city}
          </button>
        ))}
      </div>

      {/* What the user will see after the search */}
      <div className="welcome-features">
        {features.map((feature) => (
          <div key={feature.text}>
            <span>{feature.icon}</span>
            {feature.text}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Welcome;
