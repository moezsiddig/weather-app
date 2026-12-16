import axios from 'axios';
import { groupForecastByDay, getHourlyForecast } from '../utils/formatters.js';

// The API key is read from the .env file (see .env.example).
// Vite only gives the browser the variables that start with VITE_
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Build the query string values for a search by city name or by coordinates
const buildParams = (location, units) => {
  const params = {
    appid: API_KEY,
    units: units, // "metric" = Celsius, "imperial" = Fahrenheit
  };

  if (location.city) {
    params.q = location.city;
  } else {
    params.lat = location.lat;
    params.lon = location.lon;
  }

  return params;
};

// Get the current weather and the 5 day forecast for one location
export const getWeather = async (location, units) => {
  if (!API_KEY) {
    throw new Error('MISSING_API_KEY');
  }

  const params = buildParams(location, units);

  // Send both requests at the same time and wait until both are finished
  const [currentResponse, forecastResponse] = await Promise.all([
    axios.get(`${BASE_URL}/weather`, { params: params }),
    axios.get(`${BASE_URL}/forecast`, { params: params }),
  ]);

  const forecastData = forecastResponse.data;

  return {
    current: currentResponse.data,
    forecast: groupForecastByDay(forecastData.list, forecastData.city.timezone),
    hourly: getHourlyForecast(forecastData.list, forecastData.city.timezone),
  };
};

// Turn an error into a clear message that we can show to the user
export const getErrorMessage = (error) => {
  if (error.message === 'MISSING_API_KEY') {
    return 'The API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file and restart the app.';
  }

  // No response means the request never reached the server (no internet, server down...)
  if (!error.response) {
    return 'Could not connect to the weather service. Please check your internet connection and try again.';
  }

  const status = error.response.status;

  if (status === 404) {
    return 'City not found. Please check the spelling and try again (example: Paris or Paris, FR).';
  }
  if (status === 400) {
    return 'That location is not valid. Please try another search.';
  }
  if (status === 401) {
    return 'The API key is not valid or not active yet. New keys can take up to 2 hours to work.';
  }
  if (status === 429) {
    return 'Too many requests in a short time. Please wait a minute and try again.';
  }

  return 'Something went wrong while getting the weather. Please try again later.';
};
