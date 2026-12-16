const RecentSearches = ({ cities, onSelect, onClear, disabled }) => {
  if (cities.length === 0) {
    return null; // nothing to show yet
  }

  return (
    <div className="recent-searches">
      <span className="recent-title">Recent:</span>
      {cities.map((city) => (
        <button
          key={city}
          type="button"
          className="chip"
          onClick={() => onSelect(city)}
          disabled={disabled}
        >
          {city}
        </button>
      ))}
      <button type="button" className="chip chip-clear" onClick={onClear} disabled={disabled}>
        Clear
      </button>
    </div>
  );
};

export default RecentSearches;
