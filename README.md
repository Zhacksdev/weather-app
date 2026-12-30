# Weather app

Search for a city to see the current weather and a three-day forecast. The background changes with the conditions.

**Live demo:** [weather-app-five-vert-89.vercel.app](https://weather-app-five-vert-89.vercel.app)

## How it works

- The page waits 0.7 seconds after you stop typing before it searches, so it does not send a request for every letter.
- Requests go through a Next.js route (`app/api/weather`). The WeatherAPI key stays on the server and never reaches the browser.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, [WeatherAPI](https://www.weatherapi.com).

## Run it locally

1. Get a free key from WeatherAPI and add it to `.env.local`:

   ```bash
   WEATHER_API_KEY=
   ```

2. Start the app at `http://localhost:3000`:

   ```bash
   npm install
   npm run dev
   ```
