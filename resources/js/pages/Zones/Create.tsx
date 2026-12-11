import { Link, useForm } from '@inertiajs/react';
import type { Geometry } from 'geojson';
import { useMemo, useState } from 'react';
import type { FormEventHandler } from 'react';
import FormField from '@/components/forms/FormField';
import ResourceFormShell, {
    inputClassName,
} from '@/components/forms/ResourceFormShell';
import LocationPicker from '@/components/map/LocationPicker';

interface FarmOption {
    id: number;
    farm_name: string;
    latitude: number;
    longitude: number;
    current_crop: string | null;
    soil_type: string | null;
}
interface Props {
    existingZones: {
        id: number;
        farm_id: number;
        name: string;
        boundary_geojson: Geometry;
    }[];
    farms: FarmOption[];
    selectedFarmId?: number | null;
    zone?: {
        id: number;
        farm_id: number;
        name: string;
        name_en: string | null;
        name_tl: string | null;
        current_crop: string | null;
        soil_type: string | null;
        area: number | null;
        area_unit: string | null;
        center_latitude: number;
        center_longitude: number;
        boundary_geojson: { type: string; coordinates: number[][][] };
    };
}

const soilTypes = [
    ['Sandy', 'Sandy'],
    ['Sandy Loam', 'Sandy Loam'],
    ['Loam', 'Loam'],
    ['Clay Loam', 'Clay Loam'],
    ['Clay', 'Clay'],
    ['Silty Loam', 'Silty Loam'],
    ['Silt', 'Silt'],
    ['Peaty', 'Peaty'],
    ['Unknown', 'Unknown'],
] as const;

export default function CreateZone({ farms, zone, selectedFarmId, existingZones = [] }: Props) {
    const initialFarm = farms.find(
        (farm) => farm.id === (zone?.farm_id ?? selectedFarmId),
    );
    const visibleExistingZones = useMemo(
        () => existingZones.filter(
            (existing) => existing.id !== zone?.id,
        ),
        [existingZones, zone?.id],
    );
    const [boundary, setBoundary] = useState<
        { latitude: number; longitude: number }[]
    >(() =>
        zone?.boundary_geojson?.type === 'Polygon'
            ? zone.boundary_geojson.coordinates[0]
                  .slice(0, -1)
                  .map(([longitude, latitude]) => ({ latitude, longitude }))
            : [],
    );
    const form = useForm({
        farm_id: zone?.farm_id.toString() ?? initialFarm?.id.toString() ?? '',
        name: zone?.name?.toString() ?? '',
        name_en: zone?.name_en?.toString() ?? zone?.name?.toString() ?? '',
        name_tl: zone?.name_tl?.toString() ?? '',
        current_crop: zone?.current_crop?.toString() ?? initialFarm?.current_crop ?? '',
        soil_type: zone?.soil_type?.toString().replaceAll('_', ' ') ?? initialFarm?.soil_type?.replaceAll('_', ' ') ?? '',
        area: zone?.area?.toString() ?? '',
        area_unit: zone?.area_unit ?? 'hectare',
        boundary_geojson: zone ? JSON.stringify(zone.boundary_geojson) : '',
        center_latitude: zone?.center_latitude?.toString() ?? initialFarm?.latitude.toString() ?? '',
        center_longitude: zone?.center_longitude?.toString() ?? initialFarm?.longitude.toString() ?? '',
    });
    const selectedFarm = farms.find(
        (farm) => farm.id.toString() === form.data.farm_id,
    );
    const selectFarm = (farmId: string) => {
        const farm = farms.find((item) => item.id.toString() === farmId);
        setBoundary([]);
        form.setData((data) => ({
            ...data,
            farm_id: farmId,
            boundary_geojson: '',
            current_crop: farm?.current_crop ?? '',
            soil_type: farm?.soil_type?.replaceAll('_', ' ') ?? '',
            center_latitude: farm?.latitude?.toString() ?? '',
            center_longitude: farm?.longitude?.toString() ?? '',
        }));
    };
    const submit: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();

        if (!form.data.farm_id) {
            form.setError('farm_id', 'Register or select a farm before saving this zone.');

            return;
        }

        if (zone) {
            form.put(`/zones/${zone.id}`);
        } else {
            form.post('/zones');
        }
    };
    return (
        <ResourceFormShell
            eyebrow="Field management"
            title={zone ? 'Edit field zone boundary' : 'Register a field zone'}
            description="Create a map-ready zone and record the crop conditions used for lifecycle analytics."
            backHref="/farms"
            onSubmit={submit}
            isProcessing={form.processing}
            submitLabel={zone ? 'Save zone boundary' : 'Register zone'}
        >
            <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
                <FormField
                    label="Farm"
                    htmlFor="farm_id"
                    required
                    error={form.errors.farm_id}
                >
                    <div className="space-y-2">
                        <select
                            id="farm_id"
                            value={form.data.farm_id}
                            onChange={(event) => selectFarm(event.target.value)}
                            className={inputClassName}
                        >
                            <option value="">Select a farm</option>
                            {farms.map((farm) => (
                                <option key={farm.id} value={farm.id}>
                                    {farm.farm_name}
                                </option>
                            ))}
                        </select>
                        <Link
                            href="/farms/create"
                            className="inline-flex text-sm font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
                        >
                            Register a farm
                        </Link>
                    </div>
                </FormField>
                {selectedFarm && (
                    <p className="self-end rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                        This zone will be assigned to <strong>{selectedFarm.farm_name}</strong>. Crop, soil, and map coordinates start from this farm’s details.
                    </p>
                )}
                {!farms.length && (
                    <p role="alert" className="md:col-span-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                        Register a farm before creating a zone.
                    </p>
                )}
                <FormField
                    label="Zone name (English)"
                    htmlFor="name_en"
                    required
                    error={form.errors.name_en ?? form.errors.name}
                >
                    <input
                        id="name_en"
                        value={form.data.name_en}
                        onChange={(event) =>
                            form.setData((data) => ({
                                ...data,
                                name: event.target.value,
                                name_en: event.target.value,
                            }))
                        }
                        className={inputClassName}
                        placeholder="e.g. North field"
                    />
                </FormField>
                <FormField
                    label="Zone name (Tagalog)"
                    htmlFor="name_tl"
                    required
                    error={form.errors.name_tl}
                >
                    <input
                        id="name_tl"
                        value={form.data.name_tl}
                        onChange={(event) =>
                            form.setData('name_tl', event.target.value)
                        }
                        className={inputClassName}
                        placeholder="e.g. Hilagang bukid"
                    />
                </FormField>
                <FormField
                    label="Current crop"
                    htmlFor="current_crop"
                    error={form.errors.current_crop}
                >
                    <input
                        id="current_crop"
                        value={form.data.current_crop}
                        onChange={(event) =>
                            form.setData('current_crop', event.target.value)
                        }
                        className={inputClassName}
                        placeholder="e.g. Corn"
                    />
                </FormField>
                <FormField
                    label="Soil type"
                    htmlFor="soil_type"
                    error={form.errors.soil_type}
                >
                    <select
                        id="soil_type"
                        value={form.data.soil_type}
                        onChange={(event) =>
                            form.setData('soil_type', event.target.value)
                        }
                        className={inputClassName}
                    >
                        <option value="">Not recorded</option>
                        {soilTypes.map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </FormField>
                <FormField label="Area" htmlFor="area" error={form.errors.area}>
                    <input
                        id="area"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.data.area}
                        onChange={(event) =>
                            form.setData('area', event.target.value)
                        }
                        className={inputClassName}
                    />
                </FormField>
                <FormField
                    label="Area unit"
                    htmlFor="area_unit"
                    error={form.errors.area_unit}
                >
                    <select
                        id="area_unit"
                        value={form.data.area_unit}
                        onChange={(event) =>
                            form.setData('area_unit', event.target.value)
                        }
                        className={inputClassName}
                    >
                        <option value="hectare">Hectare</option>
                        <option value="square_meter">Square meter</option>
                    </select>
                </FormField>
                <div className="border-t border-slate-100 pt-5 md:col-span-2">
                    <p className="text-base font-bold text-slate-900">
                        Map center
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                        Enter the area, then use your current location to estimate a square boundary.
                        You can also draw the actual field outline on the map.
                    </p>
                </div>
                <div className="md:col-span-2">
                    <LocationPicker
                        areaSquareMeters={Number(form.data.area) * (form.data.area_unit === 'hectare' ? 10000 : 1)}
                        existingZones={visibleExistingZones}
                        boundary={boundary}
                        onBoundaryChange={(points) => {
                            setBoundary(points);
                            const ring = points.map((point) => [
                                point.longitude,
                                point.latitude,
                            ]);
                            form.setData(
                                'boundary_geojson',
                                points.length >= 3
                                    ? JSON.stringify({
                                          type: 'Polygon',
                                          coordinates: [[...ring, ring[0]]],
                                      })
                                    : '',
                            );
                        }}
                        latitude={form.data.center_latitude}
                        longitude={form.data.center_longitude}
                        onChange={({ latitude, longitude }) =>
                            form.setData((data) => ({
                                ...data,
                                center_latitude: latitude.toFixed(7),
                                center_longitude: longitude.toFixed(7),
                            }))
                        }
                    />
                </div>
                {form.errors.boundary_geojson && (
                    <p
                        role="alert"
                        className="text-sm text-rose-600 md:col-span-2"
                    >
                        {form.errors.boundary_geojson}
                    </p>
                )}
                <FormField
                    label="Latitude"
                    htmlFor="center_latitude"
                    required
                    error={form.errors.center_latitude}
                >
                    <input
                        id="center_latitude"
                        type="number"
                        step="any"
                        value={form.data.center_latitude}
                        onChange={(event) =>
                            form.setData('center_latitude', event.target.value)
                        }
                        className={inputClassName}
                    />
                </FormField>
                <FormField
                    label="Longitude"
                    htmlFor="center_longitude"
                    required
                    error={form.errors.center_longitude}
                >
                    <input
                        id="center_longitude"
                        type="number"
                        step="any"
                        value={form.data.center_longitude}
                        onChange={(event) =>
                            form.setData('center_longitude', event.target.value)
                        }
                        className={inputClassName}
                    />
                </FormField>
            </div>
        </ResourceFormShell>
    );
}
