# Radio Orbit

A 3D globe for exploring and streaming live radio from around the world: [radio-orbit.vercel.app](https://radio-orbit.vercel.app)

Stations come from [Radio Browser](https://www.radio-browser.info), a free community directory that health-checks streams daily. The app loads ~1,500 popular HTTPS stations with known locations and caches them for six hours; if the directory can't be reached it falls back to a small verified list in `constants.ts`.

## Run locally

```bash
npm install
npm run dev
```

No API keys needed.
