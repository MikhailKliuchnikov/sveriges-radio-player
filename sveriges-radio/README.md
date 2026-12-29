# Sveriges Radio player

A web player for Swedish public radio, built on Sveriges Radio's open API. See what is on air on
every channel, listen live, search, check the schedule, and save favorites. The player sits outside the
page routes, so the radio keeps playing while you navigate.

My first working React app, built for a course (Frontend Developer, module 4) and tidied up later.

## How it works

- React Router: `App.jsx` holds the player state and renders the pages through `<Outlet />`, so
  only the page content changes on navigation and playback is never interrupted.
- `hooks/useApi.js` fetches from `https://api.sr.se/api/v2` (no key needed) with axios, and cancels
  requests that are no longer needed.
- `hooks/useOnAir.js` keeps track of what every channel is sending and refreshes every two minutes.
- `hooks/useFavorites.js` keeps favorite channels and programs in `localStorage`. Only ids are
  saved; the Favorites page looks up the names.

## Run it

```sh
cd sveriges-radio
pnpm install
pnpm dev
```

## Deployment

`.github/workflows/deploy.yml` lints, builds and publishes to GitHub Pages on every push to `main`.
Pages must be turned on first: Settings → Pages → Source: GitHub Actions.

## Limitations

- The schedule covers the current day only.
- There are no automated tests.

Not affiliated with Sveriges Radio.
