import { Link, router } from '@inertiajs/react';
import {
    Activity,
    AlertTriangle,
    CheckCircle2,
    Clock3,
    Cpu,
    MapPin,
    Plus,
    Search,
    ShieldAlert,
    Wrench,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEventHandler } from 'react';
import EmptyState from '@/components/EmptyState';
import FlashMessages from '@/components/FlashMessages';
import Pagination from '@/components/Pagination';
import AdminLayout from '@/layouts/AdminLayout';
import { formatDateTime, formatNumber } from '@/lib/formatters';
import type { Farm, Paginated, SensorDevice } from '@/types';

type FarmOption = Pick<Farm, 'id' | 'farm_name' | 'municipality' | 'province'>;
type HealthStatus =
    'healthy' | 'warning' | 'critical' | 'offline' | 'maintenance';

interface Props {
    sensors: Paginated<SensorDevice>;
    summary: {
        total: number;
        healthy: number;
        warning: number;
        critical: number;
        offline: number;
        maintenance: number;
    };
    filters: {
        search: string | null;
        status: string | null;
        farm_id: number | null;
    };
    farms: FarmOption[];
}

const badge: Record<HealthStatus, string> = {
    healthy: 'bg-emerald-50 text-emerald-800 ring-emerald-100',
    warning: 'bg-amber-50 text-amber-800 ring-amber-100',
    critical: 'bg-rose-50 text-rose-800 ring-rose-100',
    offline: 'bg-slate-100 text-slate-700 ring-slate-200',
    maintenance: 'bg-violet-50 text-violet-800 ring-violet-100',
};

const summaryCards = [
    {
        key: 'total',
        label: 'Registered sensors',
        icon: Cpu,
        color: 'bg-slate-100 text-slate-700',
    },
    {
        key: 'healthy',
        label: 'Healthy',
        icon: CheckCircle2,
        color: 'bg-emerald-50 text-emerald-700',
    },
    {
        key: 'warning',
        label: 'Warning',
        icon: AlertTriangle,
        color: 'bg-amber-50 text-amber-700',
    },
    {
        key: 'critical',
        label: 'Critical',
        icon: ShieldAlert,
        color: 'bg-rose-50 text-rose-700',
    },
    {
        key: 'offline',
        label: 'Offline',
        icon: Activity,
        color: 'bg-slate-100 text-slate-700',
    },
    {
        key: 'maintenance',
        label: 'Under maintenance',
        icon: Wrench,
        color: 'bg-violet-50 text-violet-700',
    },
] as const;

export default function SensorIndexPage({
    sensors,
    summary,
    filters,
    farms,
}: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    const [farmId, setFarmId] = useState(filters.farm_id?.toString() ?? '');

    const apply: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        router.get(
            '/sensors',
            {
                search: search.trim() || undefined,
                status: status || undefined,
                farm_id: farmId || undefined,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const retire = (sensor: SensorDevice) => {
        if (
            window.confirm(
                `Retire ${sensor.device_name || sensor.sensor_code}? Its history will be preserved.`,
            )
        ) {
            router.patch(
                `/sensors/${sensor.id}/lifecycle`,
                { action: 'retire' },
                { preserveScroll: true },
            );
        }
    };

    const setMaintenance = (
        sensor: SensorDevice,
        action: 'maintenance' | 'resume',
    ) => {
        const message =
            action === 'maintenance'
                ? 'Mark this sensor under maintenance?'
                : 'Return this sensor to monitoring? It will stay offline until it reports valid readings.';
        if (window.confirm(message))
            router.patch(
                `/sensors/${sensor.id}/lifecycle`,
                { action },
                { preserveScroll: true },
            );
    };

    return (
        <AdminLayout>
            <div className="mx-auto max-w-[1540px] space-y-6 px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9">
                <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-xs font-bold tracking-[.16em] text-emerald-700 uppercase">
                            Device operations
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                            Sensor Monitoring
                        </h1>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                            Check device connectivity, field assignment, latest
                            readings, and registration details. New devices stay
                            offline until they report valid telemetry.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link
                            href="/live-monitoring"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Live readings
                        </Link>
                        <Link
                            href="/sensors/create"
                            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                        >
                            <Plus className="h-4 w-4" />
                            Add sensor
                        </Link>
                    </div>
                </header>

                <FlashMessages />

                <section
                    aria-label="Sensor status summary"
                    className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6"
                >
                    {summaryCards.map(({ key, label, icon: Icon, color }) => (
                        <article
                            key={key}
                            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span
                                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${color}`}
                                >
                                    <Icon className="h-[18px] w-[18px]" />
                                </span>
                                <span className="text-right text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                                    {label}
                                </span>
                            </div>
                            <p className="mt-3 text-2xl font-bold text-slate-950 tabular-nums">
                                {summary[key]}
                            </p>
                        </article>
                    ))}
                </section>

                <section className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-sm">
                    <form
                        onSubmit={apply}
                        className="grid gap-3 border-b border-slate-100 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[minmax(0,1fr)_12rem_13rem_auto] lg:items-center"
                    >
                        <label className="relative min-w-0 sm:col-span-2 lg:col-span-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                className="w-full rounded-xl border border-slate-200 py-2.5 pr-3.5 pl-10 text-sm outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                placeholder="Search sensor code, name, or hardware ID"
                                aria-label="Search sensors"
                            />
                        </label>
                        <select
                            value={status}
                            onChange={(event) => setStatus(event.target.value)}
                            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700"
                            aria-label="Filter by sensor status"
                        >
                            <option value="">All statuses</option>
                            <option value="healthy">Healthy</option>
                            <option value="warning">Warning</option>
                            <option value="critical">Critical</option>
                            <option value="offline">Offline</option>
                            <option value="maintenance">
                                Under maintenance
                            </option>
                        </select>
                        <select
                            value={farmId}
                            onChange={(event) => setFarmId(event.target.value)}
                            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700"
                            aria-label="Filter by farm"
                        >
                            <option value="">All farms</option>
                            {farms.map((farm) => (
                                <option key={farm.id} value={farm.id}>
                                    {farm.farm_name}
                                </option>
                            ))}
                        </select>
                        <button
                            type="submit"
                            className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                        >
                            Apply filters
                        </button>
                    </form>

                    {sensors.data.length === 0 ? (
                        <EmptyState
                            icon={Cpu}
                            title="No registered sensors"
                            description="Add a sensor to begin tracking its field assignment and communication status."
                        />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1180px] text-left text-sm">
                                <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-bold tracking-wide text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-5 py-3.5">Sensor</th>
                                        <th className="px-5 py-3.5">
                                            Assigned field
                                        </th>
                                        <th className="px-5 py-3.5">
                                            Latest readings
                                        </th>
                                        <th className="px-5 py-3.5">
                                            Status / reason
                                        </th>
                                        <th className="px-5 py-3.5">
                                            Health checks
                                        </th>
                                        <th className="px-5 py-3.5">
                                            Last communication
                                        </th>
                                        <th className="px-5 py-3.5">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {sensors.data.map((sensor) => {
                                        const state = (
                                            sensor.monitoring_status ??
                                            sensor.status ??
                                            'offline'
                                        ).toLowerCase() as HealthStatus;
                                        const reading = sensor.latest_reading;
                                        return (
                                            <tr
                                                key={sensor.id}
                                                className="align-top hover:bg-slate-50/70"
                                            >
                                                <td className="px-5 py-4">
                                                    <p className="font-bold text-slate-900">
                                                        {sensor.device_name ||
                                                            sensor.sensor_code}
                                                    </p>
                                                    <p className="mt-1 font-mono text-xs text-slate-500">
                                                        {sensor.sensor_code}
                                                    </p>
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {sensor.manufacturer ||
                                                            'Manufacturer not recorded'}
                                                        {sensor.device_model
                                                            ? ` · ${sensor.device_model}`
                                                            : ''}
                                                    </p>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-slate-800">
                                                        {sensor.farm
                                                            ?.farm_name ??
                                                            'Farm not available'}
                                                    </p>
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {sensor.zone?.name ??
                                                            'No zone assigned'}
                                                    </p>
                                                    {sensor.latitude !== null &&
                                                        sensor.longitude !==
                                                            null && (
                                                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                                                <MapPin className="h-3 w-3" />
                                                                {formatNumber(
                                                                    sensor.latitude,
                                                                    5,
                                                                )}
                                                                ,{' '}
                                                                {formatNumber(
                                                                    sensor.longitude,
                                                                    5,
                                                                )}
                                                            </p>
                                                        )}
                                                </td>
                                                <td className="px-5 py-4 text-xs leading-5 text-slate-600">
                                                    {reading ? (
                                                        <>
                                                            <p>
                                                                Moisture:{' '}
                                                                {reading.soil_moisture ==
                                                                null
                                                                    ? '—'
                                                                    : `${formatNumber(reading.soil_moisture, 1)}%`}
                                                            </p>
                                                            <p>
                                                                pH:{' '}
                                                                {formatNumber(
                                                                    reading.ph,
                                                                    2,
                                                                )}{' '}
                                                                · Soil temp:{' '}
                                                                {reading.soil_temperature ==
                                                                null
                                                                    ? '—'
                                                                    : `${formatNumber(reading.soil_temperature, 1)} °C`}
                                                            </p>
                                                            <p>
                                                                N/P/K:{' '}
                                                                {reading.nitrogen ??
                                                                    '—'}{' '}
                                                                /{' '}
                                                                {reading.phosphorus ??
                                                                    '—'}{' '}
                                                                /{' '}
                                                                {reading.potassium ??
                                                                    '—'}{' '}
                                                                ppm
                                                            </p>
                                                        </>
                                                    ) : (
                                                        <span>
                                                            No readings received
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <span
                                                        title={
                                                            sensor.status_reason ??
                                                            undefined
                                                        }
                                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ring-1 ring-inset ${badge[state] ?? badge.offline}`}
                                                    >
                                                        {state}
                                                    </span>
                                                    <p className="mt-2 max-w-56 text-xs leading-5 text-slate-500">
                                                        {sensor.status_reason ??
                                                            'No status detail recorded.'}
                                                    </p>
                                                </td>
                                                <td className="px-5 py-4 text-xs leading-5 text-slate-600">
                                                    <p><span className="font-semibold text-slate-800">Calibration:</span> {sensor.calibration_status ?? 'Not recorded'}</p>
                                                    <p><span className="font-semibold text-slate-800">Lifecycle:</span> {sensor.lifecycle_status ?? 'Not recorded'}</p>
                                                    <p><span className="font-semibold text-slate-800">Hardware:</span> {sensor.hardware_condition ?? 'Not recorded'}</p>
                                                </td>
                                                <td className="px-5 py-4 text-sm text-slate-600">
                                                    <Clock3 className="mr-1 inline h-3.5 w-3.5 text-slate-400" />
                                                    {formatDateTime(
                                                        sensor.last_seen_at,
                                                    )}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex flex-col items-start gap-2">
                                                        <Link
                                                            href={`/sensors/${sensor.id}`}
                                                            className="font-semibold text-emerald-800 hover:text-emerald-950"
                                                        >
                                                            View details
                                                        </Link>
                                                        <Link
                                                            href={`/sensors/${sensor.id}/edit`}
                                                            className="font-semibold text-slate-600 hover:text-slate-900"
                                                        >
                                                            Edit information
                                                        </Link>
                                                        {sensor.is_active &&
                                                            (sensor.installation_status ===
                                                            'maintenance' ? (
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setMaintenance(
                                                                            sensor,
                                                                            'resume',
                                                                        )
                                                                    }
                                                                    className="font-semibold text-violet-700 hover:text-violet-900"
                                                                >
                                                                    Resume
                                                                    monitoring
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setMaintenance(
                                                                            sensor,
                                                                            'maintenance',
                                                                        )
                                                                    }
                                                                    className="font-semibold text-violet-700 hover:text-violet-900"
                                                                >
                                                                    Mark
                                                                    maintenance
                                                                </button>
                                                            ))}
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                retire(sensor)
                                                            }
                                                            disabled={
                                                                !sensor.is_active
                                                            }
                                                            className="font-semibold text-rose-700 hover:text-rose-900 disabled:cursor-not-allowed disabled:text-slate-400"
                                                        >
                                                            {sensor.is_active
                                                                ? 'Retire device'
                                                                : 'Retired'}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <Pagination paginator={sensors} />
                </section>
                <p className="text-xs leading-5 text-slate-500">
                    Connectivity is based on successful device communication
                    within the configured timeout. Soil conditions are readings,
                    not hardware faults. Calibration and component-maintenance
                    records are shown only when those workflows are configured.
                </p>
            </div>
        </AdminLayout>
    );
}
