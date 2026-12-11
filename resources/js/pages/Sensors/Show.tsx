import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Clock3,
    Cpu,
    MapPin,
    Pencil,
    Radio,
    ShieldCheck,
} from 'lucide-react';
import SensorRecordsPanel from '@/components/sensors/SensorRecordsPanel';
import type {
    CalibrationRecord,
    ComponentCatalogItem,
    MaintenanceRecord,
    SensorComponentRecord,
    VerificationRecord,
} from '@/components/sensors/SensorRecordsPanel';
import AdminLayout from '@/layouts/AdminLayout';
import { formatDateTime, formatNumber } from '@/lib/formatters';
import type { SensorDevice } from '@/types';

interface Props {
    sensor: SensorDevice & {
        service_life_end_at: string | null;
        hardware_components: SensorComponentRecord[];
        calibrations: CalibrationRecord[];
        accuracy_verifications: VerificationRecord[];
        maintenance_records: MaintenanceRecord[];
    };
    hardwareCatalog: ComponentCatalogItem[];
}

const lifecycle = (sensor: Props['sensor']) => {
    if (sensor.installation_status === 'retired') return 'Retired';
    if (sensor.installation_status === 'maintenance')
        return 'Under maintenance';
    if (!sensor.installed_at) return 'Installation date not recorded';
    const end = new Date(sensor.installed_at);
    end.setFullYear(end.getFullYear() + 3);
    return new Date() > end
        ? 'Extended operational life'
        : 'Within expected service life';
};

export default function SensorShow({ sensor, hardwareCatalog }: Props) {
    const reading = sensor.latest_reading;
    const parameters = [
        { label: 'Soil moisture', value: reading?.soil_moisture, unit: '%' },
        { label: 'Soil pH', value: reading?.ph, unit: '' },
        {
            label: 'Soil temperature',
            value: reading?.soil_temperature,
            unit: '°C',
        },
        { label: 'Nitrogen (N)', value: reading?.nitrogen, unit: 'ppm' },
        { label: 'Phosphorus (P)', value: reading?.phosphorus, unit: 'ppm' },
        { label: 'Potassium (K)', value: reading?.potassium, unit: 'ppm' },
    ];
    const health = sensor.monitoring_status ?? sensor.status;

    return (
        <AdminLayout>
            <Head title={`Sensor ${sensor.sensor_code}`} />
            <div className="mx-auto max-w-[1380px] space-y-6 px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9">
                <header className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href="/sensors"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Sensor Monitoring
                    </Link>
                    <Link
                        href={`/sensors/${sensor.id}/edit`}
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                    >
                        <Pencil className="h-4 w-4" />
                        Edit information
                    </Link>
                </header>

                <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-4">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
                                <Cpu className="h-6 w-6" />
                            </span>
                            <div>
                                <p className="text-xs font-bold tracking-[.15em] text-emerald-700 uppercase">
                                    Sensor details
                                </p>
                                <h1 className="mt-1 text-2xl font-bold text-slate-950">
                                    {sensor.device_name || sensor.sensor_code}
                                </h1>
                                <p className="mt-1 font-mono text-sm text-slate-500">
                                    {sensor.sensor_code} ·{' '}
                                    {sensor.device_identifier ||
                                        'Hardware ID not recorded'}
                                </p>
                            </div>
                        </div>
                        <div className="max-w-sm rounded-2xl bg-slate-50 p-4">
                            <p className="flex items-center gap-2 text-sm font-bold text-slate-900 capitalize">
                                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                                {health}
                            </p>
                            <p className="mt-1 text-sm leading-5 text-slate-600">
                                {sensor.status_reason}
                            </p>
                            <p className="mt-2 text-xs text-slate-500">
                                Last communication:{' '}
                                {formatDateTime(sensor.last_seen_at)}
                            </p>
                        </div>
                    </div>
                </section>

                <div className="grid gap-6 xl:grid-cols-[0.85fr_1.35fr]">
                    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <h2 className="text-lg font-bold text-slate-950">
                            Device and deployment
                        </h2>
                        <dl className="mt-4 divide-y divide-slate-100">
                            {[
                                ['Manufacturer', sensor.manufacturer],
                                ['Hardware model', sensor.device_model],
                                ['Device serial', sensor.serial_number],
                                ['Farm', sensor.farm?.farm_name],
                                ['Zone', sensor.zone?.name],
                                ['Location', sensor.location_description],
                                [
                                    'GPS coordinates',
                                    sensor.latitude !== null &&
                                    sensor.longitude !== null
                                        ? `${formatNumber(sensor.latitude, 5)}, ${formatNumber(sensor.longitude, 5)}`
                                        : null,
                                ],
                                ['Firmware', sensor.firmware_version],
                                ['Hardware version', sensor.hardware_version],
                                ['Power source', sensor.power_source],
                                [
                                    'Installed',
                                    formatDateTime(sensor.installed_at),
                                ],
                                [
                                    'Registered',
                                    formatDateTime(sensor.created_at),
                                ],
                            ].map(([label, value]) => (
                                <div
                                    key={label}
                                    className="flex justify-between gap-4 py-3 text-sm"
                                >
                                    <dt className="text-slate-500">{label}</dt>
                                    <dd className="text-right font-medium text-slate-800">
                                        {value || 'Not recorded'}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-4 rounded-2xl bg-emerald-50/70 p-4">
                            <p className="text-xs font-bold tracking-wide text-emerald-800 uppercase">
                                Device lifecycle
                            </p>
                            <p className="mt-1 font-semibold text-slate-900">
                                {lifecycle(sensor)}
                            </p>
                            <p className="mt-1 text-sm text-slate-600">
                                Expected service-life end:{' '}
                                {sensor.service_life_end_at
                                    ? formatDateTime(sensor.service_life_end_at)
                                    : 'Set an installation date'}
                            </p>
                            <p className="mt-2 text-xs leading-5 text-slate-600">
                                The 3-year date is a planning point. It does not
                                automatically retire a device.
                            </p>
                        </div>
                    </section>

                    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex flex-wrap items-end justify-between gap-2">
                            <div>
                                <p className="text-xs font-bold tracking-[.14em] text-emerald-700 uppercase">
                                    Live soil monitoring
                                </p>
                                <h2 className="mt-1 text-lg font-bold text-slate-950">
                                    Latest available readings
                                </h2>
                            </div>
                            <p className="flex items-center gap-1.5 text-xs text-slate-500">
                                <Clock3 className="h-3.5 w-3.5" />
                                {reading
                                    ? formatDateTime(reading.recorded_at)
                                    : 'No successful reading yet'}
                            </p>
                        </div>
                        {reading ? (
                            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {parameters.map((item) => (
                                    <article
                                        key={item.label}
                                        className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                                    >
                                        <p className="text-xs font-semibold text-slate-500">
                                            {item.label}
                                        </p>
                                        <p className="mt-2 text-2xl font-bold text-slate-950">
                                            {item.value == null
                                                ? '—'
                                                : `${formatNumber(item.value, item.label === 'Soil pH' ? 2 : 1)}${item.unit ? ` ${item.unit}` : ''}`}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                                <Radio className="mx-auto h-6 w-6 text-slate-400" />
                                <p className="mt-2 text-sm font-semibold text-slate-800">
                                    No device readings recorded
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    Readings will appear after this registered
                                    device reports valid telemetry.
                                </p>
                            </div>
                        )}
                        <div className="mt-5 flex flex-wrap gap-3">
                            <Link
                                href={`/sensor-readings?sensor_id=${sensor.id}`}
                                className="text-sm font-semibold text-emerald-800 hover:text-emerald-950"
                            >
                                View reading history
                            </Link>
                            {sensor.farm && (
                                <Link
                                    href={`/gis-map-view?farm=${encodeURIComponent(sensor.farm.farm_name)}`}
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-950"
                                >
                                    <MapPin className="h-4 w-4" />
                                    View field on map
                                </Link>
                            )}
                        </div>
                    </section>
                </div>

                <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="p-5 sm:p-6">
                        <h2 className="text-lg font-bold text-slate-950">
                            Recent reading history
                        </h2>
                        <p className="mt-1 text-sm text-slate-600">
                            Recorded telemetry is retained and displayed as
                            received.
                        </p>
                    </div>
                    {sensor.sensor_readings?.length ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[800px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-5 py-3">Recorded</th>
                                        <th className="px-5 py-3">Moisture</th>
                                        <th className="px-5 py-3">pH</th>
                                        <th className="px-5 py-3">Temp</th>
                                        <th className="px-5 py-3">N / P / K</th>
                                        <th className="px-5 py-3">
                                            Validation
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {sensor.sensor_readings.map((entry) => (
                                        <tr key={entry.id}>
                                            <td className="px-5 py-3 text-slate-600">
                                                {formatDateTime(
                                                    entry.recorded_at,
                                                )}
                                            </td>
                                            <td className="px-5 py-3">
                                                {entry.soil_moisture == null
                                                    ? '—'
                                                    : `${formatNumber(entry.soil_moisture, 1)}%`}
                                            </td>
                                            <td className="px-5 py-3">
                                                {formatNumber(entry.ph, 2)}
                                            </td>
                                            <td className="px-5 py-3">
                                                {entry.soil_temperature == null
                                                    ? '—'
                                                    : `${formatNumber(entry.soil_temperature, 1)} °C`}
                                            </td>
                                            <td className="px-5 py-3">
                                                {entry.nitrogen ?? '—'} /{' '}
                                                {entry.phosphorus ?? '—'} /{' '}
                                                {entry.potassium ?? '—'} ppm
                                            </td>
                                            <td className="px-5 py-3">
                                                <span
                                                    className={
                                                        entry.is_valid
                                                            ? 'font-semibold text-emerald-700'
                                                            : 'font-semibold text-amber-700'
                                                    }
                                                >
                                                    {entry.is_valid
                                                        ? 'Valid'
                                                        : 'Flagged'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="px-5 pb-6 text-sm text-slate-500">
                            No historical readings are linked to this sensor.
                        </p>
                    )}
                </section>

                <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="p-5 sm:p-6"><h2 className="text-lg font-bold text-slate-950">Alerts and events</h2><p className="mt-1 text-sm text-slate-600">Device, calibration, component, and verification alerts stay linked to this sensor.</p></div>
                    {sensor.alerts?.length ? <div className="divide-y divide-slate-100">{sensor.alerts.map((alert) => <article key={alert.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="font-semibold text-slate-900">{alert.title}</p><p className="mt-1 text-sm text-slate-600">{alert.message}</p></div><div className="flex shrink-0 items-center gap-2 text-xs"><span className="rounded-full bg-amber-50 px-2.5 py-1 font-semibold capitalize text-amber-800">{alert.severity}</span><span className="text-slate-500">{formatDateTime(alert.created_at)}</span></div></article>)}</div> : <p className="px-5 pb-6 text-sm text-slate-500">No alerts recorded for this device.</p>}
                </section>

                <div className="grid gap-6 lg:grid-cols-2">
                    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <h2 className="text-lg font-bold text-slate-950">
                            Deployment history
                        </h2>
                        <p className="mt-1 text-sm text-slate-600">
                            Field assignments are retained when this sensor is
                            moved.
                        </p>
                        {sensor.deployment_history?.length ? (
                            <ol className="mt-4 space-y-3">
                                {sensor.deployment_history.map((deployment) => (
                                    <li
                                        key={deployment.id}
                                        className="rounded-2xl bg-slate-50 p-4"
                                    >
                                        <p className="font-semibold text-slate-900">
                                            {deployment.farm?.farm_name ??
                                                'Farm'}
                                            {deployment.zone?.name
                                                ? ` / ${deployment.zone.name}`
                                                : ''}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Assigned{' '}
                                            {formatDateTime(
                                                deployment.assigned_at,
                                            )}
                                            {deployment.released_at
                                                ? ` · Released ${formatDateTime(deployment.released_at)}`
                                                : ' · Current assignment'}
                                        </p>
                                        {deployment.location_description && (
                                            <p className="mt-2 text-sm text-slate-600">
                                                {
                                                    deployment.location_description
                                                }
                                            </p>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <p className="mt-4 text-sm text-slate-500">
                                No deployment history recorded.
                            </p>
                        )}
                    </section>
                    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <h2 className="text-lg font-bold text-slate-950">
                            Status history
                        </h2>
                        <p className="mt-1 text-sm text-slate-600">
                            Status changes include the reason and recorded time.
                        </p>
                        {sensor.status_history?.length ? (
                            <ol className="mt-4 space-y-3">
                                {sensor.status_history.map((entry) => (
                                    <li
                                        key={entry.id}
                                        className="rounded-2xl bg-slate-50 p-4"
                                    >
                                        <p className="font-semibold text-slate-900 capitalize">
                                            {entry.from_status
                                                ? `${entry.from_status} → `
                                                : ''}
                                            {entry.to_status}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {formatDateTime(entry.recorded_at)}
                                        </p>
                                        <p className="mt-2 text-sm text-slate-600">
                                            {entry.reason}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <p className="mt-4 text-sm text-slate-500">
                                No status changes recorded.
                            </p>
                        )}
                    </section>
                </div>

                <SensorRecordsPanel
                    sensorId={sensor.id}
                    catalog={hardwareCatalog}
                    components={sensor.hardware_components}
                    calibrations={sensor.calibrations}
                    verifications={sensor.accuracy_verifications}
                    maintenance={sensor.maintenance_records}
                />
            </div>
        </AdminLayout>
    );
}
