# Sveriges Radio player

A web player for Swedish public radio, built on Sveriges Radio's open API. Browse channels and
programmes, listen live, and save favourites. The player sits outside the page routes, so the
radio keeps playing while you navigate.

My first working React app, built for a course (Frontend Developer, module 4).

## How it works

- React Router: `App.jsx` holds the player state and renders the pages through `<Outlet />`, so
  only the page content changes on navigation and playback is never interrupted.
- Data from `https://api.sr.se/api/v2` (no key needed), fetched with axios.
- Favourite channels and programmes are kept in `localStorage`.

## Run it

```sh
cd sveriges-radio
pnpm install
pnpm dev
```

## Known gap

The programme schedule view doesn't work reliably, so it was left out.
