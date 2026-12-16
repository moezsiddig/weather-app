import ForecastCard from './ForecastCard.jsx';

const Forecast = ({ days, units }) => {
  if (days.length === 0) {
    return null;
  }

  // The coldest and the hottest temperature of the 5 days.
  // Each card uses them to draw its temperature bar at the right place.
  const weekMin = Math.min(...days.map((day) => day.min));
  const weekMax = Math.max(...days.map((day) => day.max));

  return (
    <section className="forecast">
      <h3 className="section-title">5-Day Forecast</h3>
      <div className="forecast-list">
        {days.map((day, index) => (
          <ForecastCard
            key={day.date}
            day={day}
            units={units}
            index={index}
            weekMin={weekMin}
            weekMax={weekMax}
          />
        ))}
      </div>
    </section>
  );
};

export default Forecast;
