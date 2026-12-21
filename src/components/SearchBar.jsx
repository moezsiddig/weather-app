import { useState, useEffect } from 'react';
import { getCitySuggestions } from '../utils/cityNames.js';

const SearchBar = ({ onSearch, onUseLocation, loading }) => {
  const [city, setCity] = useState('');
  const [inputError, setInputError] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Hide the suggestions when the user clicks outside the search box
  useEffect(() => {
    const hideSuggestions = (event) => {
      if (event.target.name !== 'city') {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('click', hideSuggestions);
    return () => document.removeEventListener('click', hideSuggestions);
  }, []);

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

  const suggestions = getCitySuggestions(city);

  const handleSuggestionClick = (name) => {
    onSearch(name);
    setCity('');
    setInputError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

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
        <input
          type="text"
          name="city"
          value={city}
          placeholder="Search a city..."
          aria-label="City name"
          autoComplete="off"
          onChange={(e) => {
            setCity(e.target.value);
            setInputError('');
            setShowSuggestions(true);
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
      {showSuggestions && suggestions.length > 0 && (
        <ul className="suggestions" aria-label="City suggestions">
          {suggestions.map((name) => (
            <li key={name}>
              <button type="button" onClick={() => handleSuggestionClick(name)} disabled={loading}>
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}

      {inputError && <p className="input-error">{inputError}</p>}
    </form>
  );
};

export default SearchBar;
