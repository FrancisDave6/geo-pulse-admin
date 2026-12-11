<?php

namespace App\Http\Controllers;

use App\Models\Zone;
use App\Models\Farm;
use App\Support\Gis\ZoneMapTransformer;
use App\Support\Gis\GeoJsonBoundary;
use Illuminate\Database\Eloquent\Relations\Relation;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GISController extends Controller
{
    /**
     * Display field zones and their currently deployed sensor context.
     */
    public function __invoke(Request $request): Response
    {
        $zones = Zone::query()
            ->whereRaw('LOWER(TRIM(name)) <> ?', ['zone c'])
            ->select([
                'id',
                'farm_id',
                'name',
                'description',
                'soil_type',
                'current_crop',
                'crop_status',
                'area',
                'area_unit',
                'boundary_geojson',
                'center_latitude',
                'center_longitude',
                'created_at',
                'updated_at',
            ])
            ->with([
                'farm' => static function (Relation $query): void {
                    $query->select([
                        'id',
                        'farm_name',
                        'farmer_id',
                        'address',
                        'barangay',
                        'municipality',
                        'province',
                        'soil_type',
                        'current_crop',
                        'latitude',
                        'longitude',
                    ]);
                },
                'sensorDevices' => static function (Relation $query): void {
                    $query
                        ->select([
                            'id',
                            'zone_id',
                            'sensor_code',
                            'device_name',
                            'status',
                            'battery_level',
                            'signal_strength',
                            'is_active',
                            'installation_status',
                            'latitude',
                            'longitude',
                            'last_seen_at',
                            'updated_at',
                        ])
                        ->orderBy('sensor_code');
                },
                'sensorDevices.latestReading' => static function (Relation $query): void {
                    $query->select([
                        'sensor_readings.id',
                        'sensor_readings.sensor_id',
                        'sensor_readings.zone_id',
                        'sensor_readings.soil_moisture',
                        'sensor_readings.soil_temperature',
                        'sensor_readings.air_temperature',
                        'sensor_readings.humidity',
                        'sensor_readings.ph',
                        'sensor_readings.nitrogen',
                        'sensor_readings.phosphorus',
                        'sensor_readings.potassium',
                        'sensor_readings.reading_status',
                        'sensor_readings.is_valid',
                        'sensor_readings.recorded_at',
                    ]);
                },
                'sensorDevices.unresolvedAlerts' => static function (Relation $query): void {
                    $query->select(['id', 'sensor_id', 'severity', 'status', 'created_at']);
                },
                'latestSensorReadings' => static function (Relation $query): void {
                    $query->select([
                        'sensor_readings.id',
                        'sensor_readings.sensor_id',
                        'sensor_readings.zone_id',
                        'sensor_readings.soil_moisture',
                        'sensor_readings.soil_temperature',
                        'sensor_readings.air_temperature',
                        'sensor_readings.humidity',
                        'sensor_readings.ph',
                        'sensor_readings.nitrogen',
                        'sensor_readings.phosphorus',
                        'sensor_readings.potassium',
                        'sensor_readings.reading_status',
                        'sensor_readings.is_valid',
                        'sensor_readings.recorded_at',
                    ]);
                },
                'latestSensorReadings.sensorDevice' => static function (Relation $query): void {
                    $query->select([
                        'id',
                        'zone_id',
                        'sensor_code',
                        'device_name',
                        'status',
                        'battery_level',
                        'signal_strength',
                        'is_active',
                        'installation_status',
                        'latitude',
                        'longitude',
                        'last_seen_at',
                        'updated_at',
                    ]);
                },
                'latestSensorReadings.sensorDevice.unresolvedAlerts' => static function (Relation $query): void {
                    $query->select(['id', 'sensor_id', 'severity', 'status', 'created_at']);
                },
                'latestSensorReadings.sensorDevice.latestReading' => static function (Relation $query): void {
                    $query->select([
                        'sensor_readings.id',
                        'sensor_readings.sensor_id',
                        'sensor_readings.zone_id',
                        'sensor_readings.soil_moisture',
                        'sensor_readings.soil_temperature',
                        'sensor_readings.air_temperature',
                        'sensor_readings.humidity',
                        'sensor_readings.ph',
                        'sensor_readings.nitrogen',
                        'sensor_readings.phosphorus',
                        'sensor_readings.potassium',
                        'sensor_readings.reading_status',
                        'sensor_readings.is_valid',
                        'sensor_readings.recorded_at',
                    ]);
                },
            ])
            ->orderBy('name')
            ->get();

        $mapZones = [];
        $invalidZones = [];

        foreach ($zones as $zone) {
            $mapZone = ZoneMapTransformer::transform($zone);

            if ($mapZone === null) {
                $invalidZones[] = [
                    'id' => $zone->id,
                    'name' => $zone->name,
                ];

                continue;
            }

            $mapZones[] = $mapZone;
        }

        $farmOptions = Farm::query()
            ->orderBy('farm_name')
            ->get(['id', 'farm_name'])
            ->map(fn (Farm $farm): array => ['id' => $farm->id, 'name' => $farm->farm_name])
            ->all();

        $cropOptions = collect($mapZones)
            ->pluck('currentCrop')
            ->filter(fn (mixed $crop): bool => is_string($crop) && trim($crop) !== '')
            ->unique(fn (string $crop): string => mb_strtolower(trim($crop)))
            ->sort(fn (string $left, string $right): int => strcasecmp($left, $right))
            ->values()
            ->all();

        $farms = Farm::query()
            ->orderBy('farm_name')
            ->get(['id', 'farm_name', 'boundary_geojson'])
            ->map(function (Farm $farm): ?array {
                $geometry = GeoJsonBoundary::normalize($farm->boundary_geojson);

                return $geometry === null ? null : [
                    'id' => $farm->id,
                    'name' => $farm->farm_name,
                    'geometry' => $geometry,
                ];
            })
            ->filter()
            ->values();

        return Inertia::render('Gis/Index', [
            'zones' => $mapZones,
            'farms' => $farms,
            'initialZoneId' => $request->integer('zone_id') ?: null,
            'farmOptions' => $farmOptions,
            'cropOptions' => $cropOptions,
            'invalidZones' => $invalidZones,
            'summary' => [
                'totalZones' => $zones->count(),
                'renderableZones' => count($mapZones),
                'invalidZones' => count($invalidZones),
            ],
        ]);
    }
}
