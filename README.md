# RideBD

RideBD is a responsive motorcycle marketplace experience for browsing bikes and learning about buying and selling safely in Bangladesh.

**Live site:** [ridebd-copilot.onrender.com](https://ridebd-copilot.onrender.com/)

Listings are illustrative. Seller contact, reservation, and order actions are not connected to live transactions, and online payments are not enabled.

## Features

- Browse, search, compare, and save motorcycle listings.
- Responsive bike details, inspection guidance, and seller/listing flows.
- Email-and-password account registration and login.
- SQLite persistence for authentication and newsletter subscriptions.
- English and Bangla interface options.

## Tech stack

- React and Vite
- Tailwind CSS and daisyUI
- Node.js server and SQLite

## Run locally

Requires Node.js 22.5.0 or newer.

```sh
npm ci
npm run dev
```

The Vite development server includes the authentication API. The default local SQLite database is stored in `data/ridebd.sqlite`.

To create and run a production build:

```sh
npm run build
npm start
```

The Node server serves the `dist` build and listens on the port in `PORT` (default `4173`).

## Deploy to Render

Create a Render Web Service connected to this repository's `main` branch, then configure:

- **Build command:** `npm ci && npm run build`
- **Start command:** `npm start`
- **Node.js:** 22.5.0 or newer

For persistent SQLite data, attach a persistent disk mounted at `/var/data` and set `RIDEB_DATA_DIR=/var/data`. Without a persistent disk, SQLite data can be lost when the service restarts or redeploys. This file-based database is intended for a single service instance; use a shared database before scaling to multiple instances.

## Current service limitations

- Listings are illustrative, not live offers.
- Reservation, seller contact, and order requests do not notify sellers or create live transactions.
- The app does not process online payments or provide escrow.
- Real marketplace transactions require backend workflows and an authorized payment provider.
