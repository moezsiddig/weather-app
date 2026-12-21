// Cities for the suggestions under the search box
export const cityNames = [
  'Abu Dhabi',
  'Alexandria',
  'Amman',
  'Amsterdam',
  'Athens',
  'Baghdad',
  'Bangkok',
  'Barcelona',
  'Beijing',
  'Beirut',
  'Berlin',
  'Boston',
  'Cairo',
  'Calgary',
  'Casablanca',
  'Chicago',
  'Doha',
  'Dubai',
  'Edmonton',
  'Halifax',
  'Istanbul',
  'Jeddah',
  'Khartoum',
  'Lisbon',
  'London',
  'Los Angeles',
  'Madrid',
  'Mecca',
  'Medina',
  'Miami',
  'Montreal',
  'Moscow',
  'Mumbai',
  'Muscat',
  'Nairobi',
  'New York',
  'Oslo',
  'Ottawa',
  'Paris',
  'Port Sudan',
  'Quebec City',
  'Rio de Janeiro',
  'Riyadh',
  'Rome, IT',
  'San Francisco',
  'Seoul',
  'Singapore',
  'Stockholm',
  'Sydney',
  'Tokyo',
  'Toronto',
  'Tunis',
  'Vancouver',
  'Vienna',
  'Winnipeg',
];

// Cities that start with the letters the user typed (5 at most)
export const getCitySuggestions = (text) => {
  const letters = text.trim().toLowerCase();

  if (letters === '') {
    return [];
  }

  return cityNames.filter((name) => name.toLowerCase().startsWith(letters)).slice(0, 5);
};
