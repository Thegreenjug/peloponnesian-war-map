/**
 * The Peloponnesian War - Interactive Map Application
 */

(function() {
    'use strict';

    const DATA = typeof WAR_DATA !== 'undefined' ? WAR_DATA : null;
    const EVENT_TYPES = ['battle', 'siege', 'political', 'expedition'];
    const FACTIONS = ['athens', 'sparta', 'persia', 'neutral'];
    const FACTION_COLORS = {
        athens: '#2f80c8',
        sparta: '#ad3f35',
        persia: '#d19a2a',
        neutral: '#7b827f'
    };
    const EVENT_ICONS = {
        battle: '⚔',
        siege: '▣',
        political: '§',
        expedition: '➜'
    };

    function showFatalError(missing) {
        const alert = document.getElementById('dependency-alert');
        const list = missing.map(item => `<li>${escapeHtml(item)}</li>`).join('');

        if (alert) {
            alert.hidden = false;
            alert.innerHTML = `
                <h2>Map could not start</h2>
                <p>Missing required file or library:</p>
                <ul>${list}</ul>
                <p>Run from a local web server and make sure the local vendor files are present.</p>
            `;
        }

        console.error('Peloponnesian War Map startup failed:', missing);
    }

    const missingDependencies = [];
    if (!DATA) missingDependencies.push('events.js did not load');
    if (typeof L === 'undefined') missingDependencies.push('Leaflet did not load');
    if (typeof noUiSlider === 'undefined') missingDependencies.push('noUiSlider did not load');

    if (missingDependencies.length > 0) {
        showFatalError(missingDependencies);
        return;
    }

    // ============================================
    // Application State
    // ============================================
    const state = {
        map: null,
        markers: [],
        cityMarkers: [],
        routeLayers: [],
        territoryLayers: [],
        currentYearRange: [DATA.startYear, DATA.endYear],
        visibleEvents: [],
        searchQuery: '',
        filters: {
            factions: FACTIONS.slice(),
            types: EVENT_TYPES.slice()
        },
        isPlaying: false,
        playInterval: null,
        selectedEvent: null,
        showRoutes: false,
        showTerritories: false,
        nameMode: 'ancient' // 'ancient', 'modern', or 'greek'
    };

    // ============================================
    // Utility Functions
    // ============================================

    function formatYear(year) {
        return Math.abs(year) + ' BC';
    }

    function getById(id) {
        return document.getElementById(id);
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        }[char]));
    }

    function normalizeText(value) {
        return String(value ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function compareEvents(a, b) {
        if (a.year !== b.year) return a.year - b.year;
        return (a.month || 0) - (b.month || 0);
    }

    function getPhaseName(event) {
        const phase = DATA.phases.find(item => item.id === event.phase);
        return phase ? phase.name : 'Unknown phase';
    }

    function eventMatchesSearch(event) {
        const query = normalizeText(state.searchQuery);
        if (!query) return true;

        const figures = (event.figures || []).map(figure => figure.name).join(' ');
        const searchableText = [
            event.name,
            event.date,
            event.location,
            event.modernLocation,
            event.description,
            event.outcome,
            event.significance,
            figures
        ].join(' ');

        return normalizeText(searchableText).includes(query);
    }

    function getPhaseForYear(year) {
        for (const phase of DATA.phases) {
            if (year >= phase.start && year <= phase.end) {
                return phase;
            }
        }
        return null;
    }

    function getEventIcon(type) {
        if (EVENT_ICONS[type]) return EVENT_ICONS[type];
        const icons = {
            battle: '⚔️',
            siege: '🏰',
            political: '📜',
            expedition: '⛵'
        };
        return icons[type] || '📍';
    }

    // ============================================
    // Map Initialization
    // ============================================

    function initMap() {
        // Create map centered on the Aegean
        state.map = L.map('map', {
            center: [38.5, 24.5],
            zoom: 6,
            minZoom: 4,
            maxZoom: 12,
            zoomControl: false
        });

        L.control.zoom({
            position: 'bottomright'
        }).addTo(state.map);

        // Use a clean, muted basemap suitable for historical overlays
        // Stamen Terrain is good for ancient world context
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri &mdash; Source: US National Park Service',
            maxZoom: 8
        }).addTo(state.map);

        // Add a fallback tile layer for higher zoom levels
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri',
            minZoom: 9,
            maxZoom: 13
        }).addTo(state.map);

        // Add city markers (always visible)
        addCityMarkers();

        // Add event markers
        addEventMarkers();
    }

    // ============================================
    // City Markers
    // ============================================

    function addCityMarkers() {
        DATA.cities.forEach(city => {
            const cityName = escapeHtml(city.name);
            const cityDescription = escapeHtml(city.description);
            const modernLocation = escapeHtml(city.modernLocation || '');
            const marker = L.circleMarker(city.coords, {
                radius: 6,
                fillColor: getFactionColor(city.faction),
                color: '#fff',
                weight: 1,
                opacity: 0.8,
                fillOpacity: 0.6,
                className: 'city-marker'
            });

            marker.bindTooltip(cityName, {
                permanent: false,
                direction: 'top',
                offset: [0, -8]
            });

            marker.bindPopup(`
                <div class="popup-content">
                    <div class="popup-title">${cityName}</div>
                    <p class="popup-copy">${cityDescription}</p>
                    ${modernLocation ? `<p class="popup-meta">${modernLocation}</p>` : ''}
                </div>
            `);

            marker.addTo(state.map);
            state.cityMarkers.push(marker);
        });
    }

    // ============================================
    // Event Markers
    // ============================================

    function getFactionColor(faction) {
        return FACTION_COLORS[faction] || FACTION_COLORS.neutral;
    }

    function assignMarkerOffsets() {
        const buckets = new Map();

        DATA.events.forEach(event => {
            const key = event.coords.join(',');
            if (!buckets.has(key)) buckets.set(key, []);
            buckets.get(key).push(event);
        });

        buckets.forEach(eventsAtLocation => {
            eventsAtLocation.sort(compareEvents).forEach((event, index) => {
                event.displayCoords = offsetCoords(event.coords, index, eventsAtLocation.length);
            });
        });
    }

    function offsetCoords(coords, index, total) {
        if (total <= 1) return coords;

        const angle = (Math.PI * 2 * index) / total;
        const ring = Math.floor(index / 8);
        const radius = 0.035 + ring * 0.018;

        return [
            coords[0] + Math.sin(angle) * radius,
            coords[1] + Math.cos(angle) * radius
        ];
    }

    function createEventMarker(event) {
        const safeName = escapeHtml(event.name);
        const safeDate = escapeHtml(event.date);
        const icon = L.divIcon({
            className: 'custom-marker',
            html: `<div class="event-marker ${event.faction} type-${event.type}" title="${safeName}" aria-label="${safeName}">
                ${getEventIcon(event.type)}
            </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });

        const marker = L.marker(event.displayCoords || event.coords, { icon: icon });

        // Tooltip on hover
        marker.bindTooltip(`
            <div class="popup-title">${safeName}</div>
            <div class="popup-year">${safeDate}</div>
        `, {
            direction: 'top',
            offset: [0, -16]
        });

        // Click handler
        marker.on('click', () => showEventDetails(event));

        // Store reference to event data
        marker.eventData = event;

        return marker;
    }

    function addEventMarkers() {
        assignMarkerOffsets();

        DATA.events.forEach(event => {
            const marker = createEventMarker(event);
            state.markers.push(marker);
        });

        // Initial render
        updateVisibleMarkers();
    }

    function updateVisibleMarkers() {
        const [startYear, endYear] = state.currentYearRange;
        const visibleEvents = [];

        state.markers.forEach(marker => {
            const event = marker.eventData;
            const yearMatch = event.year >= startYear && event.year <= endYear;
            const factionMatch = state.filters.factions.includes(event.faction);
            const typeMatch = state.filters.types.includes(event.type);
            const searchMatch = eventMatchesSearch(event);

            if (yearMatch && factionMatch && typeMatch && searchMatch) {
                visibleEvents.push(event);
                if (!state.map.hasLayer(marker)) {
                    marker.addTo(state.map);
                }
            } else {
                if (state.map.hasLayer(marker)) {
                    state.map.removeLayer(marker);
                }
            }
        });

        state.visibleEvents = visibleEvents.sort(compareEvents);
        renderEventList();
        updateStats();

        if (state.showRoutes) {
            showRoutes();
        }
    }

    function renderEventList() {
        const list = getById('event-list');
        const count = getById('visible-count');
        if (!list) return;

        if (count) {
            count.textContent = state.visibleEvents.length;
        }

        if (state.visibleEvents.length === 0) {
            list.innerHTML = '<p class="empty-state">No matching events</p>';
            return;
        }

        list.innerHTML = state.visibleEvents.map(event => {
            const isSelected = state.selectedEvent && state.selectedEvent.id === event.id;
            return `
                <button class="event-list-item ${isSelected ? 'selected' : ''}" data-event-id="${escapeHtml(event.id)}">
                    <span class="event-list-year">${formatYear(event.year)}</span>
                    <span class="event-list-main">
                        <strong>${escapeHtml(event.name)}</strong>
                        <span>${escapeHtml(event.location)} - ${escapeHtml(getPhaseName(event))}</span>
                    </span>
                </button>
            `;
        }).join('');
    }

    function updateStats() {
        const eventCount = getById('event-count');
        const cityCount = getById('city-count');
        const routeCount = getById('route-count');
        const searchClear = getById('clear-search-btn');

        if (eventCount) {
            eventCount.textContent = `${state.visibleEvents.length}/${DATA.events.length}`;
        }
        if (cityCount) {
            cityCount.textContent = DATA.cities.length;
        }
        if (routeCount) {
            routeCount.textContent = DATA.routes ? DATA.routes.length : 0;
        }
        if (searchClear) {
            searchClear.hidden = state.searchQuery.length === 0;
        }
    }

    function getVisibleRoutes() {
        if (!DATA.routes) return [];

        const [startYear, endYear] = state.currentYearRange;
        return DATA.routes.filter(route => route.year >= startYear && route.year <= endYear);
    }

    // ============================================
    // Info Panel
    // ============================================

    function showEventDetails(event) {
        state.selectedEvent = event;
        const panel = getById('info-panel');
        const content = getById('info-content');

        const figuresHtml = event.figures && event.figures.length > 0
            ? `<div class="event-figures">
                <h4>Key Figures</h4>
                <div class="figure-list">
                    ${event.figures.map(f =>
                        `<span class="figure-tag ${escapeHtml(f.faction)}">${escapeHtml(f.name)}</span>`
                    ).join('')}
                </div>
               </div>`
            : '';

        content.innerHTML = `
            <h2>${escapeHtml(event.name)}</h2>
            <div class="event-date">${escapeHtml(event.date)}</div>
            <span class="event-phase phase-${event.phase}">
                ${escapeHtml(getPhaseName(event))}
            </span>
            <p class="event-description">${escapeHtml(event.description)}</p>
            ${event.outcome ? `<p class="event-description"><strong>Outcome:</strong> ${escapeHtml(event.outcome)}</p>` : ''}
            ${event.significance ? `<p class="event-description"><strong>Significance:</strong> ${escapeHtml(event.significance)}</p>` : ''}
            ${figuresHtml}
            <p style="font-size: 0.75rem; color: #666; margin-top: 10px;">
                📍 ${event.location} (modern: ${event.modernLocation})
            </p>
        `;

        panel.classList.add('active');

        // Highlight marker
        highlightEventMarker(event);

        // Pan map to event
        state.map.panTo(event.coords);
        renderEventList();
    }

    function highlightEventMarker(event) {
        state.markers.forEach(marker => {
            const el = marker.getElement();
            if (el) {
                const markerDiv = el.querySelector('.event-marker');
                if (markerDiv) {
                    if (marker.eventData.id === event.id) {
                        markerDiv.classList.add('highlighted');
                    } else {
                        markerDiv.classList.remove('highlighted');
                    }
                }
            }
        });
    }

    function closeInfoPanel() {
        getById('info-panel').classList.remove('active');
        state.selectedEvent = null;

        // Remove highlights
        state.markers.forEach(marker => {
            const el = marker.getElement();
            if (el) {
                const markerDiv = el.querySelector('.event-marker');
                if (markerDiv) {
                    markerDiv.classList.remove('highlighted');
                }
            }
        });

        renderEventList();
    }

    // ============================================
    // Timeline Slider
    // ============================================

    function initTimeline() {
        const slider = document.getElementById('timeline-slider');

        noUiSlider.create(slider, {
            start: [DATA.startYear, DATA.endYear],
            connect: true,
            range: {
                'min': DATA.startYear,
                'max': DATA.endYear
            },
            step: 1,
            tooltips: [
                { to: value => formatYear(Math.round(value)) },
                { to: value => formatYear(Math.round(value)) }
            ]
        });

        slider.noUiSlider.on('update', (values) => {
            const start = Math.round(values[0]);
            const end = Math.round(values[1]);

            state.currentYearRange = [start, end];

            document.getElementById('start-year').textContent = formatYear(start);
            document.getElementById('end-year').textContent = formatYear(end);

            updatePhaseIndicator(start, end);
            updateVisibleMarkers();
        });
    }

    function updatePhaseIndicator(start, end) {
        const phaseLabels = document.querySelectorAll('#phase-labels span');
        const currentPhaseEl = document.getElementById('current-phase');

        let activePhases = [];

        DATA.phases.forEach((phase, index) => {
            const label = phaseLabels[index];
            const isActive = (start <= phase.end && end >= phase.start);

            if (isActive) {
                label.classList.add('active');
                activePhases.push(phase.name);
            } else {
                label.classList.remove('active');
            }
        });

        if (activePhases.length === DATA.phases.length) {
            currentPhaseEl.textContent = 'All Phases';
        } else if (activePhases.length === 1) {
            currentPhaseEl.textContent = activePhases[0];
        } else if (activePhases.length > 1) {
            currentPhaseEl.textContent = `${activePhases[0]} – ${activePhases[activePhases.length - 1]}`;
        } else {
            currentPhaseEl.textContent = 'No Events';
        }
    }

    // ============================================
    // Playback Controls
    // ============================================

    function initPlaybackControls() {
        const playBtn = document.getElementById('play-btn');
        const resetBtn = document.getElementById('reset-btn');

        playBtn.addEventListener('click', togglePlayback);
        resetBtn.addEventListener('click', resetTimeline);
    }

    function togglePlayback() {
        const playBtn = document.getElementById('play-btn');

        if (state.isPlaying) {
            stopPlayback();
            playBtn.textContent = '▶';
        } else {
            startPlayback();
            playBtn.textContent = '⏸';
        }
    }

    function startPlayback() {
        state.isPlaying = true;
        const slider = document.getElementById('timeline-slider');

        // Start from beginning if at end
        let currentYear = state.currentYearRange[0];
        if (currentYear >= DATA.endYear - 1) {
            currentYear = DATA.startYear;
        }

        state.playInterval = setInterval(() => {
            currentYear += 1;

            if (currentYear > DATA.endYear) {
                stopPlayback();
                document.getElementById('play-btn').textContent = '▶';
                return;
            }

            slider.noUiSlider.set([DATA.startYear, currentYear]);
        }, 500); // 500ms per year
    }

    function stopPlayback() {
        state.isPlaying = false;
        if (state.playInterval) {
            clearInterval(state.playInterval);
            state.playInterval = null;
        }
    }

    function resetTimeline() {
        stopPlayback();
        document.getElementById('play-btn').textContent = '▶';

        const slider = document.getElementById('timeline-slider');
        slider.noUiSlider.set([DATA.startYear, DATA.endYear]);
    }

    // ============================================
    // Legend Filters
    // ============================================

    function initLegendFilters() {
        // Faction filters
        document.querySelectorAll('[data-faction]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const faction = e.target.dataset.faction;

                if (e.target.checked) {
                    if (!state.filters.factions.includes(faction)) {
                        state.filters.factions.push(faction);
                    }
                } else {
                    state.filters.factions = state.filters.factions.filter(f => f !== faction);
                }

                updateVisibleMarkers();
            });
        });

        // Type filters
        document.querySelectorAll('[data-type]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const type = e.target.dataset.type;

                if (e.target.checked) {
                    if (!state.filters.types.includes(type)) {
                        state.filters.types.push(type);
                    }
                } else {
                    state.filters.types = state.filters.types.filter(t => t !== type);
                }

                updateVisibleMarkers();
            });
        });

        // Territory toggle
        const territoryToggle = document.getElementById('toggle-territories');
        if (territoryToggle) {
            territoryToggle.addEventListener('change', (e) => {
                state.showTerritories = e.target.checked;
                if (state.showTerritories) {
                    showTerritories();
                } else {
                    hideTerritories();
                }
            });
        }

        // Routes toggle
        const routesToggle = document.getElementById('toggle-routes');
        if (routesToggle) {
            routesToggle.addEventListener('change', (e) => {
                state.showRoutes = e.target.checked;
                if (state.showRoutes) {
                    showRoutes();
                } else {
                    hideRoutes();
                }
            });
        }

        // Place name toggle buttons
        document.querySelectorAll('.name-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mode = e.target.dataset.names;
                setNameMode(mode);
            });
        });
    }

    function initToolbarControls() {
        const searchInput = getById('event-search');
        const clearSearchBtn = getById('clear-search-btn');
        const clearFiltersBtn = getById('clear-filters-btn');
        const fitVisibleBtn = getById('fit-visible-btn');
        const eventList = getById('event-list');

        if (searchInput) {
            searchInput.addEventListener('input', event => {
                state.searchQuery = event.target.value.trim();
                updateVisibleMarkers();
            });
        }

        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', () => {
                state.searchQuery = '';
                if (searchInput) searchInput.value = '';
                updateVisibleMarkers();
            });
        }

        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', clearAllFilters);
        }

        if (fitVisibleBtn) {
            fitVisibleBtn.addEventListener('click', fitVisibleEvents);
        }

        if (eventList) {
            eventList.addEventListener('click', event => {
                const item = event.target.closest('[data-event-id]');
                if (!item) return;

                const selected = DATA.events.find(warEvent => warEvent.id === item.dataset.eventId);
                if (selected) {
                    showEventDetails(selected);
                }
            });
        }
    }

    function clearAllFilters() {
        state.filters.factions = FACTIONS.slice();
        state.filters.types = EVENT_TYPES.slice();
        state.searchQuery = '';

        document.querySelectorAll('[data-faction], [data-type]').forEach(checkbox => {
            checkbox.checked = true;
        });

        const searchInput = getById('event-search');
        if (searchInput) searchInput.value = '';

        const slider = getById('timeline-slider');
        if (slider && slider.noUiSlider) {
            slider.noUiSlider.set([DATA.startYear, DATA.endYear]);
        } else {
            state.currentYearRange = [DATA.startYear, DATA.endYear];
            updateVisibleMarkers();
        }
    }

    function fitVisibleEvents() {
        if (state.visibleEvents.length === 0) return;

        const coords = state.visibleEvents.map(event => event.displayCoords || event.coords);

        if (coords.length === 1) {
            state.map.setView(coords[0], 8);
            return;
        }

        state.map.fitBounds(L.latLngBounds(coords), {
            paddingTopLeft: [280, 80],
            paddingBottomRight: [400, 180],
            maxZoom: 8
        });
    }

    // ============================================
    // Place Name Toggle
    // ============================================

    function setNameMode(mode) {
        state.nameMode = mode;

        // Update button states
        document.querySelectorAll('.name-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.names === mode);
        });

        // Update city marker tooltips
        updateCityNames();
    }

    function getCityDisplayName(city) {
        const placeData = DATA.placeNames[city.id];
        if (!placeData) return city.name;

        switch (state.nameMode) {
            case 'modern':
                return placeData.modern || city.name;
            case 'greek':
                return placeData.greek || city.name;
            case 'ancient':
            default:
                return placeData.ancient || city.name;
        }
    }

    function updateCityNames() {
        state.cityMarkers.forEach((marker, index) => {
            const city = DATA.cities[index];
            const displayName = getCityDisplayName(city);
            const safeDisplayName = escapeHtml(displayName);
            const safeDescription = escapeHtml(city.description);

            // Update tooltip
            marker.unbindTooltip();
            marker.bindTooltip(safeDisplayName, {
                permanent: false,
                direction: 'top',
                offset: [0, -8]
            });

            // Update popup with all name variants
            const placeData = DATA.placeNames[city.id];
            const namesHtml = placeData
                ? `<p class="popup-meta">
                    Ancient: ${escapeHtml(placeData.ancient)}<br>
                    Modern: ${escapeHtml(placeData.modern)}<br>
                    Greek: ${escapeHtml(placeData.greek)}
                   </p>`
                : '';

            marker.unbindPopup();
            marker.bindPopup(`
                <div class="popup-content">
                    <div class="popup-title">${safeDisplayName}</div>
                    <p class="popup-copy">${safeDescription}</p>
                    ${namesHtml}
                </div>
            `);
        });
    }

    // ============================================
    // Military Routes
    // ============================================

    function showRoutes() {
        if (!DATA.routes) return;

        hideRoutes();

        getVisibleRoutes().forEach(route => {
            const coords = route.waypoints.map(wp => wp.coords);

            // Create animated polyline
            const polyline = L.polyline(coords, {
                color: getFactionColor(route.faction),
                weight: 3,
                opacity: 0.8,
                dashArray: '8, 4',
                className: `route-line ${route.faction}`
            });

            // Add popup with route info
            polyline.bindPopup(`
                <div class="route-popup">
                    <h4>${escapeHtml(route.name)}</h4>
                    <p>${escapeHtml(route.description)}</p>
                    <p style="font-size: 0.75rem; color: #888;">
                        ${formatYear(route.year)} • ${route.type === 'naval' ? '⛵ Naval' : '🚶 Land'}
                    </p>
                </div>
            `);

            polyline.addTo(state.map);
            state.routeLayers.push(polyline);

            // Add waypoint markers
            route.waypoints.forEach(wp => {
                const isEndpoint = wp.type === 'start' || wp.type === 'end';
                const isStop = wp.type === 'stop';

                const marker = L.circleMarker(wp.coords, {
                    radius: isEndpoint ? 6 : (isStop ? 5 : 4),
                    fillColor: isEndpoint ? '#e94560' : (isStop ? getFactionColor(route.faction) : '#fff'),
                    color: '#fff',
                    weight: 2,
                    opacity: 0.9,
                    fillOpacity: 0.9
                });

                marker.bindTooltip(escapeHtml(wp.name), {
                    permanent: false,
                    direction: 'top',
                    offset: [0, -8]
                });

                marker.addTo(state.map);
                state.routeLayers.push(marker);
            });
        });

        // Animate the route lines
        animateRoutes();
    }

    function hideRoutes() {
        state.routeLayers.forEach(layer => {
            if (state.map.hasLayer(layer)) {
                state.map.removeLayer(layer);
            }
        });
        state.routeLayers = [];
    }

    function animateRoutes() {
        // Add CSS animation for route flow
        const styleSheet = document.styleSheets[0];
        try {
            // Check if animation already exists
            let hasAnimation = false;
            for (let i = 0; i < styleSheet.cssRules.length; i++) {
                if (styleSheet.cssRules[i].name === 'dash') {
                    hasAnimation = true;
                    break;
                }
            }
            if (!hasAnimation) {
                styleSheet.insertRule(`
                    @keyframes dash {
                        to { stroke-dashoffset: -12; }
                    }
                `, styleSheet.cssRules.length);
            }
        } catch (e) {
            // Silently fail if CSS manipulation doesn't work
        }

        // Apply animation to SVG paths
        setTimeout(() => {
            document.querySelectorAll('.route-line').forEach(el => {
                const path = el.querySelector('path') || el;
                if (path.style) {
                    path.style.animation = 'dash 0.5s linear infinite';
                }
            });
        }, 100);
    }

    // ============================================
    // Alliance Territories
    // ============================================

    function showTerritories() {
        if (!DATA.alliances) return;

        hideTerritories();

        Object.values(DATA.alliances).forEach(alliance => {
            // Draw territory polygons
            if (alliance.territories) {
                alliance.territories.forEach(territory => {
                    const polygon = L.polygon(territory.polygon, {
                        color: alliance.color,
                        fillColor: alliance.color,
                        fillOpacity: 0.15,
                        weight: 2,
                        dashArray: '5, 5',
                        className: `territory-overlay ${alliance.faction}`
                    });

                    polygon.bindTooltip(`${escapeHtml(alliance.name)}<br><em>${escapeHtml(territory.name)}</em>`, {
                        sticky: true
                    });

                    polygon.bindPopup(`
                        <div class="popup-content">
                            <div class="popup-title">${escapeHtml(alliance.name)}</div>
                            <p class="popup-copy">${escapeHtml(territory.name)} (${escapeHtml(territory.type)})</p>
                            <p class="popup-meta">${escapeHtml(alliance.description)}</p>
                        </div>
                    `);

                    polygon.addTo(state.map);
                    state.territoryLayers.push(polygon);
                });
            }

            // Add key member markers with dashed circles
            if (alliance.keyMembers) {
                alliance.keyMembers.forEach(member => {
                    const marker = L.circleMarker(member.coords, {
                        radius: member.role === 'hegemon' ? 12 : 8,
                        fillColor: 'transparent',
                        color: alliance.color,
                        weight: 2,
                        opacity: 0.7,
                        dashArray: member.role === 'hegemon' ? null : '4, 4'
                    });

                    marker.bindTooltip(`${escapeHtml(member.name)} (${escapeHtml(member.role)})`, {
                        permanent: false,
                        direction: 'top'
                    });

                    marker.addTo(state.map);
                    state.territoryLayers.push(marker);
                });
            }
        });
    }

    function hideTerritories() {
        state.territoryLayers.forEach(layer => {
            if (state.map.hasLayer(layer)) {
                state.map.removeLayer(layer);
            }
        });
        state.territoryLayers = [];
    }

    // ============================================
    // Event Listeners
    // ============================================

    function initEventListeners() {
        // Close info panel
        getById('close-panel').addEventListener('click', closeInfoPanel);

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeInfoPanel();
            }
            if (e.key === ' ' && !e.target.matches('input, textarea, button')) {
                e.preventDefault();
                togglePlayback();
            }
        });
    }

    function validateData() {
        const issues = [];
        const eventIds = new Set();
        const phaseIds = new Set(DATA.phases.map(phase => phase.id));

        DATA.events.forEach(event => {
            if (!event.id) issues.push('Event missing id');
            if (eventIds.has(event.id)) issues.push(`Duplicate event id: ${event.id}`);
            eventIds.add(event.id);

            if (!event.name) issues.push(`Event missing name: ${event.id}`);
            if (!Array.isArray(event.coords) || event.coords.length !== 2) {
                issues.push(`Bad coordinates: ${event.id}`);
            }
            if (!phaseIds.has(event.phase)) issues.push(`Unknown phase: ${event.id}`);
            if (!FACTIONS.includes(event.faction)) issues.push(`Unknown faction: ${event.id}`);
            if (!EVENT_TYPES.includes(event.type)) issues.push(`Unknown type: ${event.id}`);
            if (event.year < DATA.startYear || event.year > DATA.endYear) {
                issues.push(`Year outside timeline: ${event.id}`);
            }
        });

        DATA.cities.forEach(city => {
            if (!city.id) issues.push('City missing id');
            if (!Array.isArray(city.coords) || city.coords.length !== 2) {
                issues.push(`Bad city coordinates: ${city.id || city.name}`);
            }
            if (!FACTIONS.includes(city.faction)) {
                issues.push(`Unknown city faction: ${city.id || city.name}`);
            }
        });

        return issues;
    }

    function reportDataHealth() {
        const issues = validateData();
        const status = getById('data-status');

        if (status) {
            status.textContent = issues.length ? `${issues.length} data warnings` : 'Data OK';
            status.classList.toggle('warning', issues.length > 0);
        }

        if (issues.length > 0) {
            console.warn('Peloponnesian War data warnings:', issues);
        }
    }

    // ============================================
    // Initialize Application
    // ============================================

    function init() {
        reportDataHealth();
        initMap();
        initTimeline();
        initPlaybackControls();
        initLegendFilters();
        initToolbarControls();
        initEventListeners();

        console.log('Peloponnesian War Map initialized');
        console.log(`Loaded ${DATA.events.length} events, ${DATA.cities.length} cities, and ${DATA.routes ? DATA.routes.length : 0} routes`);
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
