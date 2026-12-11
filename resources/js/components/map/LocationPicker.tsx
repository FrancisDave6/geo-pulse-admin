import 'leaflet/dist/leaflet.css';
import type { Geometry } from 'geojson';
import { Control, divIcon, DomEvent, DomUtil, geoJSON, latLngBounds } from 'leaflet';
import { Check, Layers2, PencilRuler, Search, Trash2, Undo2, X } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
    Circle,
    GeoJSON,
    Tooltip,
    Polygon,
    Polyline,
    MapContainer,
    Marker,
    TileLayer,
    useMap,
    useMapEvents,
} from 'react-leaflet';
import { estimatedZoneBoundary } from '@/lib/estimatedZoneBoundary';

type Point = { latitude: number; longitude: number };
type Result = Point & { label: string };
interface Props {
    existingZones?: { id: number; name: string; boundary_geojson: Geometry }[];
    latitude: string;
    longitude: string;
    address?: string;
    areaSquareMeters?: number;
    readOnly?: boolean;
    onChange: (point: Point) => void;
    boundary?: Point[];
    onBoundaryChange?: (points: Point[]) => void;
}
const pin = divIcon({
    className: '',
    html: '<div style="width:22px;height:22px;background:#047857;border:3px solid white;border-radius:50%;box-shadow:0 1px 6px #334155"></div>',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
});
const boundaryVertex = divIcon({
    className: '',
    html: '<div style="width:16px;height:16px;background:#fff;border:3px solid #f59e0b;border-radius:50%;box-shadow:0 1px 5px #334155"></div>',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
});

const boundaryMeasurements = (points: Point[]) => {
    if (points.length < 3) return null;

    const earthRadius = 6_371_008.8;
    const radians = (degrees: number) => (degrees * Math.PI) / 180;
    let area = 0;
    let perimeter = 0;

    points.forEach((point, index) => {
        const next = points[(index + 1) % points.length];
        const latitude = radians(point.latitude);
        const nextLatitude = radians(next.latitude);
        const longitudeDelta = radians(next.longitude - point.longitude);
        area += longitudeDelta * (2 + Math.sin(latitude) + Math.sin(nextLatitude));

        const latitudeDelta = nextLatitude - latitude;
        const haversine =
            Math.sin(latitudeDelta / 2) ** 2 +
            Math.cos(latitude) * Math.cos(nextLatitude) * Math.sin(longitudeDelta / 2) ** 2;
        perimeter += 2 * earthRadius * Math.asin(Math.sqrt(Math.min(1, haversine)));
    });

    return { area: Math.abs((area * earthRadius * earthRadius) / 2), perimeter };
};

const formatArea = (squareMeters: number) =>
    squareMeters >= 10_000
        ? `${(squareMeters / 10_000).toLocaleString(undefined, { maximumFractionDigits: 2 })} ha (${squareMeters.toLocaleString(undefined, { maximumFractionDigits: 0 })} m²)`
        : `${squareMeters.toLocaleString(undefined, { maximumFractionDigits: 2 })} m²`;

const formatPerimeter = (meters: number) =>
    meters >= 1_000
        ? `${(meters / 1_000).toLocaleString(undefined, { maximumFractionDigits: 2 })} km (${meters.toLocaleString(undefined, { maximumFractionDigits: 1 })} m)`
        : `${meters.toLocaleString(undefined, { maximumFractionDigits: 2 })} m`;

function MapTypeControl({
    satellite,
    onChange,
}: {
    satellite: boolean;
    onChange: (satellite: boolean) => void;
}) {
    const map = useMap();
    const [container, setContainer] = useState<HTMLDivElement | null>(null);

    useEffect(() => {
        const mapControl = new Control({ position: 'topright' });
        mapControl.onAdd = () => {
            const element = DomUtil.create('div', 'leaflet-control');
            DomEvent.disableClickPropagation(element);
            DomEvent.disableScrollPropagation(element);
            setContainer(element);
            return element;
        };
        mapControl.addTo(map);

        return () => {
            mapControl.remove();
            setContainer(null);
        };
    }, [map]);

    if (!container) return null;

    return createPortal(
        <div className="flex rounded-xl border border-slate-200 bg-white p-1 shadow-lg" role="group" aria-label="Map type">
            <button type="button" aria-pressed={!satellite} onClick={() => onChange(false)} className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${!satellite ? 'bg-emerald-700 text-white' : 'text-slate-700 hover:bg-slate-100'}`}>
                <Layers2 className="h-3.5 w-3.5" />Map
            </button>
            <button type="button" aria-pressed={satellite} onClick={() => onChange(true)} className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${satellite ? 'bg-emerald-700 text-white' : 'text-slate-700 hover:bg-slate-100'}`}>
                Satellite
            </button>
        </div>,
        container,
    );
}
function MapPosition({
    point,
    onChange,
    readOnly,
}: {
    point: Point | null;
    onChange: Props['onChange'];
    readOnly: boolean;
}) {
    const map = useMap();
    const latitude = point?.latitude;
    const longitude = point?.longitude;
    useMapEvents({
        click: (event) => {
            if (!readOnly) {
                onChange({
                    latitude: event.latlng.lat,
                    longitude: event.latlng.lng,
                });
            }
        },
    });
    useEffect(() => {
        if (latitude !== undefined && longitude !== undefined) {
            map.setView([latitude, longitude], Math.max(map.getZoom(), 17));
        }
    }, [map, latitude, longitude]);

    return null;
}

function FitExistingZones({
    zones,
    request,
}: {
    zones: { id: number; name: string; boundary_geojson: Geometry }[];
    request: number;
}) {
    const map = useMap();

    useEffect(() => {
        if (!zones.length) return;

        const bounds = latLngBounds([]);
        zones.forEach((zone) =>
            bounds.extend(geoJSON(zone.boundary_geojson).getBounds()),
        );

        if (bounds.isValid()) {
            map.fitBounds(bounds, { padding: [40, 40], maxZoom: 17 });
        }
    }, [map, request, zones]);

    return null;
}

export default function LocationPicker({
    latitude,
    longitude,
    address = '',
    areaSquareMeters,
    readOnly = false,
    onChange,
    boundary = [],
    onBoundaryChange,
    existingZones = [],
}: Props) {
    const [drawing, setDrawing] = useState(false);
    const [satellite, setSatellite] = useState(false);
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Result[]>([]);
    const [busy, setBusy] = useState(false);
    const [locating, setLocating] = useState(false);
    const [message, setMessage] = useState('');
    const [accuracy, setAccuracy] = useState<number | null>(null);
    const [suggestionsOpen, setSuggestionsOpen] = useState(false);
    const [fitZonesRequest, setFitZonesRequest] = useState(0);
    const [activeResult, setActiveResult] = useState(-1);
    const selectedLabel = useRef('');
    const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);
    const resultsId = useId();
    const suggestionCache = useRef(new Map<string, Result[]>());
    const request = useRef<AbortController | null>(null);
    const pendingSearch = useRef<{ term: string; selectFirst: boolean } | null>(
        null,
    );
    const active = useRef(true);
    useEffect(() => {
        active.current = true;

        return () => {
            active.current = false;
            request.current?.abort();

            if (debounce.current) {
                clearTimeout(debounce.current);
            }
        };
    }, []);
    const lat = Number(latitude),
        lon = Number(longitude);
    const point =
        Boolean(latitude.trim()) &&
        Boolean(longitude.trim()) &&
        Number.isFinite(lat) &&
        Number.isFinite(lon) &&
        Math.abs(lat) <= 90 &&
        Math.abs(lon) <= 180
            ? { latitude: lat, longitude: lon }
            : null;
    const measurements = boundaryMeasurements(boundary);
    const choose = (location: Point) => {
        setAccuracy(null);
        setMessage(
            'Location selected. Adjust the pin if needed, then save the form.',
        );
        onChange(location);
    };
    const locate = () => {
        if (onBoundaryChange && areaSquareMeters !== undefined && (!Number.isFinite(areaSquareMeters) || areaSquareMeters <= 0)) {
            setMessage('Enter a positive area and select its unit before using your current location.');

            return;
        }

        if (!window.isSecureContext || !navigator.geolocation) {
            setMessage(
                'Current location requires HTTPS or localhost and browser location support. Enter an address or click the map instead.',
            );

            return;
        }

        setLocating(true);
        setMessage('Waiting for browser location permission...');
        navigator.geolocation.getCurrentPosition(
            (position) => {
                if (!active.current) {
                    return;
                }

                setLocating(false);
                setAccuracy(position.coords.accuracy);
                const location = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                onChange(location);

                if (onBoundaryChange && areaSquareMeters !== undefined) {
                    const estimated = estimatedZoneBoundary(location, areaSquareMeters);

                    if (estimated.length === 0) {
                        setMessage('Location selected, but the area could not be estimated here. Draw the boundary manually.');

                        return;
                    }

                    onBoundaryChange(estimated);
                    setDrawing(false);
                    setMessage('Estimated a square boundary centered on your location using the entered area. Review and adjust the corners to match your field before saving.');
                } else {
                    setMessage('Current location selected. Confirm this is your farmland, then adjust the pin if needed.');
                }
            },
            (error) => {
                if (!active.current) {
                    return;
                }

                setLocating(false);
                setMessage(
                    error.code === 1
                        ? 'Location permission was denied. Allow it in your browser or enter an address.'
                        : 'Could not determine your location. Enter an address or click the map.',
                );
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
        );
    };
    const selectResult = useCallback(
        (result: Result) => {
            pendingSearch.current = null;
            request.current?.abort();

            if (debounce.current) {
                clearTimeout(debounce.current);
            }

            selectedLabel.current = result.label;
            setQuery(result.label);
            setResults([]);
            setSuggestionsOpen(false);
            setActiveResult(-1);
            setBusy(false);
            setAccuracy(null);
            setMessage(
                'Location selected. Confirm the pin and draw or adjust your field boundary.',
            );
            onChange(result);
        },
        [onChange],
    );

    const search = useCallback(
        async function searchLocations(
            term: string,
            selectFirst = false,
        ): Promise<void> {
            term = term.trim();

            if (term.length === 0) {
                setMessage('Enter an address, barangay, or municipality.');

                return;
            }

            if (request.current && !request.current.signal.aborted) {
                pendingSearch.current = { term, selectFirst };

                return;
            }

            const cached = suggestionCache.current.get(term.toLowerCase());

            if (cached) {
                setBusy(false);

                if (selectFirst && cached.length) {
                    selectResult(cached[0]);
                } else {
                    setResults(cached);
                    setSuggestionsOpen(true);
                    setActiveResult(-1);
                    setMessage(
                        cached.length
                            ? ''
                            : 'No matching address found. Try a nearby barangay or select a point on the map.',
                    );
                }

                return;
            }

            const controller = new AbortController();
            request.current = controller;
            setBusy(true);
            setResults([]);
            setMessage('');

            try {
                const response = await fetch(
                    `/locations/search?${new URLSearchParams({ q: term })}`,
                    {
                        headers: { Accept: 'application/json' },
                        signal: controller.signal,
                    },
                );

                if (!response.ok) {
                    throw new Error(
                        response.status === 429
                            ? 'Too many searches. Please wait a minute before trying again.'
                            : 'Address lookup is unavailable. Try again or click the map.',
                    );
                }

                const data = (await response.json()) as { results: Result[] };

                if (controller.signal.aborted || pendingSearch.current) {
                    return;
                }

                suggestionCache.current.set(term.toLowerCase(), data.results);

                if (selectFirst && data.results.length) {
                    selectResult(data.results[0]);

                    return;
                }

                setResults(data.results);
                setSuggestionsOpen(true);
                setActiveResult(-1);
                setMessage(
                    data.results.length
                        ? ''
                        : 'No matching address found. Try a nearby barangay or select a point on the map.',
                );
            } catch (error) {
                if (!controller.signal.aborted && !pendingSearch.current) {
                    setMessage(
                        error instanceof Error
                            ? error.message
                            : 'Address lookup failed.',
                    );
                }
            } finally {
                if (request.current === controller) {
                    request.current = null;
                }

                if (!controller.signal.aborted) {
                    setBusy(false);
                }

                const next = pendingSearch.current;
                pendingSearch.current = null;

                if (next && active.current) {
                    void searchLocations(next.term, next.selectFirst);
                }
            }
        },
        [selectResult],
    );

    useEffect(() => {
        if (
            readOnly ||
            query.trim().length === 0 ||
            query === selectedLabel.current
        ) {
            return;
        }

        debounce.current = setTimeout(
            () => void search(query),
            suggestionCache.current.has(query.trim().toLowerCase()) ? 0 : 150,
        );

        return () => {
            if (debounce.current) {
                clearTimeout(debounce.current);
            }
        };
    }, [query, readOnly, search]);

    const submitSearch = () => {
        if (debounce.current) {
            clearTimeout(debounce.current);
        }

        if (suggestionsOpen && results.length) {
            selectResult(results[activeResult >= 0 ? activeResult : 0]);
        } else {
            void search(query.trim() || address.trim(), true);
        }
    };

    return (
        <div className="space-y-3 rounded-2xl border border-emerald-100 bg-emerald-50/30 p-4">
            <p className="font-semibold text-slate-900">Locate your farmland</p>
            {!readOnly && (
                <>
                    <button
                        type="button"
                        disabled={locating || busy}
                        onClick={locate}
                        className="rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        {locating ? 'Locating...' : 'Use my current location'}
                    </button>
                    <p className="text-xs text-slate-600">
                        Use current location while at the farmland. Or enter its
                        address below and select a suggestion. Address searches
                        are provided by Photon / OpenStreetMap, with Esri as a
                        backup.
                    </p>
                    <div
                        className="relative"
                        onBlur={(event) => {
                            if (
                                !event.currentTarget.contains(
                                    event.relatedTarget,
                                )
                            ) {
                                setSuggestionsOpen(false);
                            }
                        }}
                    >
                        <input
                            aria-label="Farmland address search"
                            role="combobox"
                            aria-autocomplete="list"
                            aria-expanded={suggestionsOpen && query.trim().length > 0}
                            aria-controls={resultsId}
                            aria-activedescendant={
                                suggestionsOpen && activeResult >= 0
                                    ? `${resultsId}-${activeResult}`
                                    : undefined
                            }
                            value={query}
                            onFocus={() => setSuggestionsOpen(true)}
                            onChange={(event) => {
                                if (debounce.current) {
                                    clearTimeout(debounce.current);
                                }

                                setResults([]);
                                setActiveResult(-1);
                                setMessage('');
                                selectedLabel.current = '';
                                setSuggestionsOpen(true);
                                setQuery(event.target.value);
                                pendingSearch.current = null;

                                if (!event.target.value.trim()) {
                                    request.current?.abort();
                                    setBusy(false);
                                }
                            }}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    event.preventDefault();
                                    submitSearch();
                                } else if (event.key === 'Escape') {
                                    event.preventDefault();
                                    setSuggestionsOpen(false);
                                } else if (
                                    (event.key === 'ArrowDown' ||
                                        event.key === 'ArrowUp') &&
                                    results.length
                                ) {
                                    event.preventDefault();
                                    setSuggestionsOpen(true);
                                    setActiveResult((index) =>
                                        event.key === 'ArrowDown'
                                            ? (index + 1) % results.length
                                            : (index <= 0
                                                  ? results.length
                                                  : index) - 1,
                                    );
                                }
                            }}
                            placeholder={
                                address ||
                                'Barangay, municipality, province, Philippines'
                            }
                            maxLength={250}
                            className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white py-3.5 pr-12 pl-12 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                        />
                        <button
                            type="button"
                            disabled={locating}
                            aria-label="Search address and move map"
                            onClick={submitSearch}
                            className="absolute top-2 left-2 flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 hover:bg-emerald-50 disabled:opacity-50"
                        >
                            <Search className="h-4 w-4" aria-hidden="true" />
                        </button>
                        {query && (
                            <button
                                type="button"
                                aria-label="Clear address search"
                                onClick={() => {
                                    request.current?.abort();
                                    pendingSearch.current = null;

                                    if (debounce.current) {
                                        clearTimeout(debounce.current);
                                    }

                                    selectedLabel.current = '';
                                    setQuery('');
                                    setResults([]);
                                    setBusy(false);
                                    setActiveResult(-1);
                                    setSuggestionsOpen(false);
                                    setMessage('');
                                }}
                                className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                            >
                                <X className="h-5 w-5" aria-hidden="true" />
                            </button>
                        )}
                        {suggestionsOpen && query.trim().length > 0 && (
                            <div className="absolute top-full right-0 left-0 z-[1000] mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl ring-1 ring-black/5">
                                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
                                    <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                                        {busy ? 'Searching places' : results.length ? 'Choose a place' : 'Place suggestions'}
                                    </span>
                                    <span className="text-xs text-slate-400">
                                        {busy ? 'Please wait…' : results.length ? `${results.length} results` : ''}
                                    </span>
                                </div>
                                {busy ? (
                                    <p role="status" className="px-4 py-4 text-sm text-slate-600">
                                        Looking up “{query.trim()}”…
                                    </p>
                                ) : results.length > 0 ? (
                                    <ul
                                        id={resultsId}
                                        role="listbox"
                                        aria-label="Suggested places"
                                        className="max-h-72 overflow-y-auto p-2"
                                    >
                                        {results.map((result, index) => (
                                            <li key={index}>
                                                <button
                                                    type="button"
                                                    id={`${resultsId}-${index}`}
                                                    role="option"
                                                    aria-selected={activeResult === index}
                                                    onMouseDown={(event) => event.preventDefault()}
                                                    onClick={() => selectResult(result)}
                                                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left text-sm transition hover:bg-emerald-50 ${activeResult === index ? 'bg-emerald-50 text-slate-950' : 'text-slate-700'}`}
                                                >
                                                    <Search className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                                                    <span className="leading-5">{result.label}</span>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p role="status" className="px-4 py-4 text-sm text-slate-600">
                                        {message || 'Type a place name to see suggestions.'}
                                    </p>
                                )}
                                {results.length > 0 && !busy && (
                                    <p className="border-t border-slate-100 px-4 py-2 text-xs text-slate-500">
                                        Select a result to move the map and pin.
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </>
            )}
            <p role="status" className="text-sm text-slate-600">
                {message}
            </p>
            {accuracy !== null && (
                <p className="text-xs text-amber-800">
                    Device-reported accuracy: approximately{' '}
                    {Math.round(accuracy)} meters. The circle shows the
                    uncertainty area.
                </p>
            )}
            {onBoundaryChange && !readOnly && (
                <div className="space-y-2">
                    <p className="text-sm font-semibold text-slate-900">
                        Field boundary
                    </p>
                    <p className="text-xs text-slate-600">
                        Click Draw boundary and trace the field edge one corner at a time. Drag any corner to refine it. Add at least three corners, then finish the outline.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setDrawing(!drawing)}
                            disabled={drawing && boundary.length < 3}
                            className="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
                        >
                            <span className="inline-flex items-center gap-1.5">
                                {drawing ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <PencilRuler className="h-3.5 w-3.5" aria-hidden="true" />}
                                {drawing ? 'Finish boundary' : boundary.length ? 'Add corners' : 'Draw boundary'}
                            </span>
                        </button>
                        <button
                            type="button"
                            disabled={!boundary.length}
                            onClick={() =>
                                onBoundaryChange(boundary.slice(0, -1))
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />Undo last corner
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                onBoundaryChange([]);
                                setDrawing(false);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 hover:bg-rose-50"
                        >
                            <Trash2 className="h-3.5 w-3.5 text-slate-800" aria-hidden="true" />Clear boundary
                        </button>
                    </div>
                    <p role="status" className="text-xs text-emerald-800">
                        {boundary.length} corners selected.{' '}
                        {drawing
                            ? 'Click the map to add corners.'
                            : 'Only the outlined area will be highlighted.'}
                    </p>
                </div>
            )}
            {onBoundaryChange && boundary.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                        <p className="text-xs font-medium text-slate-500">Area</p>
                        <p className="mt-1 text-base font-bold text-slate-900">{measurements ? formatArea(measurements.area) : 'Add 3 corners to measure'}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                        <p className="text-xs font-medium text-slate-500">Perimeter</p>
                        <p className="mt-1 text-base font-bold text-slate-900">{measurements ? formatPerimeter(measurements.perimeter) : 'Add 3 corners to measure'}</p>
                    </div>
                </div>
            )}
            {existingZones.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                    <p className="text-sm text-amber-950">
                        <strong>{existingZones.length} existing {existingZones.length === 1 ? 'zone' : 'zones'}</strong> shown with orange outlines. New boundaries cannot overlap them.
                    </p>
                    <button
                        type="button"
                        onClick={() => setFitZonesRequest((request) => request + 1)}
                        className="shrink-0 rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100"
                    >
                        Show existing zones
                    </button>
                </div>
            )}
            <div className="relative z-0 overflow-hidden rounded-xl border border-slate-200">
                <MapContainer
                    center={
                        point
                            ? [point.latitude, point.longitude]
                            : [14.07, 120.63]
                    }
                    zoom={point ? 17 : 11}
                    maxZoom={19}
                    style={{ height: 440, width: '100%' }}
                    scrollWheelZoom={false}
                >
                    <MapTypeControl satellite={satellite} onChange={setSatellite} />
                    <TileLayer
                        key={satellite ? 'satellite' : 'street'}
                        url={satellite
                            ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
                            : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'}
                        detectRetina={false}
                        maxNativeZoom={19}
                        maxZoom={19}
                        attribution={satellite
                            ? 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community'
                            : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}
                    />
                    <MapPosition
                        point={point}
                        onChange={
                            drawing && onBoundaryChange
                                ? (corner) =>
                                      onBoundaryChange([...boundary, corner])
                                : choose
                        }
                        readOnly={readOnly}
                    />
                    <FitExistingZones
                        zones={existingZones}
                        request={fitZonesRequest}
                    />
                    {existingZones.map((existing) => (
                        <GeoJSON
                            key={`${existing.id}-${JSON.stringify(existing.boundary_geojson)}`}
                            data={existing.boundary_geojson}
                            style={{
                                color: '#c2410c',
                                fillColor: '#fb923c',
                                fillOpacity: 0.3,
                                weight: 4,
                                dashArray: '8 5',
                            }}
                            interactive={false}
                        >
                            <Tooltip permanent direction="center">
                                {existing.name}
                            </Tooltip>
                        </GeoJSON>
                    ))}
                    {point && (
                        <Marker
                            position={[point.latitude, point.longitude]}
                            icon={pin}
                            draggable={!readOnly && !drawing}
                            eventHandlers={{
                                dragend: (event) => {
                                    const position = event.target.getLatLng();
                                    choose({
                                        latitude: position.lat,
                                        longitude: position.lng,
                                    });
                                },
                            }}
                        />
                    )}
                    {boundary.length >= 3 && (
                        <Polygon
                            positions={boundary.map((corner) => [
                                corner.latitude,
                                corner.longitude,
                            ])}
                            pathOptions={{ color: '#047857', fillOpacity: 0.2 }}
                        />
                    )}
                    {boundary.length === 2 && (
                        <Polyline
                            positions={boundary.map((corner) => [
                                corner.latitude,
                                corner.longitude,
                            ])}
                            pathOptions={{ color: '#047857' }}
                        />
                    )}
                    {boundary.map((corner, index) => (
                        <Marker
                            key={index}
                            position={[corner.latitude, corner.longitude]}
                            icon={boundaryVertex}
                            draggable={!readOnly && Boolean(onBoundaryChange) && !drawing}
                            eventHandlers={{
                                dragend: (event) => {
                                    const position = event.target.getLatLng();
                                    onBoundaryChange?.(boundary.map((current, pointIndex) => pointIndex === index
                                        ? { latitude: position.lat, longitude: position.lng }
                                        : current));
                                },
                            }}
                        />
                    ))}
                    {point && accuracy !== null && (
                        <Circle
                            center={[point.latitude, point.longitude]}
                            radius={accuracy}
                            pathOptions={{ color: '#047857', weight: 1 }}
                        />
                    )}
                </MapContainer>
            </div>
            <p className="text-xs text-slate-600">
                {readOnly
                    ? 'Saved location.'
                    : 'Click the map or drag the pin to confirm the location. Coordinates below update automatically. This pin marks a point, not a surveyed field boundary.'}
            </p>
        </div>
    );
}
