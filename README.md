# World Explorer

A travel guide web app for comparing countries, discovering destinations, and planning trips. Browse by continent, dig into per-country detail pages with live weather, save favourites, and build a trip plan.

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19, React Router 7 |
| Build | Vite 7 |
| Styling | Tailwind CSS 3 |
| Data fetching | TanStack Query 5 + Axios |
| Maps | Leaflet / React Leaflet |
| Charts | Recharts |
| Animation | Framer Motion, Lottie |
| Linting | ESLint 9 (flat config) |

## Getting started

**Requirements:** Node.js 20.19+ or 22.12+ (required by Vite 7) and npm.

```bash
npm install
npm run dev
```

The dev server prints a local URL — open it in your browser. No API keys or `.env` file are needed; both upstream APIs are public and keyless.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Produce a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project structure

```
src/
  api/          Axios clients for the upstream APIs
  components/   Reusable UI, grouped by feature (common, country, home, maps)
  context/      React context providers (auth, favourites, theme)
  data/         Local country dataset used for editorial detail
  hooks/        Data-fetching and feature hooks
  layouts/      Public and authenticated app shells
  pages/        Route-level screens
  routes/       Route definitions (lazy-loaded)
  services/     API call wrappers and data shaping
  styles/       Global stylesheet and Tailwind layers
  utils/        Formatting helpers
```

## Routes

**Public** — `/` landing, `/login`, `/register`, `/forgot-password`, `/verification`

**App** — `/dashboard`, `/explore`, `/continents`, `/countries/:countryId`, `/planner`, `/compare`, `/favourites`, `/profile`

Anything unmatched falls through to a 404 page.

## Data sources

- [REST Countries](https://restcountries.com) — country metadata: flags, capitals, population, area, languages, currencies, timezones, calling codes
- [Open-Meteo](https://open-meteo.com) — current weather and daily sunrise/sunset for a country's coordinates

Both are free and require no authentication.
