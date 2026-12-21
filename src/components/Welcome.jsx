import { useState, useEffect } from 'react';

const features = [
  { icon: '🌡️', text: 'Now, in °C or °F' },
  { icon: '🕒', text: 'Next 24 hours' },
  { icon: '📅', text: '5-day forecast' },
];

// Example: Monday, December 21, 2026
const getToday = () => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

const Welcome = () => {
  const [today, setToday] = useState(getToday);

  useEffect(() => {
    const timer = setInterval(() => setToday(getToday()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="welcome">
      <h2 className="today">{today}</h2>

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
