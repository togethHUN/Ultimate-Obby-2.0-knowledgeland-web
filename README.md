# Ultimate Obby 2.0 Web

A mobile-responsive single-page application for Ultimate Obby 2.0 stages, stats, and trivia, built with Vanilla JS, Vite, and Bootstrap 5.

## Architecture

- `src/pages/*` — page modules with co-located `.html`, `.js`, and `.css` files (loaded via `?raw` template imports)
- `src/components/*` — reusable UI components (`navbar`, `filter-bar`, `square-menu`, `stage-table`)
- `src/models/` — data models and state management (`stageStore.ts`)
- `src/services/` — data and media access (`stagesService.js`, `mediaService.js`)
- `src/router.js`, `src/routes.js` — hash-based routing
- `tests/` — mirrored `*.spec.js` / `*.spec.ts` test tree matching `src/`

## Data

Source JSON data lives in `public/data/`:

- `public/data/stages.json`
- `public/data/ultimate_obby2.json`
- `public/data/trivia.json`

## Development & Utilities

- Start dev server: `npm run dev`
- Run tests: `npx vitest`
- Directory listing (with exclusions): `tree-list.bat`