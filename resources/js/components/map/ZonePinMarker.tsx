import { divIcon, geoJSON } from 'leaflet';
import { useMemo } from 'react';
import { Marker, Popup, Tooltip, useMap } from 'react-leaflet';
import type { MapZone } from '@/types/gis';

const cropIndicators = {
    growing: {
        label: 'Growing',
        path: '<path d="M12 21v-9M12 16C5 16 3 12 3 6c6 0 9 3 9 8M12 12c0-6 3-9 9-9 0 6-3 9-9 9"/>',
    },
    ready_for_harvest: {
        label: 'Ready for harvest',
        path: '<path d="m5 12 4 4L19 6M5 21h14"/>',
    },
    harvested: {
        label: 'Harvested',
        path: '<path d="m5 12 4 4L19 6"/><circle cx="12" cy="12" r="10"/>',
    },
    failed: {
        label: 'Failed',
        path: '<path d="m8 8 8 8m0-8-8 8"/><circle cx="12" cy="12" r="10"/>',
    },
} as const;

export default function ZonePinMarker({
    zone,
    onSelect,
    selected = false,
}: {
    zone: MapZone;
    onSelect: (zoneId: number) => void;
    selected?: boolean;
}) {
    const map = useMap();
    const cropIndicator = selected
        ? cropIndicators[zone.cropStatus]
        : undefined;
    const cropBadge = cropIndicator
        ? `<div class="zone-crop-indicator zone-crop-${zone.cropStatus}" title="Crop status: ${cropIndicator.label}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${cropIndicator.path}</svg>${cropIndicator.label}</div>`
        : '';
    const sensorStatus = useMemo(() => {
        const online = zone.sensors.filter((sensor) =>
            ['online', 'healthy', 'warning', 'critical'].includes(
                sensor.status.toLowerCase(),
            ),
        );

        if (!online.length) {
            return null;
        }

        if (
            online.some(
                (sensor) =>
                    sensor.status.toLowerCase() === 'critical' ||
                    sensor.latestReading?.status?.toLowerCase() ===
                        'critical' ||
                    (sensor.unresolvedAlertCount > 0 &&
                        zone.status === 'Critical'),
            )
        ) {
            return 'Critical';
        }

        if (
            online.some(
                (sensor) =>
                    sensor.status.toLowerCase() === 'warning' ||
                    ['warning', 'critical'].includes(
                        sensor.latestReading?.status?.toLowerCase() ?? '',
                    ) ||
                    sensor.latestReading?.isValid === false ||
                    sensor.unresolvedAlertCount > 0,
            )
        ) {
            return 'Warning';
        }

        return 'Online';
    }, [zone.sensors, zone.status]);
    const conditionColor = {
        Healthy: '#047857',
        Warning: '#b45309',
        Critical: '#be123c',
        Inactive: '#64748b',
        Unavailable: '#64748b',
    }[zone.status];
    const pinIcon = useMemo(
        () =>
            divIcon({
                className: 'zone-map-pin',
                html: `<span aria-hidden="true" style="background:${conditionColor}"></span>${cropBadge}${sensorStatus ? `<div class="zone-sensor-indicator zone-sensor-${sensorStatus.toLowerCase()}" title="Sensor ${sensorStatus.toLowerCase()}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>${sensorStatus}</div>` : ''}`,
                iconSize: [28, 36],
                iconAnchor: [14, 36],
                popupAnchor: [0, -34],
            }),
        [sensorStatus, cropBadge, conditionColor],
    );
    const center = useMemo(() => {
        const bounds = geoJSON(zone.geometry).getBounds();

        return bounds.isValid() ? bounds.getCenter() : null;
    }, [zone.geometry]);

    if (center === null) {
        return null;
    }

    return (
        <Marker
            position={center}
            icon={pinIcon}
            title={`${zone.name}${sensorStatus ? ` — Sensor ${sensorStatus.toLowerCase()}` : ''}`}
            eventHandlers={{
                click: () => {
                    onSelect(zone.id);
                    map.fitBounds(geoJSON(zone.geometry).getBounds(), {
                        padding: [44, 44],
                        maxZoom: 19,
                    });
                },
            }}
        >
            <Popup>
                <div className="min-w-44">
                    <p className="font-semibold text-slate-900">{zone.name}</p>
                    <p className="mt-1 text-xs font-semibold">
                        Condition: {zone.status} |{' '}
                        {zone.condition?.index != null
                            ? `${zone.condition.index}/100`
                            : 'Index unavailable'}
                    </p>
                    {cropIndicator && (
                        <p className="mt-1 text-xs font-semibold">
                            Crop status: {cropIndicator.label}
                        </p>
                    )}
                    {sensorStatus && (
                        <p className="mt-1 text-xs font-semibold">
                            Sensor status: {sensorStatus}
                        </p>
                    )}
                    <p className="mt-1 text-xs text-slate-500">
                        {zone.sensorCount} sensor
                        {zone.sensorCount === 1 ? '' : 's'}
                    </p>
                    <button
                        type="button"
                        onClick={() => onSelect(zone.id)}
                        className="mt-3 text-xs font-bold text-emerald-700"
                    >
                        Inspect zone →
                    </button>
                </div>
            </Popup>
            {zone.onlineSensorCount > 0 && (
                <Tooltip permanent direction="top" offset={[0, -38]}>
                    {zone.onlineSensorCount} online
                </Tooltip>
            )}
        </Marker>
    );
}
