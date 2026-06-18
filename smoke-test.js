const fs = require('fs');
const path = require('path');
const data = require('./events.js');

const root = __dirname;
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

let failures = 0;

function check(condition, message) {
    if (!condition) {
        failures += 1;
        console.error(`FAIL: ${message}`);
    }
}

function checkCoords(coords, label) {
    check(Array.isArray(coords) && coords.length === 2, `${label} has [lat, lng] coordinates`);
    if (Array.isArray(coords) && coords.length === 2) {
        check(Number.isFinite(coords[0]) && Number.isFinite(coords[1]), `${label} coordinates are numbers`);
    }
}

check(Array.isArray(data.events), 'events array exists');
check(Array.isArray(data.cities), 'cities array exists');
check(Array.isArray(data.routes), 'routes array exists');
check(data.alliances && typeof data.alliances === 'object', 'alliances object exists');
check(data.startYear < data.endYear, 'timeline years are ordered');

const eventIds = new Set();
const phases = new Set(data.phases.map(phase => phase.id));
const factions = new Set(['athens', 'sparta', 'persia', 'neutral']);
const eventTypes = new Set(['battle', 'siege', 'political', 'expedition']);

for (const event of data.events) {
    check(event.id, 'event has id');
    check(!eventIds.has(event.id), `event id is unique: ${event.id}`);
    eventIds.add(event.id);
    check(event.name, `event has name: ${event.id}`);
    check(event.year >= data.startYear && event.year <= data.endYear, `event year in timeline: ${event.id}`);
    check(phases.has(event.phase), `event phase is valid: ${event.id}`);
    check(factions.has(event.faction), `event faction is valid: ${event.id}`);
    check(eventTypes.has(event.type), `event type is valid: ${event.id}`);
    checkCoords(event.coords, `event ${event.id}`);
}

for (const city of data.cities) {
    check(city.id, 'city has id');
    check(city.name, `city has name: ${city.id}`);
    check(factions.has(city.faction), `city faction is valid: ${city.id}`);
    checkCoords(city.coords, `city ${city.id}`);
}

for (const route of data.routes) {
    check(route.id, 'route has id');
    check(route.name, `route has name: ${route.id}`);
    check(Array.isArray(route.waypoints) && route.waypoints.length >= 2, `route has at least two waypoints: ${route.id}`);
    for (const waypoint of route.waypoints || []) {
        checkCoords(waypoint.coords, `route ${route.id} waypoint ${waypoint.name}`);
    }
}

for (const required of [
    'events.js',
    'app.js',
    'vendor/leaflet/leaflet.css',
    'vendor/leaflet/leaflet.js',
    'vendor/nouislider/nouislider.min.css',
    'vendor/nouislider/nouislider.min.js',
    'timeline-slider',
    'event-search',
    'event-list',
    'dependency-alert'
]) {
    check(html.includes(required), `index.html references ${required}`);
}

for (const vendorFile of [
    'vendor/leaflet/leaflet.css',
    'vendor/leaflet/leaflet.js',
    'vendor/leaflet/images/marker-icon.png',
    'vendor/leaflet/images/marker-icon-2x.png',
    'vendor/leaflet/images/marker-shadow.png',
    'vendor/leaflet/images/layers.png',
    'vendor/leaflet/images/layers-2x.png',
    'vendor/nouislider/nouislider.min.css',
    'vendor/nouislider/nouislider.min.js'
]) {
    check(fs.existsSync(path.join(root, vendorFile)), `${vendorFile} exists`);
}

if (failures > 0) {
    console.error(`Smoke test failed with ${failures} issue(s).`);
    process.exit(1);
}

console.log(`Smoke test passed: ${data.events.length} events, ${data.cities.length} cities, ${data.routes.length} routes.`);
