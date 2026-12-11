import { useForm } from '@inertiajs/react';
import type { FormEventHandler } from 'react';
import FormField from '@/components/forms/FormField';
import ResourceFormShell, {
    inputClassName,
} from '@/components/forms/ResourceFormShell';
import type { Farm, SensorDevice } from '@/types';

type FarmOption = Pick<Farm, 'id' | 'farm_name' | 'municipality' | 'province'>;
type ZoneOption = { id: number; farm_id: number; name: string };

interface Props {
    sensor?: SensorDevice;
    sensorCode?: string;
    farms: FarmOption[];
    zones: ZoneOption[];
    readOnly?: boolean;
}

interface FormData {
    farm_id: string;
    zone_id: string;
    device_identifier: string;
    device_name: string;
    manufacturer: string;
    device_model: string;
    serial_number: string;
    firmware_version: string;
    hardware_version: string;
    connection_type: string;
    power_source: string;
    device_description: string;
    latitude: string;
    longitude: string;
    location_description: string;
    installation_notes: string;
    installer: string;
    installed_at: string;
    purchase_date: string;
    warranty_expires_at: string;
}

const dateValue = (value: string | null | undefined) =>
    value?.slice(0, 10) ?? '';

export default function SensorDeviceForm({
    sensor,
    sensorCode,
    farms,
    zones,
    readOnly = false,
}: Props) {
    const form = useForm<FormData>({
        farm_id: sensor?.farm_id?.toString() ?? '',
        zone_id: sensor?.zone_id?.toString() ?? '',
        device_identifier: sensor?.device_identifier ?? '',
        device_name: sensor?.device_name ?? '',
        manufacturer: sensor?.manufacturer ?? '',
        device_model: sensor?.device_model ?? '',
        serial_number: sensor?.serial_number ?? '',
        firmware_version: sensor?.firmware_version ?? '',
        hardware_version: sensor?.hardware_version ?? '',
        connection_type: sensor?.connection_type ?? '',
        power_source: sensor?.power_source ?? '',
        device_description: sensor?.device_description ?? '',
        latitude: sensor?.latitude?.toString() ?? '',
        longitude: sensor?.longitude?.toString() ?? '',
        location_description: sensor?.location_description ?? '',
        installation_notes: sensor?.installation_notes ?? '',
        installer: sensor?.installer ?? '',
        installed_at: dateValue(sensor?.installed_at),
        purchase_date: dateValue(sensor?.purchase_date),
        warranty_expires_at: dateValue(sensor?.warranty_expires_at),
    });
    const availableZones = zones.filter(
        (zone) => zone.farm_id.toString() === form.data.farm_id,
    );
    const expectedEnd = form.data.installed_at
        ? (() => {
              const date = new Date(`${form.data.installed_at}T12:00:00`);
              date.setFullYear(date.getFullYear() + 3);
              return date.toLocaleDateString();
          })()
        : 'Set an installation date to calculate';

    const submit: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        const options = { onSuccess: () => form.clearErrors() };
        if (sensor) form.put(`/sensors/${sensor.id}`, options);
        else form.post('/sensors', options);
    };

    const field = (
        label: string,
        key: keyof FormData,
        options: {
            type?: string;
            required?: boolean;
            hint?: string;
            placeholder?: string;
        } = {},
    ) => (
        <FormField
            label={label}
            htmlFor={key}
            required={options.required}
            hint={options.hint}
            error={form.errors[key]}
        >
            <input
                id={key}
                type={options.type ?? 'text'}
                value={form.data[key]}
                onChange={(event) => form.setData(key, event.target.value)}
                className={inputClassName}
                required={options.required}
                placeholder={options.placeholder}
            />
        </FormField>
    );

    return (
        <ResourceFormShell
            eyebrow="Sensor Monitoring"
            title={
                readOnly
                    ? (sensor?.device_name ?? 'Sensor details')
                    : sensor
                      ? 'Edit sensor details'
                      : 'Add sensor to monitoring'
            }
            description={
                readOnly
                    ? 'Review the registered device, its field assignment, and recorded telemetry.'
                    : 'Register a device identity and assign it to a farm. New devices remain offline until valid readings arrive.'
            }
            backHref="/sensors"
            onSubmit={submit}
            isProcessing={form.processing}
            readOnly={readOnly}
            editHref={sensor ? `/sensors/${sensor.id}/edit` : undefined}
            submitLabel={sensor ? 'Save sensor details' : 'Add sensor'}
        >
            <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
                <div className="md:col-span-2">
                    <h2 className="text-base font-bold text-slate-900">
                        Device identity
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        The sensor code is generated once and remains attached
                        to this device.
                    </p>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 md:col-span-2">
                    <p className="text-xs font-bold tracking-wide text-emerald-800 uppercase">
                        Sensor code
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold text-slate-950">
                        {sensor?.sensor_code ??
                            sensorCode ??
                            'Generated when saved'}
                    </p>
                </div>
                <FormField
                    label="Assigned farm"
                    htmlFor="farm_id"
                    required
                    error={form.errors.farm_id}
                >
                    <select
                        id="farm_id"
                        value={form.data.farm_id}
                        onChange={(event) => {
                            form.setData('farm_id', event.target.value);
                            form.setData('zone_id', '');
                        }}
                        className={inputClassName}
                        required
                    >
                        <option value="">Select a farm</option>
                        {farms.map((farm) => (
                            <option key={farm.id} value={farm.id}>
                                {farm.farm_name}
                                {farm.municipality
                                    ? ` — ${farm.municipality}`
                                    : ''}
                            </option>
                        ))}
                    </select>
                </FormField>
                <FormField
                    label="Assigned zone"
                    htmlFor="zone_id"
                    hint="Choose the zone when the device is deployed; it can remain unassigned for now."
                    error={form.errors.zone_id}
                >
                    <select
                        id="zone_id"
                        value={form.data.zone_id}
                        onChange={(event) =>
                            form.setData('zone_id', event.target.value)
                        }
                        className={inputClassName}
                    >
                        <option value="">Not assigned to a zone</option>
                        {availableZones.map((zone) => (
                            <option key={zone.id} value={zone.id}>
                                {zone.name}
                            </option>
                        ))}
                    </select>
                </FormField>
                {field('Sensor name', 'device_name', {
                    required: true,
                    placeholder: 'e.g. North field soil probe',
                })}
                {field('ESP32 device ID / MAC address', 'device_identifier', {
                    required: true,
                    hint: 'Unique hardware identifier used to prevent duplicate registrations.',
                })}
                {field('Device serial number', 'serial_number', {
                    placeholder: 'Optional manufacturer serial number',
                })}
                {field('Manufacturer / brand', 'manufacturer', {
                    placeholder: 'Enter only the verified manufacturer',
                })}
                {field('Hardware model', 'device_model')}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 md:col-span-2">
                    <p className="text-sm font-semibold text-slate-800">
                        Device type
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                        IoT soil monitoring device with a USB multi-parameter
                        probe. Confirm the exact sensor model from the installed
                        hardware.
                    </p>
                </div>
                <div className="mt-2 border-t border-slate-100 pt-5 md:col-span-2">
                    <h2 className="text-base font-bold text-slate-900">
                        Deployment and technical details
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Location and communication information support field
                        operations and troubleshooting.
                    </p>
                </div>
                {field('Installation date', 'installed_at', { type: 'date' })}
                {field('Assigned installer / technician', 'installer')}
                {field('Latitude', 'latitude', {
                    type: 'number',
                    placeholder: 'Between -90 and 90',
                })}
                {field('Longitude', 'longitude', {
                    type: 'number',
                    placeholder: 'Between -180 and 180',
                })}
                {field(
                    'Deployment location description',
                    'location_description',
                )}
                {field('Communication interface', 'connection_type', {
                    placeholder: 'e.g. Wi-Fi',
                })}
                {field('Firmware version', 'firmware_version')}
                {field('Hardware version', 'hardware_version')}
                {field('Power source', 'power_source')}
                <FormField
                    label="Installation notes"
                    htmlFor="installation_notes"
                    error={form.errors.installation_notes}
                >
                    <textarea
                        id="installation_notes"
                        value={form.data.installation_notes}
                        onChange={(event) =>
                            form.setData(
                                'installation_notes',
                                event.target.value,
                            )
                        }
                        className={`${inputClassName} min-h-24`}
                    />
                </FormField>
                <FormField
                    label="Device description"
                    htmlFor="device_description"
                    error={form.errors.device_description}
                >
                    <textarea
                        id="device_description"
                        value={form.data.device_description}
                        onChange={(event) =>
                            form.setData(
                                'device_description',
                                event.target.value,
                            )
                        }
                        className={`${inputClassName} min-h-24`}
                    />
                </FormField>
                <div className="mt-2 border-t border-slate-100 pt-5 md:col-span-2">
                    <h2 className="text-base font-bold text-slate-900">
                        Purchase and service life
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        The expected device service life is a planning
                        reference, not an automatic expiry.
                    </p>
                </div>
                {field('Purchase date', 'purchase_date', { type: 'date' })}
                {field('Warranty expiration', 'warranty_expires_at', {
                    type: 'date',
                })}
                <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700 md:col-span-2">
                    <span className="font-semibold">
                        Calculated service-life end (3 years):{' '}
                    </span>
                    {expectedEnd}. A device can remain in use beyond this date
                    if its condition and readings remain reliable.
                </div>
            </div>
        </ResourceFormShell>
    );
}
