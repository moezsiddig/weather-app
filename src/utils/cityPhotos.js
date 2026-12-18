// The cities that have their own photos in public/cities/.
//
// file:       the start of the file name, for example cairo-day.jpg and cairo-night.jpg
// lat, lon:   the center of the city
// day, night: where the landmark is in the photo (0% = left, 50% = middle, 100% = right),
//             so a narrow phone screen still shows it
const cities = [
  { file: 'cairo', lat: 30.04, lon: 31.24, day: '68%', night: '50%' }, // Pyramids of Giza
  { file: 'paris', lat: 48.85, lon: 2.35, day: '50%', night: '50%' }, // Eiffel Tower
  { file: 'ottawa', lat: 45.42, lon: -75.7, day: '50%', night: '50%' }, // Parliament Hill
  { file: 'toronto', lat: 43.7, lon: -79.42, day: '40%', night: '24%' }, // CN Tower
  { file: 'vancouver', lat: 49.25, lon: -123.12, day: '30%', night: '40%' }, // Canada Place
  { file: 'montreal', lat: 45.51, lon: -73.59, day: '45%', night: '50%' }, // Downtown
  { file: 'quebec', lat: 46.81, lon: -71.21, day: '65%', night: '52%' }, // Château Frontenac
  { file: 'calgary', lat: 51.05, lon: -114.09, day: '8%', night: '20%' }, // Calgary Tower, Peace Bridge
  { file: 'newyork', lat: 40.71, lon: -74.01, day: '3%', night: '98%' }, // Statue of Liberty, Empire State Building
  { file: 'sanfrancisco', lat: 37.77, lon: -122.42, day: '18%', night: '36%' }, // Golden Gate Bridge
  { file: 'london', lat: 51.51, lon: -0.13, day: '80%', night: '100%' }, // Big Ben
  { file: 'rome', lat: 41.89, lon: 12.48, day: '52%', night: '50%' }, // Colosseum
  { file: 'barcelona', lat: 41.39, lon: 2.16, day: '55%', night: '50%' }, // Sagrada Família
  { file: 'istanbul', lat: 41.01, lon: 28.95, day: '72%', night: '50%' }, // Hagia Sophia, Blue Mosque
  { file: 'dubai', lat: 25.26, lon: 55.3, day: '20%', night: '24%' }, // Burj Khalifa
  { file: 'makkah', lat: 21.43, lon: 39.83, day: '45%', night: '50%' }, // The Kaaba
  { file: 'khartoum', lat: 15.55, lon: 32.53, day: '45%', night: '50%' }, // The Nile
  { file: 'tokyo', lat: 35.69, lon: 139.69, day: '50%', night: '50%' }, // Tokyo Tower
  { file: 'sydney', lat: -33.87, lon: 151.21, day: '35%', night: '48%' }, // Opera House
  { file: 'rio', lat: -22.9, lon: -43.21, day: '50%', night: '50%' }, // Christ the Redeemer
];

// How far from the center we still use the photo (0.2 degrees is about 20 km)
const MAX_DISTANCE = 0.2;

// Find the photo of the city, for the day or the night.
// We compare the coordinates and not the name, because:
// - "My location" can return the name of a neighbourhood (ByWard Market, not Ottawa)
// - two cities can have the same name (Paris in France and Paris in Texas)
// Returns null if we have no photo of this city (the app shows the weather photo).
export const getCityPhoto = (weather, time) => {
  if (!weather) {
    return null; // before the first search
  }

  const city = cities.find(
    (item) =>
      Math.abs(item.lat - weather.coord.lat) < MAX_DISTANCE &&
      Math.abs(item.lon - weather.coord.lon) < MAX_DISTANCE
  );
  if (!city) {
    return null;
  }

  return { url: `/cities/${city.file}-${time}.jpg`, position: city[time] };
};
