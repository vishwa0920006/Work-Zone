# WorkZone

WorkZone is a responsive temporary and part-time job-finding frontend served by a small Node.js and Express API. The API generates a different, stable-for-the-session count of 50–90 clearly marked preview shifts for each supported city and for remote work. Listings are in memory; no database is connected and changes are not persisted.

## Run locally

1. Install Node.js 20 or newer.
2. From this folder, install dependencies:

   ```sh
   npm install
   ```

3. Start the server:

   ```sh
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000).

Do not open `Index.html` directly or use a static-only preview server; the page needs the Express API for its shifts and location counts.
Use `npm run dev` to restart the server automatically when server files change. Use `npm test` to run the API tests.

## Features

- Search sample shifts by keyword, category, and location.
- Search cities in the custom location picker; selecting a city shows 6 shifts at a time, with an option to load more from its 50–90 sample shifts.
- See current sample-shift totals from `GET /api/v1/jobs/summary`.
- Browse the all-locations results in pages of 50.
- Optionally use browser location to choose the nearest supported city. Coordinates are used locally in the browser and are not sent to the server.
- Save shifts for the current page session.
- Use the Sign in and Sign up buttons in the top-right header to open their preview notices.

Account access, applications, and employer posting are preview interactions only; no account details or applications are submitted. Job data resets when the server restarts.
