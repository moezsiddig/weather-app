# Reflection

## Overview

This project was my first full React app that gets real data from an API.
I built a weather forecast app with React (Vite), axios and the OpenWeatherMap
API. The user can search for a city or use their location, and see the current
weather, the next 24 hours and a 5-day forecast in °C or °F. The most important
lesson I learned is that data from an API almost never comes in the shape you
need, so a big part of the work is preparing the data before showing it.

## What I Learned

**1. Splitting the app into small components**

At the start I thought about the app as one big page. Then I split it into
small components (`SearchBar`, `CurrentWeather`, `ForecastCard`...). Only
`App.jsx` keeps the main state, and it sends the data down with props. The
components send the user's actions back up with callback functions like
`onSearch`. This is "lifting state up", which we learned in class, and now I
understand why it is useful: there is only one place where the data changes.

**2. Working with an API**

I learned how to call an API with axios and `async` / `await`, and how to use
`try` / `catch` / `finally` so the loading spinner always stops. I also learned
to use `Promise.all` to ask for the current weather and the forecast at the
same time, instead of waiting for one and then the other.

**3. Preparing the data**

The forecast API does not give one reading for each day. It gives the next 5 days
as 40 readings, one every 3 hours (8 readings × 5 days). I had to group them by
day, find the lowest and highest temperature of each day, and choose the icon
from the reading closest to 12:00. I put all this logic in
`utils/formatters.js`, outside React, so it is easy to read and to test.

**4. Time zones**

The API gives the time as a Unix number plus a `timezone` offset in seconds.
If I show the Unix time directly, the browser shows it in my own time, not in
the city's time. So the sunrise in Tokyo would look wrong. I learned to add the
two numbers together to show the real local time of the city.

**5. Keeping the API key safe**

I learned to put the API key in a `.env` file, read it with
`import.meta.env.VITE_OPENWEATHER_API_KEY`, and add `.env` to `.gitignore` so it
never goes to GitHub. On Render, the key goes in the Environment Variables.
I also added `.env.example` so other people know which variable they need.

## Challenges

**Challenge 1: The API key did not work at first (error 401)**

After I signed up on OpenWeather, every request returned error 401. I thought my
code was wrong, but the problem was that a new key needs some time before it
becomes active. After waiting, it worked. Because of this, I added a clear
message for error 401 that tells the user the key is not valid or not active yet.

**Challenge 2: Opening the project in the right place**

I use Windows and WSL (Ubuntu). When I wanted to add the `.env` file, I opened
VS Code from WSL, but the project opened with the Windows files, not in Linux.
I learned that my project is saved on the Windows disk, so it is easier to open
it in the normal VS Code on Windows (from Linux it is inside `/mnt/c/...`). I
also learned that the `node_modules` folder installed on Windows does not work
inside Linux.

**Challenge 3: The new Vite template**

The new Vite React template uses a different linter (oxlint) than the one we used
in class. I removed it and used the same ESLint configuration as our class
lesson, so `npm run lint` works the way we learned.

**Challenge 4: A clean console**

The assignment asks for no errors or warnings in the console. I had a
`console.error` inside my `catch`. I removed it, because the user already sees a
clear error message on the page.

**Challenge 5: Small bugs I found while testing**

- When the °C / °F request failed, the unit changed but the numbers did not.
  I fixed it by changing the unit only after the request works.
- The red message under the search box ("Please enter a city name") stayed on
  the screen while the user was typing. Now it disappears in `onChange`.
- One day in the 5-day forecast showed a night icon, because the API gives a
  night icon to readings at night. Now the day cards always show the day icon.
- On mobile, some text was not centered. I fixed it with a media query.

**Challenge 6: From a drawn sky to real photos**

My first version drew the sky with CSS only: a sun, a moon, stars, clouds, rain
and snow made with `@keyframes`, `position` and gradients. My first idea was to
use `Math.random()` to place the rain drops, but React components should give
the same result every time they render. So I used a simple calculation with the
index of each drop to spread them across the screen.

Later I wanted the app to look more real, so I changed the background to a real
photo for each weather, day and night (12 photos). The class names from
`getSkyType()` choose the photo in CSS, and a dark layer on top keeps the text
easy to read. I kept only the rain, snow, lightning and fog animations on top of
the photo, and I removed the code of the drawn sun, moon, stars and clouds,
because the photos already have them.

**Challenge 7: The page jumped when I changed °C / °F**

Every time I clicked °F, all the cards disappeared and the loading spinner took
their place, so the page became short and then long again. It looked like the
page was shaking. I fixed it in two steps:
- The spinner is only shown for the first search. After that, the old data
  stays on the page, a little faded, until the new data arrives.
- The `key` of the main card uses only the city, not the units, so the card
  does not play its animation again when the units change.

**Challenge 8: The app looked different at 100% zoom**

I was testing the app with the browser zoom at 67%, and everything looked
good. When I changed it to 100%, which is what most people use, the sun covered
the °C / °F buttons, and the copyright box was hidden behind the Windows
taskbar. Windows makes everything bigger on my laptop, so at 100% the browser
is only about 1200px wide. I fixed it with media queries: a smaller sun in the
corner on laptop screens (the sun was still drawn with CSS at that time), a more compact first screen on short screens
(`max-height`), and more space at the bottom of the page. I learned to always
test at 100% zoom, and also on phone and tablet sizes.

**Challenge 9: Choosing the design**

I tried many colours for the text and the background before I was happy. In
the end I used the colours of my personal website: black, gold and the
orange-red, with the Sora font. Changing a colour was easy because all the
colours are CSS variables in one place (`:root`). The big temperature also has
a meaning now: blue when it is freezing and orange when it is hot.

**Challenge 10: Real icons and the sun around the Earth**

I replaced the emojis with real pictures: the sun, the moon and the Earth are
NASA photos (public domain), and the cloud icons come from a photo of a real
cloud. Each picture needed a transparent background, so it does not look like
a picture on top of a picture.

In the Sunrise & Sunset card, the sun moves over the Earth with
`transform: rotate()`. The angle comes from the part of the day that has passed.
At night the moon takes its place, and I calculate the phase of the moon from
the number of days since a known new moon (one moon cycle is about 29.5 days).
A `setInterval` inside `useEffect` moves the sun every minute, and I clear it
when the component is removed. I added unit tests for the moon phase and for
the night progress.

The Earth turns around itself with CSS only: a flat map of the world moves behind
a round window with `@keyframes`. The map is two times wider than the window, so
we always see half of the world.

**Challenge 11: A photo for each famous city**

I wanted Cairo to show the pyramids and Paris the Eiffel Tower, so I added photos
of 20 cities, for the day and for the night. My first idea was to compare the name
of the city, but "My location" in Ottawa returns the name of a neighbourhood
(ByWard Market), and there is also a Paris in Texas. So I compare the coordinates
with `find()`: if the place is less than about 20 km from the center of a city in
my list, the app shows its photo. All the other cities show the weather photo.

**Challenge 12: Text that is easy to read on every photo**

At first each text had a black box behind it. The text was easy to read, but the
boxes covered most of the photo. I removed them and used `text-shadow`: a dark
line and a soft shadow around each letter. Now the text looks like a part of the
photo, and the landmark stays visible.

**Challenge 13: A simpler first screen**

The first screen had a title, a long sentence, five city buttons and a line. It
was too much text, and it hid the sea video. I kept only what the user needs: the
search box, the °C / °F buttons and today's date. The date uses `useState` and a
`setInterval` in `useEffect`, the same way as the sun, so it changes by itself at
midnight. I checked the assignment first: none of the removed parts were required.
After that I did the same on the city screen: 3 weather details instead of 6, no
text about the length of the day, and only an icon for each of the 5 days.

**Challenge 14: City suggestions**

I wanted suggestions under the search box, like in my family tree project. There
were thousands of cities, so I wrote a list of 55 famous cities and checked that
each name works with the API. When the user types, `filter()` and `startsWith()`
keep the cities that start with the same letters. In my family tree project I
built the list with `createElement`; in React I only show it with `map()`.
To hide the list when the user clicks outside, I used `document.addEventListener`
like in my family tree project, inside a `useEffect` that removes it at the end.

**Challenge 15: Giving credit**

The photos and the video are free, from Pexels, Pixabay, Wikimedia Commons and
NASA. I wrote the names of the photographers in the README, because using
someone's work means giving them credit. I could not find the name for one photo
(the clear day), and I wrote that too.

## What I Would Do Differently

1. **Test with many cities from the beginning** — cities in other time zones
   (like Tokyo) and with different weather help to find problems early.
2. **Plan the data shape first** — before writing components, I would write
   down what data each component needs.
3. **Commit to Git more often** — small commits after each working feature.
4. **Test at 100% zoom and on a phone from the start** — not only at the end.

## If I Had More Time

- Move the API calls to a small Express backend, so the API key is hidden
  completely and not sent to the browser.
- Add a weather map and air quality.
- Let the user save favourite cities.

## Tools I Used

- **Class recordings and lesson code** — the React and API lessons in Unit 7
- **OpenWeather documentation** — to understand the `weather` and `forecast`
  endpoints and their data
- **Browser Developer Tools** — the Network tab to see the API responses, and
  the Console to check for errors
- **VS Code** — for writing and organizing the code
- **Node.js and npm** — to install the packages, run the app on my computer and
  build it
- **ESLint and the Node.js test runner** — to find mistakes and to test the helper
  functions
- **GitHub and Render** — to save the code, check it on every push, and publish
  the app
- **Pexels, Pixabay, Wikimedia Commons and NASA** — for the free photos of the
  cities, the weather, the tips, the sun, the moon and the Earth, and the sea video
- **Artificial intelligence tools** — These were used to clarify certain concepts
  and explain parts of the lessons taught by our instructor, Carlos. They also
  helped in identifying and correcting errors in the code, finding royalty-free
  images, and assisting with the preparation and formatting of this document.

## Conclusion

This project helped me connect many things we learned: JavaScript functions and
arrays, React components and state, APIs, CSS animations and deployment. I feel
more confident now about building a React app from start to finish.
