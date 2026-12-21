import { useState, useEffect } from 'react';
import './App.css';

import SearchBar from './components/SearchBar.jsx';
import UnitToggle from './components/UnitToggle.jsx';
import RecentSearches from './components/RecentSearches.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import Forecast from './components/Forecast.jsx';
import Loader from './components/Loader.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import Welcome from './components/Welcome.jsx';
import SkyBackground from './components/SkyBackground.jsx';
import SunPath from './components/SunPath.jsx';
import WeatherTip from './components/WeatherTip.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';

import { getWeather, getErrorMessage } from './api/weatherApi.js';

const MAX_RECENT = 5;

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [units, setUnits] = useState('metric');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Last searched location, used when the units change
  const [lastLocation, setLastLocation] = useState(null);

  const [recentCities, setRecentCities] = useState(
    JSON.parse(localStorage.getItem('recentCities')) || []
  );

  useEffect(() => {
    localStorage.setItem('recentCities', JSON.stringify(recentCities));
  }, [recentCities]);

  const addRecentCity = (cityName) => {
    setRecentCities((prevCities) => {
      const others = prevCities.filter((c) => c.toLowerCase() !== cityName.toLowerCase());
      return [cityName, ...others].slice(0, MAX_RECENT);
    });
  };

  const loadWeather = async (location, selectedUnits) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getWeather(location, selectedUnits);
      setWeather(data.current);
      setForecast(data.forecast);
      setHourly(data.hourly);
      setUnits(selectedUnits);
      setLastLocation(location);
      addRecentCity(data.current.name);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (city) => {
    loadWeather({ city: city }, units);
  };

  const handleUnitChange = (newUnits) => {
    if (newUnits === units) {
      return;
    }

    // Get the same city again in the new units
    if (lastLocation) {
      loadWeather(lastLocation, newUnits);
    } else {
      setUnits(newUnits);
    }
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Your browser does not support location. Please search by city name.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        loadWeather(
          { lat: position.coords.latitude, lon: position.coords.longitude },
          units
        );
      },
      () => {
        setLoading(false);
        setError('We could not get your location. Please allow location access or search by city name.');
      }
    );
  };

  return (
    <div className="app">
      <SkyBackground weather={weather} />

      <div className={weather ? 'container' : 'container container-welcome'}>
        <header className="app-header">
          <h1>
            <img className="logo-icon" src="/icons/earth.png" alt="" /> Weather <span>Forecast</span>
          </h1>
          <UnitToggle units={units} onChange={handleUnitChange} disabled={loading} />
        </header>

        <SearchBar onSearch={handleSearch} onUseLocation={handleUseLocation} loading={loading} />

        {weather && (
          <RecentSearches
            cities={recentCities}
            onSelect={handleSearch}
            onClear={() => setRecentCities([])}
            disabled={loading}
          />
        )}

        {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

        <main>
          {loading && !weather && <Loader />}

          {!loading && !weather && <Welcome />}

          {weather && (
            <div className={loading ? 'weather-content updating' : 'weather-content'}>
              {/* The key plays the animation again for a new city */}
              <CurrentWeather key={weather.id} weather={weather} units={units} />

              <div className="extra-row">
                <SunPath weather={weather} />
                <WeatherTip weather={weather} units={units} />
              </div>

              <HourlyForecast hours={hourly} units={units} />
              <Forecast days={forecast} units={units} />
            </div>
          )}
        </main>

        <footer className="app-footer">
          <p>
            Weather data from{' '}
            <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">
              OpenWeather
            </a>{' '}
            · Built with React by Abdel Moez Mohammed
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
