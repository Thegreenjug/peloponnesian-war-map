# The Peloponnesian War Interactive Map

A static Leaflet timeline map for major events of the Peloponnesian War, 431-404 BC.

No build step is required. The app is plain HTML, CSS, and JavaScript. Leaflet and noUiSlider are vendored under `vendor/` so the page does not depend on CDN availability at runtime.

## Run It

### Easiest on Windows

```powershell
powershell -ExecutionPolicy Bypass -File .\start-map.ps1
```

The script starts a local server on the first free port from `8000` to `8010`, opens the browser, and prints the process id so you can stop it later.

### Optional npm shortcut

```powershell
npm start
```

This runs the same PowerShell launcher. It does not install dependencies.

### Manual fallback

```powershell
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

Opening `index.html` directly may work, but the local server path is more reliable.

## Check It

```powershell
npm test
```

or:

```powershell
node smoke-test.js
```

If PowerShell blocks `npm.ps1`, run:

```powershell
npm.cmd test
```

The smoke test validates the data shape, duplicate event IDs, coordinates, event types, factions, routes, and required HTML hooks.

## Modify It

- `events.js` is the data model: events, cities, routes, alliances, and place names.
- `app.js` is the interaction layer: filters, timeline, search, popups, and map overlays.
- `styles.css` is the visual system: colors, panels, header, timeline, responsive layout.
- `index.html` is the app shell and DOM hooks.

### Add an event

Add an object to `WAR_DATA.events` in `events.js`:

```javascript
{
    id: "unique-event-id",
    name: "Event Name",
    date: "425 BC",
    year: -425,
    month: 7,
    phase: 1,
    type: "battle",
    coords: [36.9333, 21.6667],
    location: "Ancient location",
    modernLocation: "Modern location",
    faction: "athens",
    outcome: "Short outcome",
    description: "Full description.",
    figures: [
        { name: "Person", faction: "athens" }
    ],
    significance: "Why it matters."
}
```

Valid `type` values are `battle`, `siege`, `political`, and `expedition`.

Valid `faction` values are `athens`, `sparta`, `persia`, and `neutral`.

### Add a city

Add an object to `WAR_DATA.cities`:

```javascript
{
    id: "city-id",
    name: "City Name",
    coords: [37.9838, 23.7275],
    faction: "athens",
    description: "Short description."
}
```

If you want it to support Ancient, Modern, and Greek place-name modes, add the same `id` to `WAR_DATA.placeNames`.

## Troubleshooting

- Blank map: run through `start-map.ps1` instead of opening the file directly.
- PowerShell blocks npm: use `npm.cmd test` or `npm.cmd start`.
- Missing controls: run `node smoke-test.js` and make sure the `vendor/` folder is present.
- Missing map tiles: check the internet connection, because the physical map tiles are loaded from Esri.
- New data does not show: run `node smoke-test.js` and check the browser console.
- Markers overlap: the app now offsets same-location events slightly so they remain clickable.

## Sources

Event data is based on Donald Kagan's *The Peloponnesian War*, Thucydides' *History of the Peloponnesian War*, and supporting encyclopedia references.
