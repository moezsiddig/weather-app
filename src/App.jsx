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
import { getSkyType } from './utils/formatters.js';

const MAX_RECENT = 5;

// Read the recent cities saved in the browser (localStorage)
const loadRecentCities = () => {
  try {
    const saved = localStorage.getItem('recentCities');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return []; // the saved text was broken, start with an empty list
  }
};

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [units, setUnits] = useState('metric');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // The last location we searched: { city: "Toronto" } or { lat: 43.6, lon: -79.3 }
  // We need it to search again when the user changes °C / °F
  const [lastLocation, setLastLocation] = useState(null);

  // We pass a function, so localStorage is only read once (on the first render)
  const [recentCities, setRecentCities] = useState(loadRecentCities);

  // Every time the list of recent cities changes, save it in the browser
  useEffect(() => {
    localStorage.setItem('recentCities', JSON.stringify(recentCities));
  }, [recentCities]);

  // Add a city at the start of the list, without duplicates, max 5 cities
  const addRecentCity = (cityName) => {
    setRecentCities((prevCities) => {
      const others = prevCities.filter((c) => c.toLowerCase() !== cityName.toLowerCase());
      return [cityName, ...others].slice(0, MAX_RECENT);
    });
  };

  // The main function: get the data from the API and save it in the state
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
      // Show a clear message on the page instead of the technical error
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
      return; // already selected
    }

    // If we already show a city, get its data again in the new units.
    // loadWeather changes "units" only when the new data arrives,
    // so the numbers and the °C / °F labels always match.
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
    // app-day / app-night: the boxes behind the text are darker in the day, because the photos are brighter
    <div className={weather ? `app app-${getSkyType(weather).time}` : 'app'}>
      {/* The weather photo behind everything, with moving rain, snow, lightning or fog */}
      <SkyBackground weather={weather} />

      {/* "container-welcome" (more space) only before the first search */}
      <div className={weather ? 'container' : 'container container-welcome'}>
        <header className="app-header">
          <h1>
            {/* The real Earth from NASA, the same picture as in the Sunrise & Sunset card */}
            <img className="logo-icon" src="/icons/earth.png" alt="" /> Weather Forecast
          </h1>
          <UnitToggle units={units} onChange={handleUnitChange} disabled={loading} />
        </header>

        <SearchBar onSearch={handleSearch} onUseLocation={handleUseLocation} loading={loading} />

        <RecentSearches
          cities={recentCities}
          onSelect={handleSearch}
          onClear={() => setRecentCities([])}
          disabled={loading}
        />

        {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

        <main>
          {/* The spinner is only for the first search. After that, the old data stays
              on the page (a bit faded) until the new data arrives, so the page does not jump */}
          {loading && !weather && <Loader />}

          {!loading && !weather && <Welcome onSelect={handleSearch} />}

          {weather && (
            <div className={loading ? 'weather-content updating' : 'weather-content'}>
              {/* A new key (a new city) makes React build the card again, so the animation plays again */}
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
