// One small box inside the current weather card (Humidity, Wind, ...)
const WeatherDetail = ({ icon, label, value }) => {
  return (
    <div className="weather-detail">
      <span className="detail-icon">{icon}</span>
      <div>
        <p className="detail-label">{label}</p>
        <p className="detail-value">{value}</p>
      </div>
    </div>
  );
};

export default WeatherDetail;
