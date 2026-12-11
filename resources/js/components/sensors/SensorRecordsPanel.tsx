import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEventHandler, ReactNode } from 'react';
import { formatDateTime, formatNumber } from '@/lib/formatters';

export interface ComponentCatalogItem {
    id: number;
    name: string;
    manufacturer: string | null;
    lifespan_min_years: number | null;
    lifespan_max_years: number | null;
}

export interface SensorComponentRecord {
    id: number;
    component_name: string;
    manufacturer: string | null;
    model_number: string | null;
    serial_number: string | null;
    installed_at: string | null;
    estimated_lifespan_years: number | null;
    expected_replacement_at: string | null;
    warranty_expires_at: string | null;
    physical_condition: string;
    operational_condition: string;
    last_inspected_at: string | null;
    notes: string | null;
    replaced_at: string | null;
    replacement_component?: { id: number; installed_at: string | null } | null;
    catalog?: ComponentCatalogItem | null;
}

export interface CalibrationRecord {
    id: number;
    parameter: string;
    calibrated_at: string;
    technician: string | null;
    reference_value: number;
    original_reading: number;
    adjusted_reading: number;
    correction_offset: number | null;
    method: string | null;
    result: string;
    next_calibration_at: string | null;
    notes: string | null;
}

export interface VerificationRecord {
    id: number;
    parameter: string;
    verified_at: string;
    sensor_reading: number;
    reference_reading: number;
    difference: number;
    percentage_deviation: number | null;
    acceptable_tolerance: number;
    result: string;
    evaluator: string | null;
    notes: string | null;
}

export interface MaintenanceRecord {
    id: number;
    maintenance_date: string;
    maintenance_type: string;
    reported_issue: string | null;
    inspection_findings: string | null;
    action_taken: string | null;
    components_affected: string | null;
    technician: string | null;
    result: string | null;
    next_scheduled_at: string | null;
    notes: string | null;
}

interface Props {
    sensorId: number;
    catalog: ComponentCatalogItem[];
    components: SensorComponentRecord[];
    calibrations: CalibrationRecord[];
    verifications: VerificationRecord[];
    maintenance: MaintenanceRecord[];
}

const inputClass =
    'mt-1 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100';
const params = [
    ['soil_moisture', 'Soil moisture'],
    ['soil_temperature', 'Soil temperature'],
    ['ph', 'Soil pH'],
    ['nitrogen', 'Nitrogen (N)'],
    ['phosphorus', 'Phosphorus (P)'],
    ['potassium', 'Potassium (K)'],
    ['electrical_conductivity', 'Electrical conductivity (EC)'],
] as const;

function Field({ label, children }: { label: string; children: ReactNode }) {
    return (
        <label className="block text-xs font-semibold text-slate-600">
            {label}
            {children}
        </label>
    );
}

function ReplacementForm({
    sensorId,
    component,
}: {
    sensorId: number;
    component: SensorComponentRecord;
}) {
    const form = useForm({
        installed_at: new Date().toISOString().slice(0, 10),
        manufacturer: '',
        model_number: '',
        serial_number: '',
        purchase_date: '',
        estimated_lifespan_years: '',
        warranty_expires_at: '',
        country_of_manufacture: '',
        notes: '',
    });
    const submit: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        form.post(`/sensors/${sensorId}/components/${component.id}/replace`, {
            onSuccess: () =>
                form.reset(
                    'manufacturer',
                    'model_number',
                    'serial_number',
                    'purchase_date',
                    'estimated_lifespan_years',
                    'warranty_expires_at',
                    'country_of_manufacture',
                    'notes',
                ),
        });
    };
    return (
        <details className="mt-3 rounded-xl border border-slate-200 p-3">
            <summary className="cursor-pointer text-sm font-semibold text-emerald-800">
                Record replacement
            </summary>
            <form onSubmit={submit} className="mt-3 grid gap-3 sm:grid-cols-2">
                {(
                    [
                        'manufacturer',
                        'model_number',
                        'serial_number',
                        'estimated_lifespan_years',
                        'purchase_date',
                        'warranty_expires_at',
                    ] as const
                ).map((key) => (
                    <Field key={key} label={key.replaceAll('_', ' ')}>
                        <input
                            className={inputClass}
                            type={
                                key.includes('date') ||
                                key === 'warranty_expires_at'
                                    ? 'date'
                                    : key === 'estimated_lifespan_years'
                                      ? 'number'
                                      : 'text'
                            }
                            value={form.data[key]}
                            onChange={(event) =>
                                form.setData(key, event.target.value)
                            }
                        />
                    </Field>
                ))}
                <Field label="Installed date">
                    <input
                        className={inputClass}
                        type="date"
                        required
                        value={form.data.installed_at}
                        onChange={(event) =>
                            form.setData('installed_at', event.target.value)
                        }
                    />
                </Field>
                <Field label="Country of manufacture">
                    <input
                        className={inputClass}
                        value={form.data.country_of_manufacture}
                        onChange={(event) =>
                            form.setData(
                                'country_of_manufacture',
                                event.target.value,
                            )
                        }
                    />
                </Field>
                <Field label="Notes">
                    <input
                        className={inputClass}
                        value={form.data.notes}
                        onChange={(event) =>
                            form.setData('notes', event.target.value)
                        }
                    />
                </Field>
                <button
                    disabled={form.processing}
                    className="self-end rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                >
                    Save replacement
                </button>
            </form>
        </details>
    );
}

export default function SensorRecordsPanel({
    sensorId,
    catalog,
    components,
    calibrations,
    verifications,
    maintenance,
}: Props) {
    const [selectedCatalog, setSelectedCatalog] = useState('');
    const componentForm = useForm({
        catalog_id: '',
        component_name: '',
        manufacturer: '',
        model_number: '',
        serial_number: '',
        country_of_manufacture: '',
        purchase_date: '',
        installed_at: '',
        estimated_lifespan_years: '',
        warranty_expires_at: '',
        physical_condition: 'good',
        operational_condition: 'working',
        last_inspected_at: '',
        notes: '',
    });
    const calibrationForm = useForm({
        parameter: 'ph',
        calibrated_at: new Date().toISOString().slice(0, 16),
        technician: '',
        reference_value: '',
        original_reading: '',
        adjusted_reading: '',
        correction_offset: '',
        method: '',
        result: 'calibrated',
        next_calibration_at: '',
        notes: '',
    });
    const verificationForm = useForm({
        parameter: 'ph',
        verified_at: new Date().toISOString().slice(0, 16),
        sensor_reading: '',
        reference_reading: '',
        acceptable_tolerance: '',
        evaluator: '',
        notes: '',
    });
    const maintenanceForm = useForm({
        maintenance_date: new Date().toISOString().slice(0, 16),
        maintenance_type: 'inspection',
        reported_issue: '',
        inspection_findings: '',
        action_taken: '',
        components_affected: '',
        technician: '',
        result: '',
        next_scheduled_at: '',
        notes: '',
    });
    const submit =
        (
            endpoint: string,
            form: ReturnType<typeof useForm<any>>,
        ): FormEventHandler<HTMLFormElement> =>
        (event) => {
            event.preventDefault();
            form.post(endpoint);
        };

    const section = (
        title: string,
        description: string,
        form: ReactNode,
        history: ReactNode,
    ) => (
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div>
                <h2 className="text-lg font-bold text-slate-950">{title}</h2>
                <p className="mt-1 text-sm text-slate-600">{description}</p>
            </div>
            {form}
            <div className="mt-4 space-y-3">{history}</div>
        </section>
    );

    return (
        <div className="grid gap-6 xl:grid-cols-2">
            {section(
                'Hardware components',
                'Track installed parts and keep replacements in the sensor history.',
                <details className="mt-4 rounded-2xl bg-slate-50 p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-emerald-800">
                        Add hardware component
                    </summary>
                    <form
                        onSubmit={submit(
                            `/sensors/${sensorId}/components`,
                            componentForm,
                        )}
                        className="mt-4 grid gap-3 sm:grid-cols-2"
                    >
                        <Field label="Component catalog">
                            <select
                                className={inputClass}
                                value={selectedCatalog}
                                onChange={(event) => {
                                    setSelectedCatalog(event.target.value);
                                    componentForm.setData(
                                        'catalog_id',
                                        event.target.value,
                                    );
                                }}
                            >
                                <option value="">Custom component</option>
                                {catalog.map((entry) => (
                                    <option key={entry.id} value={entry.id}>
                                        {entry.name}
                                    </option>
                                ))}
                            </select>
                        </Field>
                        <Field label="Component name">
                            <input
                                className={inputClass}
                                value={componentForm.data.component_name}
                                onChange={(event) =>
                                    componentForm.setData(
                                        'component_name',
                                        event.target.value,
                                    )
                                }
                                placeholder={
                                    catalog.find(
                                        (entry) =>
                                            entry.id.toString() ===
                                            selectedCatalog,
                                    )?.name ?? 'Enter actual part name'
                                }
                            />
                        </Field>
                        {(
                            [
                                'manufacturer',
                                'model_number',
                                'serial_number',
                                'country_of_manufacture',
                                'estimated_lifespan_years',
                            ] as const
                        ).map((key) => (
                            <Field key={key} label={key.replaceAll('_', ' ')}>
                                <input
                                    className={inputClass}
                                    type={
                                        key === 'estimated_lifespan_years'
                                            ? 'number'
                                            : 'text'
                                    }
                                    value={componentForm.data[key]}
                                    onChange={(event) =>
                                        componentForm.setData(
                                            key,
                                            event.target.value,
                                        )
                                    }
                                />
                            </Field>
                        ))}
                        {(
                            [
                                'purchase_date',
                                'installed_at',
                                'warranty_expires_at',
                                'last_inspected_at',
                            ] as const
                        ).map((key) => (
                            <Field key={key} label={key.replaceAll('_', ' ')}>
                                <input
                                    className={inputClass}
                                    type="date"
                                    required={key === 'installed_at'}
                                    value={componentForm.data[key]}
                                    onChange={(event) =>
                                        componentForm.setData(
                                            key,
                                            event.target.value,
                                        )
                                    }
                                />
                            </Field>
                        ))}
                        <Field label="Physical condition">
                            <select
                                className={inputClass}
                                value={componentForm.data.physical_condition}
                                onChange={(event) =>
                                    componentForm.setData(
                                        'physical_condition',
                                        event.target.value,
                                    )
                                }
                            >
                                <option value="good">Good</option>
                                <option value="degraded">Degraded</option>
                                <option value="damaged">Damaged</option>
                            </select>
                        </Field>
                        <Field label="Operational condition">
                            <select
                                className={inputClass}
                                value={componentForm.data.operational_condition}
                                onChange={(event) =>
                                    componentForm.setData(
                                        'operational_condition',
                                        event.target.value,
                                    )
                                }
                            >
                                <option value="working">Working</option>
                                <option value="intermittent">
                                    Intermittent
                                </option>
                                <option value="failed">Failed</option>
                                <option value="unknown">Unknown</option>
                            </select>
                        </Field>
                        <Field label="Notes">
                            <input
                                className={inputClass}
                                value={componentForm.data.notes}
                                onChange={(event) =>
                                    componentForm.setData(
                                        'notes',
                                        event.target.value,
                                    )
                                }
                            />
                        </Field>
                        <button
                            disabled={componentForm.processing}
                            className="self-end rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                        >
                            Add component
                        </button>
                    </form>
                </details>,
                components.length ? (
                    components.map((component) => {
                        const expiry = component.expected_replacement_at
                            ? new Date(component.expected_replacement_at)
                            : null;
                        const near =
                            expiry &&
                            expiry >= new Date() &&
                            expiry <= new Date(Date.now() + 90 * 86400000);
                        const validity = component.replaced_at
                            ? 'Replaced'
                            : !expiry
                              ? 'Unknown'
                              : expiry < new Date()
                                ? 'Expired estimate; inspect'
                                : near
                                  ? 'Near expected replacement'
                                  : 'Within estimate';
                        return (
                            <article
                                key={component.id}
                                className="rounded-2xl border border-slate-100 p-4"
                            >
                                <div className="flex flex-wrap justify-between gap-2">
                                    <div>
                                        <p className="font-semibold text-slate-900">
                                            {component.component_name}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {component.manufacturer ||
                                                'Manufacturer not recorded'}
                                            {component.model_number
                                                ? ` · ${component.model_number}`
                                                : ''}
                                        </p>
                                    </div>
                                    <span className="h-fit rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                                        {validity}
                                    </span>
                                </div>
                                <p className="mt-2 text-xs text-slate-600">
                                    Condition: {component.physical_condition} /{' '}
                                    {component.operational_condition} ·
                                    Installed:{' '}
                                    {formatDateTime(component.installed_at)}
                                </p>
                                {component.expected_replacement_at && (
                                    <p className="mt-1 text-xs text-slate-500">
                                        Estimated replacement:{' '}
                                        {formatDateTime(
                                            component.expected_replacement_at,
                                        )}
                                        {component.warranty_expires_at
                                            ? ` · Warranty: ${formatDateTime(component.warranty_expires_at)}`
                                            : ''}
                                    </p>
                                )}
                                {!component.replaced_at && (
                                    <ReplacementForm
                                        sensorId={sensorId}
                                        component={component}
                                    />
                                )}
                            </article>
                        );
                    })
                ) : (
                    <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                        No components recorded yet. Lifespan estimates are
                        references and do not automatically mark a component
                        defective.
                    </p>
                ),
            )}

            {section(
                'Calibration and accuracy',
                'Keep routine calibration records separate from reference-based accuracy checks.',
                <div className="mt-4 space-y-3">
                    <details className="rounded-2xl bg-slate-50 p-4">
                        <summary className="cursor-pointer text-sm font-semibold text-emerald-800">
                            Record calibration
                        </summary>
                        <form
                            onSubmit={submit(
                                `/sensors/${sensorId}/calibrations`,
                                calibrationForm,
                            )}
                            className="mt-4 grid gap-3 sm:grid-cols-2"
                        >
                            <Field label="Parameter">
                                <select
                                    className={inputClass}
                                    value={calibrationForm.data.parameter}
                                    onChange={(event) =>
                                        calibrationForm.setData(
                                            'parameter',
                                            event.target.value,
                                        )
                                    }
                                >
                                    {params.map(([key, name]) => (
                                        <option key={key} value={key}>
                                            {name}
                                        </option>
                                    ))}
                                </select>
                            </Field>
                            {(
                                [
                                    'calibrated_at',
                                    'technician',
                                    'reference_value',
                                    'original_reading',
                                    'adjusted_reading',
                                    'correction_offset',
                                    'method',
                                    'next_calibration_at',
                                ] as const
                            ).map((key) => (
                                <Field
                                    key={key}
                                    label={key.replaceAll('_', ' ')}
                                >
                                    <input
                                        className={inputClass}
                                        type={
                                            key.includes('_at')
                                                ? 'datetime-local'
                                                : key.includes('value') ||
                                                    key.includes('reading') ||
                                                    key.includes('offset')
                                                  ? 'number'
                                                  : 'text'
                                        }
                                        step="any"
                                        required={[
                                            'calibrated_at',
                                            'reference_value',
                                            'original_reading',
                                            'adjusted_reading',
                                        ].includes(key)}
                                        value={calibrationForm.data[key]}
                                        onChange={(event) =>
                                            calibrationForm.setData(
                                                key,
                                                event.target.value,
                                            )
                                        }
                                    />
                                </Field>
                            ))}
                            <Field label="Result">
                                <select
                                    className={inputClass}
                                    value={calibrationForm.data.result}
                                    onChange={(event) =>
                                        calibrationForm.setData(
                                            'result',
                                            event.target.value,
                                        )
                                    }
                                >
                                    <option value="calibrated">
                                        Calibrated
                                    </option>
                                    <option value="failed">Failed</option>
                                </select>
                            </Field>
                            <Field label="Notes">
                                <input
                                    className={inputClass}
                                    value={calibrationForm.data.notes}
                                    onChange={(event) =>
                                        calibrationForm.setData(
                                            'notes',
                                            event.target.value,
                                        )
                                    }
                                />
                            </Field>
                            <button className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white">
                                Save calibration
                            </button>
                        </form>
                    </details>
                    <details className="rounded-2xl bg-slate-50 p-4">
                        <summary className="cursor-pointer text-sm font-semibold text-emerald-800">
                            Verify against a reference
                        </summary>
                        <form
                            onSubmit={submit(
                                `/sensors/${sensorId}/accuracy-verifications`,
                                verificationForm,
                            )}
                            className="mt-4 grid gap-3 sm:grid-cols-2"
                        >
                            <Field label="Parameter">
                                <select
                                    className={inputClass}
                                    value={verificationForm.data.parameter}
                                    onChange={(event) =>
                                        verificationForm.setData(
                                            'parameter',
                                            event.target.value,
                                        )
                                    }
                                >
                                    {params.map(([key, name]) => (
                                        <option key={key} value={key}>
                                            {name}
                                        </option>
                                    ))}
                                </select>
                            </Field>
                            {(
                                [
                                    'verified_at',
                                    'sensor_reading',
                                    'reference_reading',
                                    'acceptable_tolerance',
                                    'evaluator',
                                    'notes',
                                ] as const
                            ).map((key) => (
                                <Field
                                    key={key}
                                    label={key.replaceAll('_', ' ')}
                                >
                                    <input
                                        className={inputClass}
                                        type={
                                            key === 'verified_at'
                                                ? 'datetime-local'
                                                : [
                                                        'sensor_reading',
                                                        'reference_reading',
                                                        'acceptable_tolerance',
                                                    ].includes(key)
                                                  ? 'number'
                                                  : 'text'
                                        }
                                        step="any"
                                        required={[
                                            'verified_at',
                                            'sensor_reading',
                                            'reference_reading',
                                            'acceptable_tolerance',
                                        ].includes(key)}
                                        value={verificationForm.data[key]}
                                        onChange={(event) =>
                                            verificationForm.setData(
                                                key,
                                                event.target.value,
                                            )
                                        }
                                    />
                                </Field>
                            ))}
                            <button className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white">
                                Save verification
                            </button>
                        </form>
                        <p className="mt-3 text-xs text-slate-500">
                            Enter the tolerance approved for this parameter and
                            reference method; no universal tolerance is assumed.
                        </p>
                    </details>
                </div>,
                <>
                    {calibrations.map((item) => (
                        <article
                            key={`cal-${item.id}`}
                            className="rounded-xl border border-slate-100 p-3 text-sm"
                        >
                            <p className="font-semibold text-slate-900">
                                {item.parameter.replaceAll('_', ' ')} ·{' '}
                                {item.result}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                {formatDateTime(item.calibrated_at)}
                                {item.next_calibration_at
                                    ? ` · Next: ${formatDateTime(item.next_calibration_at)}`
                                    : ''}
                            </p>
                            <p className="mt-1 text-xs text-slate-600">
                                Reference{' '}
                                {formatNumber(item.reference_value, 3)} ·
                                Original{' '}
                                {formatNumber(item.original_reading, 3)} ·
                                Adjusted{' '}
                                {formatNumber(item.adjusted_reading, 3)}
                            </p>
                        </article>
                    ))}
                    {verifications.map((item) => (
                        <article
                            key={`verify-${item.id}`}
                            className="rounded-xl border border-slate-100 p-3 text-sm"
                        >
                            <p className="font-semibold text-slate-900">
                                {item.parameter.replaceAll('_', ' ')} accuracy ·{' '}
                                {item.result}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                                {formatDateTime(item.verified_at)} · Difference{' '}
                                {formatNumber(item.difference, 4)} · Tolerance{' '}
                                {formatNumber(item.acceptable_tolerance, 4)}
                                {item.percentage_deviation === null
                                    ? ''
                                    : ` · ${formatNumber(item.percentage_deviation, 2)}% deviation`}
                            </p>
                        </article>
                    ))}
                    {!calibrations.length && !verifications.length && (
                        <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                            No calibration or accuracy verification has been
                            recorded.
                        </p>
                    )}
                </>,
            )}

            {section(
                'Maintenance history',
                'Record inspections, repairs, actions, and future maintenance dates.',
                <details className="mt-4 rounded-2xl bg-slate-50 p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-emerald-800">
                        Add maintenance record
                    </summary>
                    <form
                        onSubmit={submit(
                            `/sensors/${sensorId}/maintenance-records`,
                            maintenanceForm,
                        )}
                        className="mt-4 grid gap-3 sm:grid-cols-2"
                    >
                        <Field label="Maintenance date">
                            <input
                                className={inputClass}
                                type="datetime-local"
                                required
                                value={maintenanceForm.data.maintenance_date}
                                onChange={(event) =>
                                    maintenanceForm.setData(
                                        'maintenance_date',
                                        event.target.value,
                                    )
                                }
                            />
                        </Field>
                        <Field label="Maintenance type">
                            <select
                                className={inputClass}
                                value={maintenanceForm.data.maintenance_type}
                                onChange={(event) =>
                                    maintenanceForm.setData(
                                        'maintenance_type',
                                        event.target.value,
                                    )
                                }
                            >
                                <option value="inspection">Inspection</option>
                                <option value="repair">Repair</option>
                                <option value="calibration">
                                    Calibration support
                                </option>
                                <option value="cleaning">Cleaning</option>
                                <option value="other">Other</option>
                            </select>
                        </Field>
                        {(
                            [
                                'reported_issue',
                                'inspection_findings',
                                'action_taken',
                                'components_affected',
                                'technician',
                                'result',
                                'next_scheduled_at',
                                'notes',
                            ] as const
                        ).map((key) => (
                            <Field key={key} label={key.replaceAll('_', ' ')}>
                                <input
                                    className={inputClass}
                                    type={
                                        key === 'next_scheduled_at'
                                            ? 'datetime-local'
                                            : 'text'
                                    }
                                    value={maintenanceForm.data[key]}
                                    onChange={(event) =>
                                        maintenanceForm.setData(
                                            key,
                                            event.target.value,
                                        )
                                    }
                                />
                            </Field>
                        ))}
                        <button className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white">
                            Save maintenance record
                        </button>
                    </form>
                </details>,
                maintenance.length ? (
                    maintenance.map((item) => (
                        <article
                            key={item.id}
                            className="rounded-xl border border-slate-100 p-3 text-sm"
                        >
                            <div className="flex justify-between gap-3">
                                <p className="font-semibold text-slate-900 capitalize">
                                    {item.maintenance_type} ·{' '}
                                    {item.result || 'Recorded'}
                                </p>
                                <time className="text-xs text-slate-500">
                                    {formatDateTime(item.maintenance_date)}
                                </time>
                            </div>
                            {item.reported_issue && (
                                <p className="mt-2 text-sm text-slate-600">
                                    Issue: {item.reported_issue}
                                </p>
                            )}
                            {item.action_taken && (
                                <p className="mt-1 text-sm text-slate-600">
                                    Action: {item.action_taken}
                                </p>
                            )}
                            {item.technician && (
                                <p className="mt-1 text-xs text-slate-500">
                                    Technician: {item.technician}
                                </p>
                            )}
                        </article>
                    ))
                ) : (
                    <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                        No maintenance records yet.
                    </p>
                ),
            )}
        </div>
    );
}
