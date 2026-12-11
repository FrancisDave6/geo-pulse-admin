import 'leaflet/dist/leaflet.css';

import { geoJSON } from 'leaflet';
import type { Map as LeafletMap } from 'leaflet';
import {
    AlertCircle,
    LoaderCircle,
    Map,
    RefreshCw,
    Satellite,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
    MapContainer,
    ScaleControl,
    TileLayer,
    useMap,
    ZoomControl,
} from 'react-leaflet';
import SensorMarker from '@/components/map/SensorMarker';
import FarmBoundaryLayer from '@/components/map/FarmBoundaryLayer';
import ZoneLayer from '@/components/map/ZoneLayer';
import ZonePinMarker from '@/components/map/ZonePinMarker';
import type { MapFarmBoundary, MapZone } from '@/types/gis';

const initialCenter: [number, number] = [0, 0];
const initialZoom = 2;

const mapStyles = {
    roadmap: {
        label: 'Map',
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    },
    satellite: {
        label: 'Satellite',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles &copy; Esri',
    },
} as const;

type MapStyle = keyof typeof mapStyles;

function isOnlineSensor(status: string): boolean {
    return ['online', 'healthy', 'warning', 'critical'].includes(
        status.toLowerCase(),
    );
}

interface FarmMapProps {
    zones: MapZone[];
    farms: MapFarmBoundary[];
    selectedFarmId: number | null;
    selectedZone: MapZone | null;
    showAllFields: boolean;
    resetVersion: number;
    onZoneSelect: (zoneId: number) => void;
    onFarmSelect: (farmId: number) => void;
}

function fitZones(map: LeafletMap, zones: MapZone[], farms: MapFarmBoundary[]): void {
    if (zones.length === 0 && farms.length === 0) {
        map.setView(initialCenter, initialZoom);

        return;
    }

    const bounds = geoJSON(zones.map((zone) => zone.geometry).concat(farms.map((farm) => farm.geometry))).getBounds();

    if (bounds.isValid()) {
        map.fitBounds(bounds, {
            padding: [44, 44],
            maxZoom: zones.length === 1 ? 16 : 14,
        });
    }
}

interface MapViewportProps {
    zones: MapZone[];
    farms: MapFarmBoundary[];
    focusedFarm: MapFarmBoundary | null;
    resetVersion: number;
}

function MapViewport({ zones, farms, focusedFarm, resetVersion }: MapViewportProps) {
    const map = useMap();
    const initialFitComplete = useRef(false);

    useEffect(() => {
        const observer = new ResizeObserver(() => {
            map.invalidateSize({ pan: false });
        });

        observer.observe(map.getContainer());

        return () => observer.disconnect();
    }, [map]);

    useEffect(() => {
        if (initialFitComplete.current) {
            return;
        }

        fitZones(map, zones, farms);
        initialFitComplete.current = true;
    }, [map, zones, farms]);

    useEffect(() => {
        if (resetVersion > 0) {
            fitZones(map, zones, farms);
        }
    }, [map, resetVersion, zones, farms]);

    useEffect(() => {
        if (!focusedFarm) return;
        const bounds = geoJSON(focusedFarm.geometry).getBounds();
        if (bounds.isValid()) map.fitBounds(bounds, { padding: [52, 52], maxZoom: 17 });
    }, [map, focusedFarm]);

    return null;
}

export default function FarmMap({
    zones,
    farms,
    selectedFarmId,
    selectedZone,
    showAllFields,
    resetVersion,
    onZoneSelect,
    onFarmSelect,
}: FarmMapProps) {
    const [tileState, setTileState] = useState<'loading' | 'ready' | 'error'>(
        'loading',
    );
    const [tileVersion, setTileVersion] = useState(0);
    const loadedTiles = useRef(0);
    const [mapStyle, setMapStyle] = useState<MapStyle>('roadmap');

    const retryTiles = () => {
        setTileState('loading');
        setTileVersion((version) => version + 1);
    };

    const chooseMapStyle = (style: MapStyle) => {
        if (style === mapStyle) {
            return;
        }

        setTileState('loading');
        setMapStyle(style);
    };

    const zonesToRender = useMemo(() => {
        if (selectedZone === null || showAllFields) {
            return zones;
        }

        return [selectedZone];
    }, [selectedZone, showAllFields, zones]);
    const hasNoZones = zones.length === 0 && farms.length === 0;
    const visibleSensors = useMemo(
        () =>
            zonesToRender.flatMap((zone) =>
                zone.sensors
                    .filter((sensor) => isOnlineSensor(sensor.status))
                    .map((sensor) => ({
                        sensor,
                        fallbackPosition: zone.center
                            ? ([
                                  zone.center.latitude,
                                  zone.center.longitude,
                              ] as [number, number])
                            : null,
                    })),
            ),
        [zonesToRender],
    );

    return (
        <div
            className="relative h-[min(58vh,620px)] min-h-[440px] min-w-0 overflow-hidden bg-slate-100 xl:h-full xl:min-h-0"
            aria-busy={tileState === 'loading'}
        >
            <MapContainer
                center={initialCenter}
                zoom={initialZoom}
                maxZoom={19}
                zoomControl={false}
                scrollWheelZoom
                className="h-full w-full"
            >
                <MapViewport
                    zones={zones}
                    farms={farms}
                    focusedFarm={farms.find((farm) => farm.id === selectedFarmId) ?? null}
                    resetVersion={resetVersion}
                />
                <TileLayer
                    key={`${mapStyle}-${tileVersion}`}
                    attribution={mapStyles[mapStyle].attribution}
                    url={mapStyles[mapStyle].url}
                    detectRetina={false}
                    maxNativeZoom={19}
                    maxZoom={19}
                    eventHandlers={{
                        loading: () => {
                            loadedTiles.current = 0;
                            setTileState('loading');
                        },
                        tileload: () => {
                            loadedTiles.current += 1;
                            setTileState('ready');
                        },
                        load: () => setTileState(loadedTiles.current > 0 ? 'ready' : 'error'),
                    }}
                />
                <ScaleControl position="bottomleft" />
                <ZoomControl position="bottomright" />

                {farms.map((farm) => (
                    <FarmBoundaryLayer
                        key={`farm-${farm.id}`}
                        farm={farm}
                        selected={farm.id === selectedFarmId}
                        dimmed={selectedFarmId !== null && farm.id !== selectedFarmId}
                        onSelect={onFarmSelect}
                    />
                ))}

                {zonesToRender.map((zone) => (
                    <ZoneLayer
                        key={zone.id}
                        zone={zone}
                        selected={zone.id === selectedZone?.id}
                        dimmed={
                            selectedZone !== null && zone.id !== selectedZone.id
                        }
                        onSelect={onZoneSelect}
                    />
                ))}

                {zonesToRender.map((zone) => (
                    <ZonePinMarker
                        key={`pin-${zone.id}`}
                        zone={zone}
                        selected={zone.id === selectedZone?.id}
                        onSelect={onZoneSelect}
                    />
                ))}

                {visibleSensors.map(({ sensor, fallbackPosition }) => (
                    <SensorMarker
                        key={sensor.id}
                        sensor={sensor}
                        fallbackPosition={fallbackPosition}
                    />
                ))}

            </MapContainer>

            <div className="pointer-events-none absolute top-4 left-4 z-[500] max-w-[calc(100%-2rem)] rounded-xl border border-white/80 bg-white/95 px-3 py-2 shadow-sm backdrop-blur">
                <p className="text-xs font-semibold text-slate-700">
                    {hasNoZones
                        ? 'No mapped fields are available yet'
                        : selectedFarmId !== null
                          ? 'Blue dashed outline is the farm; colored shapes inside are its zones'
                        : selectedZone === null
                          ? `${visibleSensors.length} online sensor${visibleSensors.length === 1 ? '' : 's'} shown on the map`
                          : `${visibleSensors.length} online sensor${visibleSensors.length === 1 ? '' : 's'} shown in this field`}
                </p>
            </div>

            <div className="absolute top-4 right-4 z-[500] flex overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                <button
                    type="button"
                    onClick={() => chooseMapStyle('roadmap')}
                    aria-pressed={mapStyle === 'roadmap'}
                    className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold transition ${mapStyle === 'roadmap' ? 'bg-emerald-700 text-white' : 'text-slate-700 hover:bg-slate-50'}`}
                >
                    <Map className="h-3.5 w-3.5" aria-hidden="true" />
                    Map
                </button>
                <button
                    type="button"
                    onClick={() => chooseMapStyle('satellite')}
                    aria-pressed={mapStyle === 'satellite'}
                    className={`inline-flex items-center gap-2 border-l border-slate-200 px-3 py-2 text-xs font-semibold transition ${mapStyle === 'satellite' ? 'bg-emerald-700 text-white' : 'text-slate-700 hover:bg-slate-50'}`}
                >
                    <Satellite className="h-3.5 w-3.5" aria-hidden="true" />
                    Satellite
                </button>
            </div>

            {hasNoZones && tileState !== 'error' && (
                <div className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center p-5">
                    <div className="max-w-sm rounded-2xl border border-white/80 bg-white/95 p-5 text-center shadow-lg backdrop-blur">
                        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                            <AlertCircle
                                className="h-5 w-5"
                                aria-hidden="true"
                            />
                        </span>
                        <h2 className="mt-3 text-base font-bold text-slate-900">
                            No mapped fields yet
                        </h2>
                        <p className="mt-1.5 text-sm leading-6 text-slate-600">
                            The base map is ready. Add a zone with a valid
                            Polygon or MultiPolygon boundary to place a field
                            here.
                        </p>
                    </div>
                </div>
            )}

            {tileState === 'loading' && (
                <div className="pointer-events-none absolute inset-x-0 bottom-4 z-[500] flex justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/85 px-3 py-2 text-xs font-medium text-white shadow-lg">
                        <LoaderCircle
                            className="h-3.5 w-3.5 animate-spin"
                            aria-hidden="true"
                        />
                        Loading map tiles
                    </span>
                </div>
            )}

            {tileState === 'error' && (
                <div
                    role="alert"
                    className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center p-5"
                >
                    <div className="pointer-events-auto max-w-sm rounded-2xl bg-white p-5 text-center shadow-xl ring-1 ring-slate-200">
                        <AlertCircle
                            className="mx-auto h-7 w-7 text-amber-600"
                            aria-hidden="true"
                        />
                        <h2 className="mt-3 text-base font-bold text-slate-900">
                            {mapStyles[mapStyle].label} tiles could not load
                        </h2>
                        <p className="mt-1.5 text-sm leading-6 text-slate-500">
                            Check your connection, retry, or switch to the other map layer.
                        </p>
                        <button
                            type="button"
                            onClick={retryTiles}
                            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:ring-4 focus:ring-emerald-200 focus:outline-none"
                        >
                            <RefreshCw className="h-4 w-4" aria-hidden="true" />
                            Retry map
                        </button>
                        <button
                            type="button"
                            onClick={() => chooseMapStyle(mapStyle === 'satellite' ? 'roadmap' : 'satellite')}
                            className="mt-3 block w-full text-sm font-semibold text-emerald-700 hover:underline"
                        >
                            Switch to {mapStyle === 'satellite' ? 'street map' : 'satellite'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
