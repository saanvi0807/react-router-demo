# React Router Demo

A minimal client-side routing example built with React, Vite, and `react-router-dom`.

## Pages

- `/` — Home
- `/about` — About
- `/contact` — Contact form (client-side only, no backend)
- any other path — 404 page

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Build for production

```bash
npm run build
npm run preview
```

## How the routing works

- `src/main.jsx` wraps the app in `<BrowserRouter>`.
- `src/App.jsx` defines the routes with `<Routes>` / `<Route>`, including a
  catch-all `path="*"` route for 404s.
- `src/components/Navbar.jsx` uses `<NavLink>` so the active route gets a
  distinct style automatically.

## Deploying

Because this uses `BrowserRouter` (not hash routing), your host needs to
rewrite unknown paths back to `index.html` so deep links like `/about` work
on refresh. Most static hosts (Netlify, Vercel, GitHub Pages with a small
tweak) support this — check their docs for "SPA redirect" or "rewrite rules."
