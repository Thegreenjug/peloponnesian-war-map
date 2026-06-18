# CLAUDE.md

Guidance for AI coding assistants working on this repository.

## Project

Static interactive timeline map of the Peloponnesian War, 431-404 BC.

The app uses plain HTML, CSS, and JavaScript. There is no build step.

## Run

```powershell
powershell -ExecutionPolicy Bypass -File .\start-map.ps1
```

or:

```powershell
python -m http.server 8000
```

Then open `http://127.0.0.1:8000/`.

Direct `index.html` loading also works for basic use because Leaflet and noUiSlider are vendored locally.

## Test

```powershell
node smoke-test.js
```

or:

```powershell
npm.cmd test
```

## Files

- `index.html`: app shell and DOM hooks
- `styles.css`: responsive visual system
- `app.js`: map, filters, search, timeline, overlays, event browser
- `events.js`: all historical data
- `vendor/`: local Leaflet and noUiSlider assets
- `smoke-test.js`: no-dependency data and HTML validation
- `start-map.ps1`: Windows local-server launcher

## Data Conventions

- BC years are negative integers, for example `-415` for 415 BC.
- Valid factions: `athens`, `sparta`, `persia`, `neutral`.
- Valid event types: `battle`, `siege`, `political`, `expedition`.
- Coordinates use Leaflet order: `[latitude, longitude]`.

After editing `events.js`, run `node smoke-test.js`.
