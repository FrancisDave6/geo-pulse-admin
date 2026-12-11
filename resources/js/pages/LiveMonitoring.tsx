import { Head, Link, router, usePoll } from '@inertiajs/react';
import { Activity, Search } from 'lucide-react';
import { useState } from 'react';
import EmptyState from '@/components/EmptyState';
import Pagination from '@/components/Pagination';
import AdminLayout from '@/layouts/AdminLayout';
import { formatDateTime, formatNumber } from '@/lib/formatters';
import type { Paginated, SensorDevice } from '@/types';

type MonitoredZone = {
    id: number;
    name: string;
    current_crop: string | null;
    connectivity: 'online' | 'offline';
    sensor_devices_count: number;
    farm: { farm_name: string; municipality: string | null } | null;
    sensor_devices: SensorDevice[];
};

type ReceivingZone = { id: number; name: string; farm: string | null } | null;

type Props = {
    monitoredZones: Paginated<MonitoredZone>;
    filters: { search: string; status: string; zone_id: number | null };
    zones: { id: number; name: string; farm?: { farm_name: string } | null }[];
    refreshedAt: string;
};
const badge = (value?: string | null) =>
    value === 'critical'
        ? 'bg-rose-100 text-rose-800'
        : value === 'warning'
          ? 'bg-amber-100 text-amber-800'
          : value === 'offline'
            ? 'bg-slate-200 text-slate-700'
            : 'bg-emerald-100 text-emerald-800';

export default function LiveMonitoring({
    monitoredZones,
    filters,
    zones,
    refreshedAt,
}: Props) {
    usePoll(10_000, { only: ['monitoredZones', 'zones', 'refreshedAt'] });
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [zoneId, setZoneId] = useState(filters.zone_id?.toString() ?? '');
    const apply = (event: React.FormEvent) => {
        event.preventDefault();
        router.get(
            '/live-monitoring',
            {
                search: search || undefined,
                status: status || undefined,
                zone_id: zoneId || undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    return (
        <AdminLayout>
            <Head title="Live Monitoring" />
            <div className="mx-auto max-w-[1540px] space-y-6 px-5 py-6 sm:px-7 lg:px-10 lg:py-9">
                <section className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6">
                    <p className="text-xs font-bold tracking-[.16em] text-emerald-700 uppercase">
                        System-wide supervision
                    </p>
                    <h1 className="mt-2 text-3xl font-bold text-slate-950">
                        Live sensor readings
                    </h1>
                    <p className="mt-2 text-sm text-slate-600">
                        Review the latest telemetry for all authorized farms and
                        zones. Online means the device communicated within the
                        configured timeout. Older readings remain visible for
                        offline devices.
                    </p>
                    <p className="mt-2 text-xs text-slate-500" role="status">
                        Refreshes every 10 seconds while this page is active.
                        Last updated: {formatDateTime(refreshedAt)}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-emerald-800">
                        {monitoredZones.total} zones in this view
                    </p>
                </section>
                <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <form
                        onSubmit={apply}
                        className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row"
                    >
                        <label className="relative flex-1">
                            <Search className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 py-2.5 pr-3 pl-9 text-sm"
                                placeholder="Search zones, farms, locations, crops, or sensors"
                            />
                        </label>
                        <select
                            aria-label="Filter by zone"
                            value={zoneId}
                            onChange={(e) => setZoneId(e.target.value)}
                            className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                        >
                            <option value="">All zones</option>
                            {zones.map((zone) => (
                                <option key={zone.id} value={zone.id}>
                                    {zone.farm?.farm_name} / {zone.name}
                                </option>
                            ))}
                        </select>
                        <select
                            aria-label="Filter by sensor condition"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="rounded-xl border border-slate-200 px-3 text-sm"
                        >
                            <option value="">All conditions</option>
                            <option value="online">Online</option>
                            <option value="offline">Offline / no data</option>
                        </select>
                        <button className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white">
                            Apply
                        </button>
                    </form>
                    {monitoredZones.data.length === 0 ? (
                        <EmptyState
                            icon={Activity}
                            title="No zones match this view"
                            description="Try a different condition or search term."
                        />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-5 py-4">
                                            Field / zone
                                        </th>
                                        <th className="px-5 py-4">Sensor</th>
                                        <th className="px-5 py-4">
                                            Latest reading
                                        </th>
                                        <th className="px-5 py-4">NPK</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4">Updated</th>
                                        <th className="px-5 py-4">Readings</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {monitoredZones.data.flatMap((zone) => {
                                        const devices = zone.sensor_devices;

                                        if (devices.length === 0) {
                                            return [
                                                <tr key={`zone-${zone.id}`}>
                                                    <td className="px-5 py-4 font-medium text-slate-800">
                                                        {zone.name}
                                                        <p className="mt-1 text-xs text-slate-500">
                                                            {zone.farm
                                                                ?.farm_name ??
                                                                'No farm linked'}
                                                            {zone.farm
                                                                ?.municipality
                                                                ? ` / ${zone.farm.municipality}`
                                                                : ''}
                                                        </p>
                                                    </td>
                                                    <td
                                                        colSpan={6}
                                                        className="px-5 py-4 text-slate-500"
                                                    >
                                                        Offline / no readings
                                                        received for this zone
                                                        yet.
                                                        <Link
                                                            href={`/sensor-readings?zone_id=${zone.id}`}
                                                            className="mt-2 block font-semibold text-emerald-800"
                                                        >
                                                            Reading history
                                                        </Link>
                                                    </td>
                                                </tr>,
                                            ];
                                        }

                                        return [
                                            <tr
                                                key={`heading-${zone.id}`}
                                                className="bg-emerald-50/60"
                                            >
                                                <td
                                                    colSpan={7}
                                                    className="px-5 py-3"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                                        <span className="font-semibold text-emerald-950">
                                                            {zone.name} /{' '}
                                                            {
                                                                zone.farm
                                                                    ?.farm_name
                                                            }{' '}
                                                            /{' '}
                                                            {zone.connectivity}
                                                        </span>
                                                        <span className="flex gap-4">
                                                            <Link
                                                                href={`/sensor-readings?zone_id=${zone.id}`}
                                                                className="font-semibold text-emerald-800"
                                                            >
                                                                Reading history
                                                            </Link>
                                                        </span>
                                                    </div>
                                                </td>
                                            </tr>,
                                            ...devices.map((sensor) => {
                                                const reading =
                                                    sensor.latest_reading;

                                                return (
                                                    <tr key={sensor.id}>
                                                        <td className="px-5 py-4 font-medium text-slate-800">
                                                            {zone.name}
                                                            <p className="mt-1 text-xs font-normal text-slate-500">
                                                                {zone.farm
                                                                    ?.farm_name ??
                                                                    'No farm linked'}
                                                                {zone.farm
                                                                    ?.municipality
                                                                    ? ` / ${zone.farm.municipality}`
                                                                    : ''}
                                                            </p>
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <Link
                                                                href={`/sensors/${sensor.id}`}
                                                                className="font-semibold text-emerald-800"
                                                            >
                                                                {
                                                                    sensor.sensor_code
                                                                }
                                                            </Link>
                                                            <p className="mt-1 text-xs text-slate-500">
                                                                {sensor.device_name ??
                                                                    'Device'}
                                                            </p>
                                                            {(() => {
                                                                const receivingZone = sensor.receiving_zone as ReceivingZone;
                                                                return receivingZone ? (
                                                                    <p className="mt-1 text-xs font-medium text-emerald-700">
                                                                        Receiving in {receivingZone.name}
                                                                    </p>
                                                                ) : (
                                                                    <p className="mt-1 text-xs text-slate-400">
                                                                        No zone reading yet
                                                                    </p>
                                                                );
                                                            })()}
                                                        </td>
                                                        <td className="px-5 py-4 text-slate-600">
                                                            Moisture{' '}
                                                            {formatNumber(
                                                                reading?.soil_moisture ??
                                                                    null,
                                                                1,
                                                            )}{' '}
                                                            · pH{' '}
                                                            {formatNumber(
                                                                reading?.ph ??
                                                                    null,
                                                                1,
                                                            )}
                                                            <p className="mt-1 text-xs">
                                                                Soil temp{' '}
                                                                {formatNumber(
                                                                    reading?.soil_temperature ??
                                                                        null,
                                                                    1,
                                                                )}
                                                                °
                                                            </p>
                                                            <p className="mt-1 text-xs">
                                                                Air temp{' '}
                                                                {formatNumber(
                                                                    reading?.air_temperature ??
                                                                        null,
                                                                    1,
                                                                )}{' '}
                                                                C{' / '}Humidity{' '}
                                                                {formatNumber(
                                                                    reading?.humidity ??
                                                                        null,
                                                                    1,
                                                                )}
                                                                %
                                                            </p>
                                                            {reading &&
                                                                !reading.is_valid && (
                                                                    <p className="mt-1 text-xs font-semibold text-amber-700">
                                                                        Reading
                                                                        flagged
                                                                        as
                                                                        invalid
                                                                    </p>
                                                                )}
                                                        </td>
                                                        <td className="px-5 py-4 text-slate-600">
                                                            {reading
                                                                ? `${reading.nitrogen ?? '—'} / ${reading.phosphorus ?? '—'} / ${reading.potassium ?? '—'}`
                                                                : 'No data'}
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <span
                                                                className={`rounded-full px-2.5 py-1 text-xs font-bold ${badge(sensor.status)}`}
                                                            >
                                                                {sensor.status ??
                                                                    'no data'}
                                                            </span>
                                                        </td>
                                                        <td className="px-5 py-4 text-slate-500">
                                                            {formatDateTime(
                                                                reading?.recorded_at ??
                                                                    sensor.last_seen_at,
                                                            )}
                                                        </td>
                                                        <td className="px-5 py-4">
                                                            <Link
                                                                href={`/sensor-readings?sensor_id=${sensor.id}`}
                                                                className="block font-semibold text-emerald-800"
                                                            >
                                                                View history
                                                            </Link>
                                                            {reading && (
                                                                <a
                                                                    href={`/sensor-readings/${reading?.id}/export?format=csv`}
                                                                    className="mt-2 block font-semibold text-emerald-800"
                                                                    aria-label={`Export latest reading for ${sensor.sensor_code} as CSV`}
                                                                >
                                                                    Export CSV
                                                                </a>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            }),
                                        ];
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <Pagination paginator={monitoredZones} />
                </section>
            </div>
        </AdminLayout>
    );
}
