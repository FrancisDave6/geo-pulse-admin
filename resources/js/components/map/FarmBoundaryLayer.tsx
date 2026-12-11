import type { PathOptions } from 'leaflet';
import { divIcon, geoJSON } from 'leaflet';
import { useMemo } from 'react';
import { GeoJSON, Marker, Tooltip } from 'react-leaflet';
import type { MapFarmBoundary } from '@/types/gis';

interface FarmBoundaryLayerProps {
    farm: MapFarmBoundary;
    selected: boolean;
    dimmed: boolean;
    onSelect: (farmId: number) => void;
}

export default function FarmBoundaryLayer({ farm, selected, dimmed, onSelect }: FarmBoundaryLayerProps) {
    const center = useMemo(() => {
        const bounds = geoJSON(farm.geometry).getBounds();
        return bounds.isValid() ? bounds.getCenter() : null;
    }, [farm.geometry]);
    const markerIcon = useMemo(() => divIcon({
        className: '',
        html: `<span style="display:block;width:14px;height:14px;border:3px solid white;border-radius:50%;background:${selected ? '#1d4ed8' : '#2563eb'};box-shadow:0 1px 5px #334155"></span>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
    }), [selected]);
    const pathOptions: PathOptions = {
        color: selected ? '#1d4ed8' : '#2563eb',
        opacity: dimmed ? 0.3 : 0.95,
        weight: selected ? 4 : 3,
        dashArray: selected ? '10 5' : '7 7',
        fill: false,
        interactive: true,
    };

    return (
        <>
            <GeoJSON
                key={`${farm.id}-${JSON.stringify(farm.geometry)}`}
                data={farm.geometry}
                style={() => pathOptions}
                eventHandlers={{ click: () => onSelect(farm.id) }}
                bubblingMouseEvents={false}
            >
                <Tooltip sticky direction="top" opacity={0.98}>
                    <div className="min-w-36">
                    <p className="font-semibold text-slate-900">{farm.name}</p>
                    <p className="mt-0.5 text-xs text-slate-600">Farm boundary · Click to show its zones</p>
                    </div>
                </Tooltip>
            </GeoJSON>
            {center && (
                <Marker
                    position={center}
                    icon={markerIcon}
                    title={farm.name}
                    eventHandlers={{ click: () => onSelect(farm.id) }}
                >
                    <Tooltip direction="top" offset={[0, -8]} opacity={0.98}>
                        <span className="font-semibold text-slate-900">{farm.name}</span>
                    </Tooltip>
                </Marker>
            )}
        </>
    );
}
