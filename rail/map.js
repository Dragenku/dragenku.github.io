// Japanese railway network explorer — Leaflet + GeoJSON
// Vibecoded with ChatGPT

const map = L.map("map", { preferCanvas: true }).setView([35.680833, 139.766944], 16);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }).addTo(map);

// EDIT THESE VALUES to control how railway lines, station geometry and labels scale with zoom.
// Values between zoom levels are interpolated automatically.
const MAP_ZOOM_APPEARANCE = {
    maxStationLabels: 500,
    minStationLabelZoom: 0,
    labelSizes: [
        { zoom: 0, fontSize: 6, paddingX: 2, paddingY: 1 },
        { zoom: 8, fontSize: 8, paddingX: 3, paddingY: 1 },
        { zoom: 16, fontSize: 12, paddingX: 6, paddingY: 3 },
        { zoom: 19, fontSize: 14, paddingX: 7, paddingY: 3 }
    ],
    trackWidths: [
        { zoom: 0, normal: 1, normalBorder: 2, selected: 2, selectedBorder: 3 },
        { zoom: 8, normal: 2.5, normalBorder: 3.8, selected: 4, selectedBorder: 5.5 },
        { zoom: 16, normal: 6, normalBorder: 9, selected: 8, selectedBorder: 11 },
        { zoom: 19, normal: 9, normalBorder: 13, selected: 12, selectedBorder: 16 }
    ],
    // Station GeoJSON geometry (outlines/fills and point markers).
    // `weight` controls polygon/line outlines; `radius` controls point markers.
    // Opacity values are configurable independently at each zoom level.
    stationGeometry: [
        { zoom: 0, weight: 1, radius: 1.5, opacity: 0.25, fillOpacity: 0.25, dimmedOpacity: 0.05, dimmedFillOpacity: 0.05 },
        { zoom: 8, weight: 2, radius: 3, opacity: 0.4, fillOpacity: 0.4, dimmedOpacity: 0.07, dimmedFillOpacity: 0.07 },
        { zoom: 16, weight: 7.5, radius: 5, opacity: 0.6, fillOpacity: 0.6, dimmedOpacity: 0.1, dimmedFillOpacity: 0.1 },
        { zoom: 19, weight: 9, radius: 6, opacity: 0.72, fillOpacity: 0.72, dimmedOpacity: 0.12, dimmedFillOpacity: 0.12 }
    ]
};

async function loadGeoJSON(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Could not load ${url}: ${response.status}`);
    return response.json();
}
function asFeatures(data) {
    if (data?.type === "FeatureCollection") return data.features || [];
    return data?.type === "Feature" ? [data] : [];
}
function textValue(value) { return value === null || value === undefined ? "" : String(value).trim(); }
function createPopup(feature) {
    const container = document.createElement("div");
    for (const [key, value] of Object.entries(feature.properties || {})) {
        if (value === null || value === undefined || value === "") continue;
        const row = document.createElement("div");
        const label = document.createElement("strong");
        label.textContent = `${key}: `;
        row.append(label, document.createTextNode(String(value)));
        container.appendChild(row);
    }
    return container;
}
function createTooltip(text) {
    const element = document.createElement("span");
    element.textContent = String(text);
    return element;
}
function getFeatureBounds(feature) {
    const bounds = L.latLngBounds([]);
    function collectCoordinates(coords) {
        if (!Array.isArray(coords)) return;
        if (typeof coords[0] === "number" && typeof coords[1] === "number") {
            bounds.extend([coords[1], coords[0]]);
            return;
        }
        coords.forEach(collectCoordinates);
    }
    function collectGeometry(geometry) {
        if (!geometry) return;
        if (geometry.type === "GeometryCollection") geometry.geometries.forEach(collectGeometry);
        else collectCoordinates(geometry.coordinates);
    }
    collectGeometry(feature.geometry);
    return bounds.isValid() ? bounds : null;
}
function getLineStrings(geometry, output = []) {
    if (!geometry) return output;
    if (geometry.type === "LineString") {
        if (Array.isArray(geometry.coordinates) && geometry.coordinates.length >= 2) output.push(geometry.coordinates);
    } else if (geometry.type === "MultiLineString") {
        (geometry.coordinates || []).forEach(line => { if (line.length >= 2) output.push(line); });
    } else if (geometry.type === "GeometryCollection") {
        (geometry.geometries || []).forEach(child => getLineStrings(child, output));
    }
    return output;
}
function distanceMeters(a, b) {
    const rad = Math.PI / 180, lat1 = a[1] * rad, lat2 = b[1] * rad;
    const dLat = (b[1] - a[1]) * rad, dLng = (b[0] - a[0]) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return 6371008.8 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(Math.max(0, 1 - h)));
}

async function initialiseMap() {
    try {
        const [tracks, stations] = await Promise.all([
            loadGeoJSON("rail/data/N02-25_RailroadSection.json"),
            loadGeoJSON("rail/data/N02-25_Station.json")
        ]);
        const trackFeatures = asFeatures(tracks), stationFeatures = asFeatures(stations);
        const routeConfig = window.ROUTE_COLOR_CONFIG || {};
        const configuredRoutes = routeConfig.routes || routeConfig.colors || {};
        const fallbackColor = routeConfig.fallbackColor || "#111111";
        const fallbackBorderColor = routeConfig.fallbackBorderColor || "#FFFFFF";
        const makeRouteKey = (lineName, operator) => JSON.stringify([textValue(lineName), textValue(operator)]);
        const routeCatalog = new Map();

        function ensureRoute(lineName, operator) {
            lineName = textValue(lineName);
            operator = textValue(operator);
            if (!lineName) return null;
            const key = makeRouteKey(lineName, operator);
            if (!routeCatalog.has(key)) routeCatalog.set(key, { key, name: lineName, operator, label: operator ? `${lineName} — ${operator}` : lineName });
            return routeCatalog.get(key);
        }

        trackFeatures.forEach(feature => ensureRoute(feature.properties?.N02_003, feature.properties?.N02_004));
        stationFeatures.forEach(feature => ensureRoute(feature.properties?.N02_003, feature.properties?.N02_004));
        const routeEntries = [...routeCatalog.values()].sort((a, b) => a.operator.localeCompare(b.operator, "ja") || a.name.localeCompare(b.name, "ja"));

        // Operator-first colour dictionary: routes[operator][lineName] = { color, borderColor }.
        function getConfiguredRouteStyle(route) {
            const isStyle = value => value && typeof value === "object" && ("color" in value || "borderColor" in value);
            const byOperator = route.operator ? configuredRoutes[route.operator] : null;
            const operatorThenLine = byOperator && typeof byOperator === "object" ? byOperator[route.name] : null;
            if (isStyle(operatorThenLine)) return operatorThenLine;
            const direct = configuredRoutes[route.key];
            if (isStyle(direct)) return direct;
            const byName = configuredRoutes[route.name];
            if (byName && typeof byName === "object") {
                const lineThenOperator = route.operator ? byName[route.operator] : null;
                if (isStyle(lineThenOperator)) return lineThenOperator;
                if (isStyle(byName)) return byName;
            }
            return {};
        }

        const routeStyles = new Map();
        routeEntries.forEach(route => {
            const custom = getConfiguredRouteStyle(route);
            routeStyles.set(route.key, { color: custom.color || fallbackColor, borderColor: custom.borderColor || fallbackBorderColor });
        });

        function getInterpolatedZoomValues(stops, zoom) {
            if (!stops?.length) return {};
            if (zoom <= stops[0].zoom) return { ...stops[0] };
            if (zoom >= stops[stops.length - 1].zoom) return { ...stops[stops.length - 1] };

            for (let i = 1; i < stops.length; i++) {
                const lower = stops[i - 1], upper = stops[i];
                if (zoom > upper.zoom) continue;
                const fraction = (zoom - lower.zoom) / (upper.zoom - lower.zoom);
                const values = { zoom };
                Object.keys(lower).forEach(key => {
                    if (key !== "zoom") values[key] = lower[key] + (upper[key] - lower[key]) * fraction;
                });
                return values;
            }
            return { ...stops[stops.length - 1] };
        }

        // Track ordering: stitch connected track segments, then spatially index path segments.
        function buildOrderedRoutePaths(lineStrings, snapToleranceMeters = 50) {
            const segments = lineStrings.map(coordinates => ({
                coordinates: coordinates.filter(point => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1])),
                used: false
            })).filter(segment => segment.coordinates.length >= 2);
            if (!segments.length) return [];

            const cellSize = 0.001, buckets = new Map();
            const bucketKey = (x, y) => `${x},${y}`;
            function addEndpoint(segmentIndex, endIndex, point) {
                const x = Math.floor(point[0] / cellSize), y = Math.floor(point[1] / cellSize), key = bucketKey(x, y);
                if (!buckets.has(key)) buckets.set(key, []);
                buckets.get(key).push({ segmentIndex, endIndex, point });
            }
            segments.forEach((segment, index) => {
                addEndpoint(index, 0, segment.coordinates[0]);
                addEndpoint(index, 1, segment.coordinates[segment.coordinates.length - 1]);
            });

            function nearestUnusedEndpoint(point) {
                const cx = Math.floor(point[0] / cellSize), cy = Math.floor(point[1] / cellSize);
                let best = null, bestDistance = snapToleranceMeters;
                for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
                    const candidates = buckets.get(bucketKey(cx + dx, cy + dy));
                    if (!candidates) continue;
                    for (const candidate of candidates) {
                        if (segments[candidate.segmentIndex].used) continue;
                        const distance = distanceMeters(point, candidate.point);
                        if (distance <= bestDistance) { bestDistance = distance; best = { ...candidate, distance }; }
                    }
                }
                return best;
            }

            function pathLength(coords) {
                let total = 0;
                for (let i = 1; i < coords.length; i++) total += distanceMeters(coords[i - 1], coords[i]);
                return total;
            }

            const paths = [];
            for (let seedIndex = 0; seedIndex < segments.length; seedIndex++) {
                if (segments[seedIndex].used) continue;
                const seed = segments[seedIndex].coordinates;
                segments[seedIndex].used = true;
                const leftChunks = [], rightChunks = [];
                let start = seed[0], end = seed[seed.length - 1], extended = true;

                while (extended) {
                    extended = false;
                    const endMatch = nearestUnusedEndpoint(end);
                    if (endMatch) {
                        const segment = segments[endMatch.segmentIndex];
                        segment.used = true;
                        let oriented = endMatch.endIndex === 0 ? segment.coordinates : segment.coordinates.slice().reverse();
                        if (endMatch.distance < 1) oriented = oriented.slice(1);
                        if (oriented.length) { rightChunks.push(oriented); end = oriented[oriented.length - 1]; extended = true; }
                    }
                    const startMatch = nearestUnusedEndpoint(start);
                    if (startMatch) {
                        const segment = segments[startMatch.segmentIndex];
                        segment.used = true;
                        let oriented = startMatch.endIndex === 0 ? segment.coordinates.slice().reverse() : segment.coordinates;
                        if (startMatch.distance < 1) oriented = oriented.slice(0, -1);
                        if (oriented.length) { leftChunks.push(oriented); start = oriented[0]; extended = true; }
                    }
                }

                const path = [];
                for (let i = leftChunks.length - 1; i >= 0; i--) for (const point of leftChunks[i]) path.push(point);
                for (const point of seed) path.push(point);
                for (const chunk of rightChunks) for (const point of chunk) path.push(point);
                paths.push({ coordinates: path, length: pathLength(path) });
            }
            return paths;
        }

        // Build an index of track segments in geographic grid cells. Station projection
        // checks nearby segments only, instead of scanning every vertex on the route.
        const PATH_INDEX_CELL_DEGREES = 0.005;
        function buildPathSegmentIndex(paths) {
            const buckets = new Map(), longSegments = [];
            const cell = PATH_INDEX_CELL_DEGREES;
            let segmentId = 0;
            const keyFor = (x, y) => `${x},${y}`;
            paths.forEach((path, pathIndex) => {
                let chainage = 0;
                const coords = path.coordinates;
                for (let i = 1; i < coords.length; i++) {
                    const a = coords[i - 1], b = coords[i], length = distanceMeters(a, b);
                    if (!Number.isFinite(length)) continue;
                    const segment = { id: segmentId++, a, b, pathIndex, startChainage: chainage, length };
                    chainage += length;
                    const minX = Math.floor(Math.min(a[0], b[0]) / cell), maxX = Math.floor(Math.max(a[0], b[0]) / cell);
                    const minY = Math.floor(Math.min(a[1], b[1]) / cell), maxY = Math.floor(Math.max(a[1], b[1]) / cell);
                    const cells = (maxX - minX + 1) * (maxY - minY + 1);
                    if (cells > 100) { longSegments.push(segment); continue; }
                    for (let x = minX; x <= maxX; x++) for (let y = minY; y <= maxY; y++) {
                        const key = keyFor(x, y);
                        if (!buckets.has(key)) buckets.set(key, []);
                        buckets.get(key).push(segment);
                    }
                }
            });
            return { buckets, longSegments, cell, segmentCount: segmentId };
        }

        function projectPointToIndex(point, index, maxDistanceMeters) {
            if (!index?.segmentCount) return null;
            const lat = point.lat, lng = point.lng, cell = index.cell;
            const cosLat = Math.max(0.2, Math.cos(lat * Math.PI / 180));
            const radiusLat = maxDistanceMeters / 110540;
            const radiusLng = maxDistanceMeters / (111320 * cosLat);
            const cx = Math.floor(lng / cell), cy = Math.floor(lat / cell);
            const rx = Math.ceil(radiusLng / cell) + 1, ry = Math.ceil(radiusLat / cell) + 1;
            const candidates = new Map();
            for (let x = cx - rx; x <= cx + rx; x++) for (let y = cy - ry; y <= cy + ry; y++) {
                const bucket = index.buckets.get(`${x},${y}`);
                if (bucket) for (const segment of bucket) candidates.set(segment.id, segment);
            }
            for (const segment of index.longSegments) candidates.set(segment.id, segment);
            if (!candidates.size) return null;

            const rad = Math.PI / 180, earthRadius = 6371008.8;
            const best = { distance: Infinity, pathIndex: -1, chainage: 0 };
            for (const segment of candidates.values()) {
                const meanLat = ((segment.a[1] + segment.b[1]) / 2 + lat) / 2 * rad;
                const xScale = earthRadius * rad * Math.cos(meanLat), yScale = earthRadius * rad;
                const ax = (segment.a[0] - lng) * xScale, ay = (segment.a[1] - lat) * yScale;
                const bx = (segment.b[0] - lng) * xScale, by = (segment.b[1] - lat) * yScale;
                const dx = bx - ax, dy = by - ay, denominator = dx * dx + dy * dy;
                const t = denominator ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / denominator)) : 0;
                const distance = Math.hypot(ax + t * dx, ay + t * dy);
                if (distance < best.distance) {
                    best.distance = distance;
                    best.pathIndex = segment.pathIndex;
                    best.chainage = segment.startChainage + t * segment.length;
                }
            }
            return best.pathIndex < 0 ? null : best;
        }

        const routeSegments = new Map(routeEntries.map(route => [route.key, []]));
        trackFeatures.forEach(feature => {
            const route = ensureRoute(feature.properties?.N02_003, feature.properties?.N02_004);
            if (route) routeSegments.get(route.key).push(...getLineStrings(feature.geometry));
        });
        const routePaths = new Map(), routePathIndexes = new Map();
        routeSegments.forEach((segments, key) => {
            const paths = buildOrderedRoutePaths(segments);
            routePaths.set(key, paths);
            routePathIndexes.set(key, buildPathSegmentIndex(paths));
        });

        // Track and station data are indexed by the composite line/operator identity.
        const routeBounds = new Map();
        trackFeatures.forEach(feature => {
            const key = makeRouteKey(feature.properties?.N02_003, feature.properties?.N02_004);
            const bounds = getFeatureBounds(feature);
            if (bounds) {
                if (routeBounds.has(key)) routeBounds.get(key).extend(bounds);
                else routeBounds.set(key, bounds);
            }
        });

        const stationGroups = new Map(), stationGroupForFeature = new WeakMap();
        const directoryByRoute = new Map(routeEntries.map(route => [route.key, new Map()]));
        stationFeatures.forEach((feature, index) => {
            const p = feature.properties || {};
            const name = textValue(p.N02_005), lineName = textValue(p.N02_003), operator = textValue(p.N02_004);
            const route = ensureRoute(lineName, operator), routeKey = route?.key || null;
            const stationCode = textValue(p.N02_005c), groupCode = textValue(p.N02_005g);
            if (!name) return;
            const groupKey = groupCode ? `group:${groupCode}` : stationCode ? `station:${stationCode}` : `feature:${index}`;
            let group = stationGroups.get(groupKey);
            if (!group) {
                group = { id: groupKey, groupCode: groupCode || null, name, names: new Set(), stationCodes: new Set(), services: new Map(), bounds: null, boundsByRoute: new Map(), features: [] };
                stationGroups.set(groupKey, group);
            }
            group.names.add(name);
            if (stationCode) group.stationCodes.add(stationCode);
            const bounds = getFeatureBounds(feature);
            if (bounds) {
                if (group.bounds) group.bounds.extend(bounds);
                else group.bounds = bounds;
                if (routeKey) {
                    if (group.boundsByRoute.has(routeKey)) group.boundsByRoute.get(routeKey).extend(bounds);
                    else group.boundsByRoute.set(routeKey, L.latLngBounds(bounds));
                }
            }
            group.features.push(feature);
            stationGroupForFeature.set(feature, group);
            if (route) {
                group.services.set(routeKey, { routeKey, lineName, operator });
                if (!directoryByRoute.has(routeKey)) directoryByRoute.set(routeKey, new Map());
                directoryByRoute.get(routeKey).set(groupKey, group);
            }
        });

        // Geometry-based order: spatially indexed projection keeps this close to O(stations),
        // rather than comparing every station with every vertex in its route.
        const MAX_STATION_TRACK_DISTANCE_METERS = 750;
        const routeOrderStats = {};
        function getStationPositionForRoute(group, routeKey) {
            const bounds = group.boundsByRoute.get(routeKey) || group.bounds;
            if (!bounds?.isValid()) return null;
            const center = bounds.getCenter();
            return { lat: center.lat, lng: center.lng };
        }
        function fallbackStationCompare(a, b, routeKey) {
            const codeA = [...a.stationCodes].sort((x, y) => x.localeCompare(y, undefined, { numeric: true }))[0] || "";
            const codeB = [...b.stationCodes].sort((x, y) => x.localeCompare(y, undefined, { numeric: true }))[0] || "";
            if (codeA && codeB) return codeA.localeCompare(codeB, undefined, { numeric: true });
            const pa = getStationPositionForRoute(a, routeKey), pb = getStationPositionForRoute(b, routeKey);
            if (pa && pb && pa.lat !== pb.lat) return pb.lat - pa.lat;
            return a.name.localeCompare(b.name, "ja");
        }
        function sortStationsAlongRoute(route, groups) {
            const index = routePathIndexes.get(route.key), decorated = groups.map(group => {
                const point = getStationPositionForRoute(group, route.key);
                const order = point ? projectPointToIndex(point, index, MAX_STATION_TRACK_DISTANCE_METERS) : null;
                return { group, order: order && order.distance <= MAX_STATION_TRACK_DISTANCE_METERS ? order : null };
            });
            const matched = decorated.filter(item => item.order).length;
            routeOrderStats[route.key] = { line: route.name, operator: route.operator, total: groups.length, geometryMatched: matched, fallback: groups.length - matched, pathComponents: (routePaths.get(route.key) || []).length };
            decorated.sort((a, b) => {
                if (a.order && b.order) return a.order.pathIndex - b.order.pathIndex || a.order.chainage - b.order.chainage;
                if (a.order) return -1;
                if (b.order) return 1;
                return fallbackStationCompare(a.group, b.group, route.key);
            });
            return decorated.map(item => item.group);
        }
        const railwayDirectory = [...directoryByRoute.entries()].map(([routeKey, groups]) => {
            const route = routeCatalog.get(routeKey) || { key: routeKey, name: "Unknown line", operator: "", label: "Unknown line" };
            return { ...route, stations: sortStationsAlongRoute(route, [...groups.values()]) };
        });

        // Company-first directory model: operator -> lines -> ordered stations.
        const companiesMap = new Map();
        railwayDirectory.forEach(route => {
            const companyName = route.operator || "(Operator unspecified)";
            if (!companiesMap.has(companyName)) companiesMap.set(companyName, []);
            companiesMap.get(companyName).push(route);
        });
        const railwayCompanies = [...companiesMap.entries()]
            .map(([name, routes]) => {
                // Within each company, show lines serving the most station groups first.
                const sortedRoutes = routes.sort((a, b) =>
                    b.stations.length - a.stations.length || a.name.localeCompare(b.name, "ja")
                );
                return {
                    name,
                    routes: sortedRoutes,
                    lineCount: sortedRoutes.length,
                    stationGroupCount: sortedRoutes.reduce((sum, route) => sum + route.stations.length, 0)
                };
            })
            // Companies with the greatest number of distinct line/operator routes appear first.
            .sort((a, b) => b.lineCount - a.lineCount || b.stationGroupCount - a.stationGroupCount || a.name.localeCompare(b.name, "ja"));

        const operatorNames = new Set(routeEntries.map(route => route.operator).filter(Boolean));
        const potentialInterchanges = [...stationGroups.values()].filter(group => group.services.size > 1).length;
        const orderStats = Object.values(routeOrderStats);
        const totalOrderedStations = orderStats.reduce((sum, item) => sum + item.total, 0);
        const totalGeometryMatched = orderStats.reduce((sum, item) => sum + item.geometryMatched, 0);
        const networkStats = {
            operators: operatorNames.size,
            distinctLineNames: new Set(routeEntries.map(route => route.name)).size,
            routeOperatorPairs: routeEntries.length,
            trackSections: trackFeatures.length,
            stationRecords: stationFeatures.length,
            stationGroups: stationGroups.size,
            potentialInterchanges,
            geometryMatched: totalGeometryMatched,
            geometryFallback: totalOrderedStations - totalGeometryMatched,
            geometryMatchRate: totalOrderedStations ? totalGeometryMatched / totalOrderedStations : 0
        };

        // Multi-line selection. An empty set means the complete network is shown normally.
        let selectedRouteKeys = new Set();
        const DEFAULT_ROUTE_OPACITY = 0.9, SELECTED_ROUTE_OPACITY = 1, DIMMED_ROUTE_OPACITY = 0.15;
        const DIMMED_STATION_LABEL_OPACITY = 0.1;
        let stationGeometryVisible = true;
        let stationLabelsEnabled = true;

        // Hide information controls and panels without changing railway map layers.
        let informationUiHidden = false;
        const informationUiElements = new Set();

        function registerInformationUi(element) {
            informationUiElements.add(element);
            element.classList.toggle("map-information-ui-hidden", informationUiHidden);
            return element;
        }

        function setInformationUiHidden(hidden) {
            informationUiHidden = Boolean(hidden);
            informationUiElements.forEach(element => {
                element.classList.toggle("map-information-ui-hidden", informationUiHidden);
            });
            if (informationUiHidden) map.closePopup();
        }

        function getRouteStyle(feature, isBorder = false) {
            const key = makeRouteKey(feature.properties?.N02_003, feature.properties?.N02_004);
            const style = routeStyles.get(key) || { color: fallbackColor, borderColor: fallbackBorderColor };
            const selected = selectedRouteKeys.has(key), dimmed = selectedRouteKeys.size > 0 && !selected;
            const widths = getInterpolatedZoomValues(MAP_ZOOM_APPEARANCE.trackWidths, map.getZoom());
            return {
                color: isBorder ? style.borderColor : style.color,
                weight: isBorder
                    ? (selected ? widths.selectedBorder : widths.normalBorder)
                    : (selected ? widths.selected : widths.normal),
                opacity: dimmed ? DIMMED_ROUTE_OPACITY : selected ? SELECTED_ROUTE_OPACITY : DEFAULT_ROUTE_OPACITY,
                lineCap: "round", lineJoin: "round",
                ...(isBorder ? { interactive: false } : {})
            };
        }
        function getStationGeometryStyle(feature) {
            const key = makeRouteKey(feature.properties?.N02_003, feature.properties?.N02_004);
            const dimmed = selectedRouteKeys.size > 0 && !selectedRouteKeys.has(key);
            const zoomStyle = getInterpolatedZoomValues(MAP_ZOOM_APPEARANCE.stationGeometry, map.getZoom());
            return {
                color: "#000000",
                weight: zoomStyle.weight,
                radius: zoomStyle.radius,
                opacity: !stationGeometryVisible ? 0 : dimmed ? zoomStyle.dimmedOpacity : zoomStyle.opacity,
                fillColor: "#000000",
                fillOpacity: !stationGeometryVisible ? 0 : dimmed ? zoomStyle.dimmedFillOpacity : zoomStyle.fillOpacity
            };
        }
        const tracksBorderLayer = L.geoJSON(tracks, { style: feature => getRouteStyle(feature, true) }).addTo(map);
        const tracksLayer = L.geoJSON(tracks, {
            style: feature => getRouteStyle(feature, false),
            onEachFeature: (feature, layer) => {
                layer.bindPopup(createPopup(feature));
                layer.on("popupopen", () => {
                    if (informationUiHidden) map.closePopup();
                });
                const name = textValue(feature.properties?.N02_003), operator = textValue(feature.properties?.N02_004);
                if (name) layer.bindTooltip(createTooltip(operator ? `${name} — ${operator}` : name));
            }
        }).addTo(map);

        function setFeatureStyles(layerGroup, styleForFeature) {
            layerGroup.eachLayer(layer => {
                const style = styleForFeature(layer.feature || {});
                if (typeof layer.setStyle === "function") {
                    const { radius, ...pathStyle } = style;
                    layer.setStyle(pathStyle);
                    if (Number.isFinite(radius) && typeof layer.setRadius === "function") layer.setRadius(radius);
                }
            });
        }

        function sampleEvenly(items, count) {
            if (count <= 0 || !items.length) return [];
            if (count >= items.length) return items;
            if (count === 1) return [items[Math.floor((items.length - 1) / 2)]];

            const sampled = [];
            for (let i = 0; i < count; i++) {
                const index = Math.round(i * (items.length - 1) / (count - 1));
                sampled.push(items[index]);
            }
            return sampled;
        }

        function updateStationLabels() {
            stationLabelsLayer.clearLayers();

            const zoom = map.getZoom();
            const labelSize = getInterpolatedZoomValues(MAP_ZOOM_APPEARANCE.labelSizes, zoom);
            const mapContainer = map.getContainer();
            mapContainer.style.setProperty("--station-label-font-size", `${labelSize.fontSize}px`);
            mapContainer.style.setProperty("--station-label-padding-x", `${labelSize.paddingX}px`);
            mapContainer.style.setProperty("--station-label-padding-y", `${labelSize.paddingY}px`);

            if (!stationLabelsEnabled || zoom < MAP_ZOOM_APPEARANCE.minStationLabelZoom) return;

            const bounds = map.getBounds();
            const visible = stationLabelData.filter(item => bounds.contains(item.position));
            const selectionActive = selectedRouteKeys.size > 0;
            const servesSelection = item => [...item.group.services.keys()].some(key => selectedRouteKeys.has(key));

            // Selected-route stations are always retained, even if that means exceeding
            // maxStationLabels. The limit is then used for as many other labels as fit.
            const priorityLabels = selectionActive ? visible.filter(servesSelection) : [];
            const prioritySet = new Set(priorityLabels);
            const otherLabels = selectionActive ? visible.filter(item => !prioritySet.has(item)) : visible;
            const remainingSlots = Math.max(0, MAP_ZOOM_APPEARANCE.maxStationLabels - priorityLabels.length);
            const labelsToShow = [...priorityLabels, ...sampleEvenly(otherLabels, remainingSlots)];

            labelsToShow.forEach(item => {
                const selected = !selectionActive || servesSelection(item);
                L.tooltip({
                    permanent: true,
                    direction: "center",
                    className: "station-label",
                    opacity: selected ? 1 : DIMMED_STATION_LABEL_OPACITY
                })
                    .setLatLng(item.position)
                    .setContent(createTooltip(item.name))
                    .addTo(stationLabelsLayer);
            });
        }

        function fitSelectedRoutes() {
            const bounds = L.latLngBounds([]);
            selectedRouteKeys.forEach(key => { const routeBounds = routeBoundsMap.get(key); if (routeBounds?.isValid()) bounds.extend(routeBounds); });
            if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
        }
        function refreshSelectionStyles() {
            setFeatureStyles(tracksBorderLayer, feature => getRouteStyle(feature, true));
            setFeatureStyles(tracksLayer, feature => getRouteStyle(feature, false));
            setFeatureStyles(stationsLayer, getStationGeometryStyle);
            updateStationLabels();
            updateDirectorySelectionUI();
            updateStationInfoSelectionUI();
        }
        function setSelectedRoutes(routeKeys, fit = true) {
            selectedRouteKeys = new Set([...routeKeys].filter(key => routeCatalog.has(key)));
            refreshSelectionStyles();
            if (fit && selectedRouteKeys.size) fitSelectedRoutes();
        }
        function toggleRouteSelection(routeKey, selected = !selectedRouteKeys.has(routeKey)) {
            const next = new Set(selectedRouteKeys);
            if (selected) next.add(routeKey); else next.delete(routeKey);
            setSelectedRoutes(next, selected);
        }
        function toggleOperatorSelection(operator, selected) {
            const routes = routeEntries.filter(route => (route.operator || "(Operator unspecified)") === operator).map(route => route.key);
            const next = new Set(selectedRouteKeys);
            routes.forEach(key => selected ? next.add(key) : next.delete(key));
            setSelectedRoutes(next, selected);
        }
        function clearRouteSelection() { setSelectedRoutes([], false); }

        const routeBoundsMap = new Map(routeBounds);

        // Station information panel: shared by map clicks and directory station selections.
        let stationInfoContainer, stationInfoBody, stationInfoTitle, activeStationInfoGroup = null, activeStationInfoServices = [];
        function updateStationInfoSelectionUI() {
            if (!stationInfoBody) return;
            stationInfoBody.querySelectorAll(".station-info-service").forEach((row, index) => {
                const checkbox = row.querySelector('input[type="checkbox"]');
                if (checkbox && activeStationInfoServices[index]) checkbox.checked = selectedRouteKeys.has(activeStationInfoServices[index].routeKey);
            });
        }
        const StationInfoControl = L.Control.extend({
            options: { position: "bottomright" },
            onAdd: () => {
                const panel = L.DomUtil.create("div", "station-info-panel");
                panel.style.display = "none";
                const header = L.DomUtil.create("div", "station-info-header", panel);
                stationInfoTitle = L.DomUtil.create("div", "station-info-title", header);
                const close = L.DomUtil.create("button", "station-info-close", header);
                close.type = "button"; close.textContent = "×"; close.setAttribute("aria-label", "Close station information");
                stationInfoBody = L.DomUtil.create("div", "station-info-body", panel);
                close.addEventListener("click", () => { panel.style.display = "none"; });
                L.DomEvent.disableClickPropagation(panel);
                L.DomEvent.disableScrollPropagation(panel);
                stationInfoContainer = panel;
                return registerInformationUi(panel);
            }
        });
        map.addControl(new StationInfoControl());

        // Other station groups within this radius are checked for services not available
        // at the selected station. The 500 m threshold is deliberately configurable.
        const ADJACENT_SERVICE_RADIUS_METERS = 500;

        function getAdjacentServices(group) {
            if (!group?.bounds?.isValid()) return [];

            const center = group.bounds.getCenter();
            const currentRouteKeys = new Set(group.services?.keys?.() || []);
            const adjacent = [];

            for (const candidate of stationGroups.values()) {
                if (candidate === group || candidate.id === group.id || !candidate.bounds?.isValid()) continue;

                const candidateCenter = candidate.bounds.getCenter();
                const distance = distanceMeters(
                    [center.lng, center.lat],
                    [candidateCenter.lng, candidateCenter.lat]
                );
                if (distance > ADJACENT_SERVICE_RADIUS_METERS) continue;

                for (const service of candidate.services.values()) {
                    if (currentRouteKeys.has(service.routeKey)) continue;
                    adjacent.push({
                        stationName: candidate.name,
                        distance: Math.round(distance),
                        service
                    });
                }
            }

            adjacent.sort((a, b) =>
                a.distance - b.distance ||
                a.stationName.localeCompare(b.stationName, "ja") ||
                a.service.operator.localeCompare(b.service.operator, "ja") ||
                a.service.lineName.localeCompare(b.service.lineName, "ja")
            );
            return adjacent;
        }

        function showStationInfo(group) {
            if (!group || !stationInfoContainer || informationUiHidden) return;
            activeStationInfoGroup = group;
            stationInfoTitle.textContent = group.name;
            stationInfoBody.replaceChildren();
            const addInfo = (label, value) => {
                const row = document.createElement("div"); row.className = "station-info-meta";
                const key = document.createElement("span"); key.className = "station-info-meta-label"; key.textContent = label;
                const val = document.createElement("span"); val.className = "station-info-meta-value"; val.textContent = value;
                row.append(key, val); stationInfoBody.appendChild(row);
            };
            if (group.groupCode) addInfo("Group code", group.groupCode);
            if (group.stationCodes.size) addInfo("Station code(s)", [...group.stationCodes].sort().join(", "));
            addInfo("Station records", String(group.features.length));
            addInfo("Railway services", String(group.services.size));
            if (group.bounds?.isValid()) {
                const center = group.bounds.getCenter();
                addInfo("Coordinates", `${center.lat.toFixed(5)}, ${center.lng.toFixed(5)}`);
            }
            if (group.names.size > 1) addInfo("Recorded names", [...group.names].join(" / "));

            const heading = document.createElement("div"); heading.className = "station-info-section-title"; heading.textContent = "Railway services";
            stationInfoBody.appendChild(heading);
            const services = [...group.services.values()].sort((a, b) => a.operator.localeCompare(b.operator, "ja") || a.lineName.localeCompare(b.lineName, "ja"));
            activeStationInfoServices = services;
            if (!services.length) {
                const empty = document.createElement("div"); empty.className = "station-info-empty"; empty.textContent = "No railway service information available.";
                stationInfoBody.appendChild(empty);
            }
            services.forEach((service, index) => {
                const row = document.createElement("label"); row.className = "station-info-service";
                if (index === services.length - 1) row.classList.add("is-last");
                const style = routeStyles.get(service.routeKey) || { color: fallbackColor, borderColor: fallbackBorderColor };
                const swatch = document.createElement("span"); swatch.className = "station-popup-swatch";
                swatch.style.backgroundColor = style.color; swatch.style.border = `2px solid ${style.borderColor}`;
                const text = document.createElement("span"); text.className = "station-info-service-text";
                text.textContent = service.operator ? `${service.lineName} — ${service.operator}` : service.lineName;
                const checkbox = document.createElement("input"); checkbox.type = "checkbox"; checkbox.checked = selectedRouteKeys.has(service.routeKey);
                checkbox.title = "Highlight this railway service";
                checkbox.addEventListener("change", () => toggleRouteSelection(service.routeKey, checkbox.checked));
                row.append(swatch, text, checkbox); stationInfoBody.appendChild(row);
            });

            const adjacentHeading = document.createElement("div");
            adjacentHeading.className = "station-info-section-title";
            adjacentHeading.textContent = "Adjacent services";
            stationInfoBody.appendChild(adjacentHeading);

            const adjacentServices = getAdjacentServices(group);
            if (!adjacentServices.length) {
                const empty = document.createElement("div");
                empty.className = "station-info-empty";
                empty.textContent = `No additional railway services within ${ADJACENT_SERVICE_RADIUS_METERS} meters.`;
                stationInfoBody.appendChild(empty);
            } else {
                adjacentServices.forEach((item, index) => {
                    const row = document.createElement("div");
                    row.className = "station-info-adjacent-service";
                    if (index === adjacentServices.length - 1) row.classList.add("is-last");
                    const operatorPart = item.service.operator ? ` — ${item.service.operator}` : "";
                    row.textContent = `${item.stationName} ${item.distance}m｜${item.service.lineName}${operatorPart}`;
                    stationInfoBody.appendChild(row);
                });
            }

            const actions = document.createElement("div");
            actions.className = "station-info-actions";

            if (group.bounds?.isValid()) {
                const zoomButton = document.createElement("button");
                zoomButton.type = "button";
                zoomButton.className = "station-info-action-button station-info-zoom";
                zoomButton.textContent = "Zoom to station";
                zoomButton.addEventListener("click", () => map.fitBounds(group.bounds, { padding: [50, 50], maxZoom: 16 }));
                actions.appendChild(zoomButton);
            }

            const googleButton = document.createElement("button");
            googleButton.type = "button";
            googleButton.className = "station-info-action-button station-info-google";
            googleButton.textContent = "View on Google";
            const googleStationName = group.name.endsWith("駅") ? group.name : `${group.name}駅`;
            const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(googleStationName)}`;
            googleButton.addEventListener("click", () => {
                window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
            });
            actions.appendChild(googleButton);
            stationInfoBody.appendChild(actions);

            stationInfoContainer.style.display = "flex";
        }

        // Station geometry and feature click handling.
        const stationsLayer = L.geoJSON(stations, {
            style: getStationGeometryStyle,
            pointToLayer: (feature, latlng) => L.circleMarker(latlng, getStationGeometryStyle(feature)),
            onEachFeature: (feature, layer) => {
                const group = stationGroupForFeature.get(feature);
                if (group) layer.on("click", () => showStationInfo(group));
                else layer.on("click", () => {
                    const fallback = { name: textValue(feature.properties?.N02_005) || "Station", groupCode: null, stationCodes: new Set(), names: new Set(), services: new Map(), features: [feature], bounds: getFeatureBounds(feature) };
                    showStationInfo(fallback);
                });
            }
        }).addTo(map);

        // Labels are created only for station groups in the current viewport.
        const stationLabelsLayer = L.layerGroup().addTo(map);
        const stationLabelData = [...stationGroups.values()].filter(group => group.bounds?.isValid())
            .map(group => ({ group, name: group.name, position: group.bounds.getCenter() }));

        function addToggleControl({ position = "topright", className, buttonClass, initialText, enabledText, disabledText, getEnabled, setEnabled, onToggle }) {
            const Control = L.Control.extend({
                options: { position },
                onAdd: () => {
                    const container = L.DomUtil.create("div", className);
                    const button = L.DomUtil.create("button", buttonClass, container);
                    button.type = "button"; button.textContent = initialText; button.setAttribute("aria-pressed", String(getEnabled()));
                    L.DomEvent.disableClickPropagation(container);
                    L.DomEvent.on(button, "click", event => {
                        L.DomEvent.stop(event);
                        const next = !getEnabled(); setEnabled(next);
                        button.textContent = next ? enabledText : disabledText;
                        button.setAttribute("aria-pressed", String(next)); onToggle(next);
                    });
                    return registerInformationUi(container);
                }
            });
            map.addControl(new Control());
        }
        addToggleControl({
            position: "topright",
            className: "station-label-control", buttonClass: "station-label-button",
            initialText: "Hide station labels", enabledText: "Hide station labels", disabledText: "Show station labels",
            getEnabled: () => stationLabelsEnabled, setEnabled: value => { stationLabelsEnabled = value; }, onToggle: updateStationLabels
        });
        addToggleControl({
            position: "topright",
            className: "station-geometry-control", buttonClass: "station-geometry-button",
            initialText: "Hide station lines", enabledText: "Hide station lines", disabledText: "Show station lines",
            getEnabled: () => stationGeometryVisible, setEnabled: value => { stationGeometryVisible = value; },
            onToggle: () => setFeatureStyles(stationsLayer, getStationGeometryStyle)
        });

        function updateDirectorySelectionUI() {
            if (!directoryContainer) return;
            directoryContainer.querySelectorAll("[data-route-key]").forEach(input => {
                const key = input.dataset.routeKey;
                if (input.type === "checkbox") input.checked = selectedRouteKeys.has(key);
                const row = input.closest(".directory-route");
                if (row) row.classList.toggle("is-selected", selectedRouteKeys.has(key));
            });
            directoryContainer.querySelectorAll("[data-operator-name]").forEach(input => {
                const keys = (operatorRoutes.get(input.dataset.operatorName) || []).map(route => route.key);
                const selectedCount = keys.filter(key => selectedRouteKeys.has(key)).length;
                input.checked = keys.length > 0 && selectedCount === keys.length;
                input.indeterminate = selectedCount > 0 && selectedCount < keys.length;
            });
            directoryContainer.querySelectorAll(".directory-company").forEach(details => {
                const operator = details.dataset.operatorName;
                const routes = operatorRoutes.get(operator) || [];
                details.classList.toggle("has-selected", routes.some(route => selectedRouteKeys.has(route.key)));
            });
        }

        // Company-first searchable directory: operator -> line -> ordered station groups.
        let directoryContainer = null;
        const operatorRoutes = new Map(railwayCompanies.map(company => [company.name, company.routes]));
        const expandedCompanies = new Set(), expandedRoutes = new Set();
        const RailwayDirectoryControl = L.Control.extend({
            options: { position: "bottomleft" },
            onAdd: () => {
                const container = L.DomUtil.create("div", "railway-directory");
                directoryContainer = container;
                const header = L.DomUtil.create("div", "directory-header", container);
                const title = L.DomUtil.create("div", "directory-title", header); title.textContent = "Railway Directory";
                const clearButton = L.DomUtil.create("button", "directory-clear-button", header);
                clearButton.type = "button"; clearButton.textContent = "Clear selection";
                const search = L.DomUtil.create("input", "directory-search", container);
                search.type = "search"; search.placeholder = "Search companies, lines, stations or codes...";
                const list = L.DomUtil.create("div", "directory-list", container);

                clearButton.addEventListener("click", () => { clearRouteSelection(); renderDirectory(search.value); });
                function renderDirectory(query = "") {
                    list.replaceChildren();
                    const term = query.trim().toLocaleLowerCase();
                    let visibleCompanies = 0;
                    railwayCompanies.forEach(company => {
                        const operatorMatches = company.name.toLocaleLowerCase().includes(term);
                        const matchingRoutes = company.routes.map(route => {
                            const lineMatches = route.name.toLocaleLowerCase().includes(term);
                            const matchingStations = route.stations.filter(station => {
                                const searchable = [station.name, ...station.names, station.groupCode || "", ...station.stationCodes].join(" ").toLocaleLowerCase();
                                return searchable.includes(term);
                            });
                            return { route, lineMatches, matchingStations };
                        }).filter(item => !term || operatorMatches || item.lineMatches || item.matchingStations.length);
                        if (!matchingRoutes.length && term) return;
                        visibleCompanies++;
                        const companyDetails = document.createElement("details");
                        companyDetails.className = "directory-company";
                        companyDetails.dataset.operatorName = company.name;
                        companyDetails.open = expandedCompanies.has(company.name) || Boolean(term);
                        companyDetails.addEventListener("toggle", () => {
                            if (companyDetails.open) expandedCompanies.add(company.name); else expandedCompanies.delete(company.name);
                        });
                        const companySummary = document.createElement("summary");
                        const companyCheckbox = document.createElement("input");
                        companyCheckbox.type = "checkbox"; companyCheckbox.className = "directory-operator-checkbox";
                        companyCheckbox.dataset.operatorName = company.name;
                        companyCheckbox.addEventListener("click", event => event.stopPropagation());
                        companyCheckbox.addEventListener("change", () => toggleOperatorSelection(company.name, companyCheckbox.checked));
                        const companyName = document.createElement("span"); companyName.className = "directory-company-name"; companyName.textContent = company.name;
                        const companyCount = document.createElement("span"); companyCount.className = "directory-count"; companyCount.textContent = `${company.lineCount} lines`; companyCount.title = `${company.stationGroupCount} station groups across this company's lines`;
                        companySummary.append(companyCheckbox, companyName, companyCount);
                        companyDetails.appendChild(companySummary);

                        matchingRoutes.forEach(({ route, lineMatches, matchingStations }) => {
                            const lineDetails = document.createElement("details");
                            lineDetails.className = "directory-route";
                            lineDetails.dataset.routeKey = route.key;
                            lineDetails.open = expandedRoutes.has(route.key) || (Boolean(term) && !operatorMatches);
                            lineDetails.addEventListener("toggle", () => {
                                if (lineDetails.open) expandedRoutes.add(route.key); else expandedRoutes.delete(route.key);
                            });
                            const lineSummary = document.createElement("summary");
                            const routeCheckbox = document.createElement("input");
                            routeCheckbox.type = "checkbox"; routeCheckbox.className = "directory-route-checkbox";
                            routeCheckbox.dataset.routeKey = route.key;
                            routeCheckbox.addEventListener("click", event => event.stopPropagation());
                            routeCheckbox.addEventListener("change", () => toggleRouteSelection(route.key, routeCheckbox.checked));
                            const swatch = document.createElement("span"); swatch.className = "directory-swatch";
                            const style = routeStyles.get(route.key) || { color: fallbackColor, borderColor: fallbackBorderColor };
                            swatch.style.backgroundColor = style.color; swatch.style.border = `2px solid ${style.borderColor}`;
                            const lineName = document.createElement("span"); lineName.className = "directory-line-name"; lineName.textContent = route.name;
                            const stationCount = document.createElement("span"); stationCount.className = "directory-count";
                            const displayedStationCount = route.stations.length;
                            stationCount.textContent = `${displayedStationCount} stations`;
                            stationCount.title = `${displayedStationCount} station groups (counted by N02_005g where available)`;
                            lineSummary.append(routeCheckbox, swatch, lineName, stationCount);
                            lineDetails.appendChild(lineSummary);

                            const stationList = document.createElement("div"); stationList.className = "directory-stations";
                            const stationsToShow = term && !lineMatches && !operatorMatches ? matchingStations : route.stations;
                            stationsToShow.forEach(station => {
                                const button = document.createElement("button"); button.type = "button"; button.className = "directory-station";
                                const stationName = document.createElement("span"); stationName.textContent = station.name; button.appendChild(stationName);
                                if (station.services.size > 1) {
                                    const badge = document.createElement("span"); badge.className = "directory-interchange-badge"; badge.textContent = `${station.services.size} services`; button.appendChild(badge);
                                }
                                button.addEventListener("click", event => {
                                    event.stopPropagation();
                                    if (station.bounds?.isValid()) map.fitBounds(station.bounds, { padding: [50, 50], maxZoom: 16 });
                                    showStationInfo(station);
                                });
                                stationList.appendChild(button);
                            });
                            if (!stationsToShow.length) {
                                const empty = document.createElement("div"); empty.className = "directory-empty"; empty.textContent = "No station records available."; stationList.appendChild(empty);
                            }
                            lineDetails.appendChild(stationList); companyDetails.appendChild(lineDetails);
                        });
                        list.appendChild(companyDetails);
                    });
                    if (!visibleCompanies) {
                        const empty = document.createElement("div"); empty.className = "directory-empty"; empty.textContent = "No matching companies, lines or stations."; list.appendChild(empty);
                    }
                    updateDirectorySelectionUI();
                }
                search.addEventListener("input", () => renderDirectory(search.value));
                L.DomEvent.disableClickPropagation(container); L.DomEvent.disableScrollPropagation(container);
                renderDirectory();
                return registerInformationUi(container);
            }
        });
        map.addControl(new RailwayDirectoryControl());

        // Network statistics dashboard.
        const NetworkStatisticsControl = L.Control.extend({
            options: { position: "topright" },
            onAdd: () => {
                const container = L.DomUtil.create("div", "network-statistics-control");
                const button = L.DomUtil.create("button", "network-statistics-button", container);
                button.type = "button"; button.textContent = "Network statistics"; button.setAttribute("aria-expanded", "false");
                const panel = L.DomUtil.create("div", "network-statistics-panel", container); panel.hidden = true;
                const title = L.DomUtil.create("div", "network-statistics-title", panel); title.textContent = "Japan Rail Network";
                const metrics = [
                    ["Railway companies", networkStats.operators],
                    ["Distinct line names", networkStats.distinctLineNames],
                    ["Line/operator routes", networkStats.routeOperatorPairs],
                    ["Track sections", networkStats.trackSections],
                    ["Station records", networkStats.stationRecords],
                    ["Station groups", networkStats.stationGroups],
                    ["Potential interchange groups", networkStats.potentialInterchanges],
                    ["Stations ordered from geometry", `${networkStats.geometryMatched.toLocaleString()} (${(networkStats.geometryMatchRate * 100).toFixed(1)}%)`],
                    ["Ordering fallbacks", networkStats.geometryFallback],
                    ["Source", '<a href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html" target="_blank" style="color: #222; text-decoration: none;">2025 data by MLIT</a>']
                ];
                metrics.forEach(([label, value]) => {
                    const row = L.DomUtil.create("div", "network-statistics-row", panel);
                    const name = L.DomUtil.create("span", "network-statistics-label", row); name.textContent = label; 
                    const number = L.DomUtil.create("strong", "network-statistics-value", row); number.innerHTML = String(value);
                });
                button.addEventListener("click", () => {
                    panel.hidden = !panel.hidden;
                    button.setAttribute("aria-expanded", String(!panel.hidden));
                });
                L.DomEvent.disableClickPropagation(container); L.DomEvent.disableScrollPropagation(container);
                return registerInformationUi(container);
            }
        });
        map.addControl(new NetworkStatisticsControl());

        // Three-state information UI toggle
        let hideAllState = 0;

        const HideAllControl = L.Control.extend({
            options: { position: "topleft" },

            onAdd: () => {
                const container = L.DomUtil.create("div", "hide-all-control");
                const button = L.DomUtil.create("button", "hide-all-button", container);

                button.type = "button";

                function updateButton() {
                    const labels = ["Hide directory", "Hide all", "Show all"];
                    button.textContent = labels[hideAllState];
                    button.setAttribute("aria-label", labels[hideAllState]);
                    button.dataset.state = String(hideAllState);
                }

                updateButton();

                button.addEventListener("click", event => {
                    L.DomEvent.stop(event);

                    if (hideAllState === 0) {
                        // State 0 → 1: Hide directory only
                        hideAllState = 1;
                        directoryContainer?.classList.add("directory-ui-hidden");

                    } else if (hideAllState === 1) {
                        // State 1 → 2: Hide all information UI
                        hideAllState = 2;
                        directoryContainer?.classList.remove("directory-ui-hidden");
                        setInformationUiHidden(true);

                    } else {
                        // State 2 → 0: Restore everything
                        hideAllState = 0;
                        setInformationUiHidden(false);
                        directoryContainer?.classList.remove("directory-ui-hidden");
                    }

                    updateButton();
                });

                L.DomEvent.disableClickPropagation(container);
                return container;
            }
        });

        map.addControl(new HideAllControl());

        let mapVisualUpdateTimer;
        function scheduleMapVisualUpdate() {
            clearTimeout(mapVisualUpdateTimer);
            mapVisualUpdateTimer = setTimeout(() => {
                updateStationLabels();
                setFeatureStyles(tracksBorderLayer, feature => getRouteStyle(feature, true));
                setFeatureStyles(tracksLayer, feature => getRouteStyle(feature, false));
                setFeatureStyles(stationsLayer, getStationGeometryStyle);
            }, 100);
        }
        map.on("moveend zoomend", scheduleMapVisualUpdate);
        updateStationLabels();

        window.railwayMapData = {
            routeEntries, routeStyles, routePaths, routePathIndexes, routeOrderStats,
            stationGroups, railwayDirectory, railwayCompanies, networkStats,
            get selectedRouteKeys() { return new Set(selectedRouteKeys); },
            get informationUiHidden() { return informationUiHidden; },
            setInformationUiHidden,
            selectRoutes: keys => setSelectedRoutes(keys),
            clearRouteSelection, makeRouteKey
        };
    } catch (error) {
        console.error("Error loading map data:", error);
        alert("Could not load the GeoJSON files. Check the browser console.");
    }
}
initialiseMap();
