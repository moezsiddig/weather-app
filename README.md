# Weather Forecast App

[![CI](https://github.com/moezsiddig/weather-app/actions/workflows/ci.yml/badge.svg)](https://github.com/moezsiddig/weather-app/actions/workflows/ci.yml)

A responsive weather app built with **React** and the **OpenWeatherMap API**. Search any city, or use your location, to see the weather right now, the next 24 hours and the next 5 days, in Celsius or Fahrenheit. The photo behind the app shows a famous place of the city, or its weather, and changes with the local time (day or night).

Built for the Deployment module of my Software Development Bootcamp.

**Live site:** https://weather-app-3e1h.onrender.com

## Highlights

- **Search:** by city name (`Toronto` or `Paris, FR`), with a check before the request: the name cannot be empty, too short, or contain numbers. If two cities have the same name, add the country: `Rome` alone gives a city in the USA, `Rome, IT` gives Rome in Italy.
- **City suggestions:** when you type a letter, up to 5 cities that start with it show under the search box (from a list of 55 cities). Click one to see its weather; click anywhere else to hide the list. Other cities still work with the Search button.
- **My location:** uses the browser's location and searches by coordinates.
- **Current weather:** temperature, description, high and low, feels like, humidity, wind, and the local time of the city (not the time on my computer). The temperature is blue when it is freezing and orange when it is hot.
- **Wind:** an arrow turns to show where the wind blows, with the direction written as N, NE, E...
- **Sunrise and sunset:** the sun goes over a turning Earth and stands at its real place right now, with the time of sunrise and sunset. At night the moon takes its place, in its real phase for tonight.
- **Tip of the day:** a short advice from the weather and the temperature (umbrella, warm hat, drink water...), with a photo.
- **Next 24 hours:** the temperature every 3 hours with the chance of rain. The coldest hour is blue and the warmest is orange.
- **5-day forecast:** the API gives one reading every 3 hours (40 readings), so the app groups them by day and keeps the lowest and highest temperature of each day, with an icon for its weather. A coloured bar compares the 5 days.
- **Celsius / Fahrenheit:** asks the API again in the new units. The old data stays on the page, faded, until the new data arrives, so the page does not jump.
- **Recent searches:** the last 5 cities are saved in the browser (`localStorage`) and stay after a refresh. They show after the first search.
- **Weather photos:** a real photo behind the app for each weather, day and night (clear, clouds, rain, storm, snow, mist). Rain, lightning, falling snow and fog move on top of the photo, made with CSS `@keyframes` and React `map()`, no library. The animations stop when the "reduce motion" setting is on.
- **City photos:** 20 famous cities (Cairo, Paris, Ottawa, Toronto, New York...) show their own landmark, with one photo for the day and one for the night. The app finds the city from its coordinates, so "My location" works too. All the other cities show the weather photo.
- **Text as part of the photo:** there are no boxes behind the text, so the landmark stays visible. A dark shadow around each letter (CSS `text-shadow`) keeps the text easy to read on every photo. Only the search box and the °C/°F buttons have a light glass behind them (CSS `backdrop-filter`), so they are easy to find; it turns yellow when you type.
- **Real icons:** the sun, the moon and the Earth are NASA photos, and the clouds are cut from a photo of a real cloud.
- **First screen:** only the title, the °C/°F buttons, the search box and today's date. The date changes by itself at midnight. Behind them, a short video of the sea that plays again and again (HTML `video`). With the "reduce motion" setting, a photo of the same sea takes its place.
- **Responsive:** tested at 320px and 375px (phone), 768px (tablet), 1024px, 1280px and 1900px (computer), and on short laptop screens.

## Error handling

| Situation | Message shown to the user |
| --- | --- |
| Empty search | Please enter a city name. |
| One letter only | The city name is too short. |
| City name with numbers | A city name cannot contain numbers. |
| City not found (404) | City not found. Please check the spelling and try again (example: Paris or Paris, FR). |
| API key not valid or not active yet (401) | The API key is not valid or not active yet. New keys can take up to 2 hours to work. |
| Too many requests (429) | Too many requests in a short time. Please wait a minute and try again. |
| No internet or server not reachable | Could not connect to the weather service. Please check your internet connection and try again. |
| Location access denied | We could not get your location. Please allow location access or search by city name. |
| API key missing in `.env` | The API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file and restart the app. |

The console stays clean: errors are shown on the page, not printed in the console.

## Built with

| Area | Tools |
| --- | --- |
| Front end | React 19 (components, props, `useState`, `useEffect`), Vite |
| API calls | Axios, `async` / `await`, `Promise.all` |
| Data | OpenWeatherMap: [Current weather](https://openweathermap.org/current) and [5 day / 3 hour forecast](https://openweathermap.org/forecast5) |
| Style | CSS3 (Flexbox, Grid, custom properties, keyframe animations, media queries, `text-shadow`, `backdrop-filter`), HTML `video`, Sora font from Google Fonts |
| Code quality | ESLint, Node.js test runner (`node --test`), GitHub Actions |
| Hosting | Render (Static Site) |

## Run it locally

You need [Node.js](https://nodejs.org/) 22.12 or newer.

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/moezsiddig/weather-app.git
   cd weather-app
   npm install
   ```

2. Get a free API key from [OpenWeatherMap](https://home.openweathermap.org/api_keys). A new key can take up to 2 hours to become active.

3. Create a `.env` file in the project folder (you can copy `.env.example`):

   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

4. Start the app and open http://localhost:5173

   ```bash
   npm run dev
   ```

Other commands:

```
npm run build     Build the production version in the dist/ folder
npm run preview   Run the production build locally
npm run lint      Check the code with ESLint
npm test          Run the unit tests
```

## Deployment (Render)

The app has no back end, so it runs on Render as a **Static Site**:

1. **New → Static Site**, then connect the GitHub repository.
2. **Build Command:** `npm install && npm run build`
3. **Publish Directory:** `dist`
4. **Environment Variable:** `VITE_OPENWEATHER_API_KEY` with my API key.
5. Every push to GitHub deploys the new version.

> **Note:** `.env` is in `.gitignore`, so the key is never on GitHub. On Render it is added as an environment variable. Because this is a front-end only app, the key can still be seen in the browser's network requests. In a bigger project the API calls would go through a small Express back end to hide it.

## Project structure

```
public/favicon.svg             Sun and cloud icon of the tab
public/icons/                  Real sun, moon (8 phases), clouds, and the Earth with its map
public/cities/                 Photos of 20 famous cities, day and night
public/video/                  The sea video of the first screen, and its photo
public/tips/                   Photos for the tip of the day (umbrella, hat, sweater...)
src/main.jsx                   Starts React
src/App.jsx                    Keeps the state and connects all the components
src/App.css                    Styles of the app and the responsive rules
src/index.css                  Colours, font and base styles
src/assets/sky/                Weather photos, one for each weather (day and night)
src/api/weatherApi.js          The only file that calls the API, and the error messages
src/utils/formatters.js        Small helper functions (time, units, icon, moon phase, wind, sun, temperature color, tip, sky, forecast)
src/utils/cityPhotos.js        The list of the city photos, and how to find the right one
src/utils/cityNames.js         The list of cities for the suggestions
src/components/
  SkyBackground.jsx / .css     The photo or the sea video, with moving rain, snow, lightning and fog
  SearchBar.jsx                Search form, input check, "My location" button
  UnitToggle.jsx               °C / °F buttons
  RecentSearches.jsx           Last 5 cities
  Welcome.jsx                  First screen: today's date, before the first search
  CurrentWeather.jsx           Main weather card
  WeatherDetail.jsx            One detail (Humidity, Wind...)
  WeatherIcon.jsx              The weather icon, used in 2 places
  SunPath.jsx                  The sun (or the moon) on its path over the turning Earth
  WeatherTip.jsx               Tip of the day
  HourlyForecast.jsx           Next 24 hours
  Forecast.jsx                 5-day forecast list
  ForecastCard.jsx             One day, with its temperature bar
  Loader.jsx                   Loading spinner
  ErrorMessage.jsx             Error box
test/formatters.test.js        Unit tests of the helper functions
test/cityPhotos.test.js        Unit tests of the city photos
test/cityNames.test.js         Unit tests of the city suggestions
.github/workflows/ci.yml       Lint, tests and build on every push
.env.example                   The variable the app needs (without the real key)
REFLECTION.md                  What I learned
```

## Code organization

- **`App.jsx`** is the only component that keeps the main state (`weather`, `forecast`, `hourly`, `units`, `loading`, `error`, `lastLocation`, `recentCities`). It sends the data down with **props**, and the components send the user's actions back up with **callback functions** (`onSearch`, `onChange`, `onSelect`...).
- **The other components** only show data, so they stay small. Only two have their own state: `SearchBar` (the text in the input and its error message) and `SunPath` (the time now).
- **`api/weatherApi.js`** is the only file that talks to the API. The current weather and the forecast are asked for at the same time with `Promise.all`.
- **`utils/formatters.js`**, **`utils/cityPhotos.js`** and **`utils/cityNames.js`** have small functions without React, so they are easy to test.
- **`useEffect`** saves the recent cities in `localStorage` every time the list changes. In `SunPath` it starts a timer that moves the sun every minute, and in `Welcome` a timer that keeps today's date up to date. Both timers stop when the component is removed.

## Tests

The 17 unit tests (`npm test`) check the helper functions: the local time of a city, the unit labels, the type of sky, the weather icon, the moon phase, the wind direction, the position of the sun and of the moon, the tip of the day, the color of the temperature, the photo of the city, the city suggestions, and the grouping of the forecast by day. GitHub Actions runs ESLint, the tests and the build on every push and pull request.

## Additional notes

What I learned, the challenges I faced, and what I would do differently are in [REFLECTION.md](REFLECTION.md).

## Other projects

- **Interactive Portfolio:** my personal website with a self-building spider web drawn on Canvas. [Live](https://moezsiddig.github.io/Interactive_personal_website/) · [Code](https://github.com/moezsiddig/Interactive_personal_website)
- **Notes App:** full-stack note-taking app with Node.js, Express, MongoDB and Passport.js. [Live](https://notes-app-7cb8.onrender.com) · [Code](https://github.com/moezsiddig/notes-app)
- **Prophets Family Tree:** family tree data structure with Breadth-First Search. [Live](https://moezsiddig.github.io/family-tree-project/) · [Code](https://github.com/moezsiddig/family-tree-project)

## Credits

- Weather data from [OpenWeather](https://openweathermap.org/).
- [Sora](https://fonts.google.com/specimen/Sora) font from Google Fonts (SIL Open Font License).

### Background photos (free photos from [Pexels](https://www.pexels.com/))

| Weather | Day | Night |
| --- | --- | --- |
| Clear | The photographer is not known | [Manfred Langpap](https://www.pexels.com/photo/16386966/) |
| Clouds | [Erlan Shatmanov](https://www.pexels.com/photo/32076555/) | [Gogul S](https://www.pexels.com/photo/33835167/) |
| Rain | [Ingo Joseph](https://www.pexels.com/photo/543609/) | [Alfo Medeiros](https://www.pexels.com/photo/11793051/) |
| Storm | [Vladimir Gladkov](https://www.pexels.com/photo/33175911/) | [Gleive Marcio Rodrigues de Souza](https://www.pexels.com/photo/36201989/) |
| Snow | [Turgay Koca](https://www.pexels.com/photo/15279220/) | [Cara Denison](https://www.pexels.com/photo/35203632/) |
| Mist | [Sergej](https://www.pexels.com/photo/36766327/) | [Chris F](https://www.pexels.com/photo/14357269/) |

### City photos

Free photos from [Pexels](https://www.pexels.com/), and three photos from Wikimedia Commons (with the license next to the name). I only made them smaller.

| City | Landmark | Day | Night |
| --- | --- | --- | --- |
| Cairo | Pyramids of Giza | [Walter Galvis](https://www.pexels.com/photo/28013729/) | [Andras Stefuca](https://www.pexels.com/photo/38944953/) |
| Paris | Eiffel Tower | [Dan Umareta](https://www.pexels.com/photo/18436941/) | [Tove Liu](https://www.pexels.com/photo/4132387/) |
| Ottawa | Parliament Hill | [Erik Mclean](https://www.pexels.com/photo/4062549/) | [joiseyshowaa](https://commons.wikimedia.org/wiki/File:Dawn_at_Ottawa%27s_Parliament_Hill.jpg) ([CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)) |
| Toronto | CN Tower | [Bob Jenkin](https://www.pexels.com/photo/32302738/) | [Tamjeed A](https://www.pexels.com/photo/31184391/) |
| Vancouver | Canada Place | [Jeffry Surianto](https://www.pexels.com/photo/11126884/) | [Jeffry Surianto](https://www.pexels.com/photo/18155772/) |
| Montreal | Downtown | [Jakub Grygier](https://www.pexels.com/photo/40118043/) | [KELLY LEONARD](https://www.pexels.com/photo/5770637/) |
| Québec | Château Frontenac | [Chris Pearson](https://www.pexels.com/photo/13664933/) | [apertur 2.8](https://www.pexels.com/photo/15338677/) |
| Calgary | Calgary Tower, Peace Bridge | [Francois Mutombo](https://www.pexels.com/photo/31228635/) | [Zhenming Wang](https://www.pexels.com/photo/30405519/) |
| New York | Statue of Liberty, Empire State Building | [Pierre Blaché](https://www.pexels.com/photo/3554594/) | [Hamza Kibar](https://www.pexels.com/photo/30510169/) |
| San Francisco | Golden Gate Bridge | [Chait Goli](https://www.pexels.com/photo/8821401/) | [Eli Zaturanski](https://www.pexels.com/photo/821679/) |
| London | Big Ben | [Gianluca Pugliese](https://www.pexels.com/photo/16771428/) | [bill emrich](https://www.pexels.com/photo/230793/) |
| Rome | Colosseum | [Görkem Özdemir](https://www.pexels.com/photo/15562413/) | [Vish Pix](https://www.pexels.com/photo/39850228/) |
| Barcelona | Sagrada Família | [Ken Cheung](https://www.pexels.com/photo/32868875/) | [Christopher Politano](https://www.pexels.com/photo/32784587/) |
| Istanbul | Hagia Sophia, Blue Mosque | [Şevval Çadır](https://www.pexels.com/photo/26652934/) | [AXP Photography](https://www.pexels.com/photo/27664396/) |
| Dubai | Burj Khalifa | [San Photography](https://www.pexels.com/photo/35791376/) | [Nihongraphy](https://www.pexels.com/photo/13256066/) |
| Makkah | The Kaaba | [Muhammad Khawar Nazir](https://www.pexels.com/photo/18996760/) | [Ramiar Dilshad](https://www.pexels.com/photo/26436662/) |
| Khartoum | The Nile | [Hans Birger Nilsen](https://commons.wikimedia.org/wiki/File:Corinthia_Burj_AlFatih_Hotel_%2833232862443%29.jpg) ([CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)) | [Elagib Mohammed](https://commons.wikimedia.org/wiki/File:The_River_nile_at_night_in_Khartoum.jpg) ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)) |
| Tokyo | Tokyo Tower | [Iban Lopez Luna](https://www.pexels.com/photo/37767445/) | [Javey Du](https://www.pexels.com/photo/30301026/) |
| Sydney | Opera House | [Shuxuan Cao](https://www.pexels.com/photo/4810613/) | [Federico Abis](https://www.pexels.com/photo/15571948/) |
| Rio de Janeiro | Christ the Redeemer, the city at night | [Mozzapics](https://www.pexels.com/photo/40081325/) | [VALTERCI SANTOS](https://www.pexels.com/photo/12791559/) |

### Video of the first screen

- Sea video by [Ludvig Hedenborg](https://www.pexels.com/video/40268245/) on Pexels. I made it shorter and smaller.

### Icons

- Sun: photo of the Sun in visible light by NASA's Solar Dynamics Observatory (public domain), with a soft glow added.
- Moon: the Moon phases by NASA's Scientific Visualization Studio (public domain).
- Earth in the title: "The Blue Marble" photo taken by the crew of Apollo 17, NASA (public domain).
- Turning Earth: [map of the world with clouds](https://commons.wikimedia.org/wiki/File:Land_ocean_ice_cloud_hires.jpg) by NASA (public domain). A CSS animation moves it inside a circle.
- Cloud, rain, storm, snow and mist: made from a photo of a real cloud by [Rafael Minguet Delgado](https://www.pexels.com/photo/37787934/) on Pexels.

### Tip of the day photos (cut out from free photos)

- Umbrella by [garten-gg](https://pixabay.com/photos/umbrella-parasol-protection-3455814/), gloves by [qwry](https://pixabay.com/photos/gloves-heart-blue-winter-knit-1601400/), hat by [photogrammer7](https://pixabay.com/photos/woolen-hat-hat-fur-woolen-baby-1712687/), sweater by [Pexels](https://pixabay.com/photos/fashion-sweater-wool-clothing-1283863/) and sunglasses by [alles](https://pixabay.com/photos/glasses-sunglasses-vacation-fashion-4617347/), on Pixabay.
- Water bottles by [Marina Leonova](https://www.pexels.com/photo/7509048/) on Pexels.
- Storm cloud: from the stormy night photo above.

## Author

**Abdel Moez Mohammed (Moez Siddig)**, Full-Stack Web Developer, Ottawa, Canada.
Software Development Bootcamp, Circuit Stream (2026–2027).

[LinkedIn](https://www.linkedin.com/in/abdel-moez-mohammed-96880836b/) · [GitHub](https://github.com/moezsiddig)
