import { useState } from 'react';

const SearchBar = ({ onSearch, onUseLocation, loading }) => {
  const [city, setCity] = useState('');
  const [inputError, setInputError] = useState('');

  // Check the text before we call the API
  const validateCity = (value) => {
    if (value === '') {
      return 'Please enter a city name.';
    }
    if (value.length < 2) {
      return 'The city name is too short.';
    }
    if (/\d/.test(value)) {
      return 'A city name cannot contain numbers.';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading

    const trimmedCity = city.trim();
    const error = validateCity(trimmedCity);
    setInputError(error);

    if (error) {
      return;
    }

    onSearch(trimmedCity);
    setCity('');
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-row">
        <span className="search-icon" aria-hidden="true">
          🔍
        </span>
        <input
          type="text"
          name="city"
          value={city}
          placeholder="Search a city..."
          aria-label="City name"
          onChange={(e) => {
            setCity(e.target.value);
            setInputError(''); // hide the old error while the user types
          }}
          disabled={loading}
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          Search
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onUseLocation}
          disabled={loading}
          title="Use my current location"
        >
          📍 <span className="btn-text">My location</span>
        </button>
      </div>
      {inputError && <p className="input-error">{inputError}</p>}
    </form>
  );
};

export default SearchBar;
