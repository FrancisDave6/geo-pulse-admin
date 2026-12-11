<?php

namespace App\Support\Gis;

use App\Models\Farm;
use App\Models\SensorDevice;
use App\Models\SensorReading;
use App\Models\Zone;
use App\Support\SoilConditionIndex;
use DateTimeInterface;
use Illuminate\Support\Collection;

final class ZoneMapTransformer
{
    /**
     * Transform one eagerly-loaded zone into a map-safe Inertia payload.
     *
     * Invalid GeoJSON returns null so the controller can warn the user without
     * breaking the rest of the map.
     *
     * @return array<string, mixed>|null
     */
    public static function transform(Zone $zone): ?array
    {
        $farm = $zone->farm;
        $geometry = GeoJsonBoundary::normalize($zone->boundary_geojson) ?? self::fallbackGeometry($farm);

        if ($geometry === null) {
            return null;
        }

        $sensors = self::sensorsForZone($zone);
        $condition = self::conditionFor($sensors, $zone->id);

        return [
            'id' => $zone->id,
            'name' => $zone->name,
            'description' => $zone->description,
            'soilType' => $zone->soil_type ?? $farm?->soil_type,
            'currentCrop' => $zone->current_crop ?? $farm?->current_crop,
            'cropStatus' => $zone->crop_status,
            'area' => $zone->area,
            'areaUnit' => $zone->area_unit,
            'status' => $condition['status'],
            'condition' => $condition,
            'geometry' => $geometry,
            'center' => self::centerFor($zone, $farm),
            'sensorCount' => $sensors->count(),
            'deployedSensorCount' => $sensors
                ->filter(static fn (SensorDevice $sensor): bool => $sensor->installation_status === 'deployed')
                ->count(),
            'onlineSensorCount' => $sensors
                ->filter(static fn (SensorDevice $sensor): bool => $sensor->is_active
                    && $sensor->installation_status === 'deployed'
                    && $sensor->zone_id === $zone->id
                    && $sensor->last_seen_at !== null
                    && $sensor->last_seen_at->greaterThanOrEqualTo(now()->subMinutes(max(1, (int) config('services.geopulse.sensor_offline_minutes', 5)))))
                ->count(),
            'lastUpdatedAt' => self::lastUpdatedAt($zone, $sensors),
            'farm' => self::farm($farm),
            'sensors' => $sensors
                ->map(static fn (SensorDevice $sensor): array => self::sensor($sensor))
                ->values()
                ->all(),
        ];
    }

    /**
     * Legacy zones can have an empty FeatureCollection. Render a small,
     * clearly approximate field around the farm location instead of hiding
     * the zone from GIS entirely.
     *
     * @return array<string, mixed>|null
     */
    private static function fallbackGeometry(?Farm $farm): ?array
    {
        if (! $farm instanceof Farm || $farm->latitude === null || $farm->longitude === null) {
            return null;
        }

        // Make legacy records visibly selectable. New zones use their stored
        // boundary rather than this approximate fallback.
        $offset = 0.01;
        $latitude = (float) $farm->latitude;
        $longitude = (float) $farm->longitude;

        return [
            'type' => 'Polygon',
            'coordinates' => [[
                [$longitude - $offset, $latitude - $offset],
                [$longitude + $offset, $latitude - $offset],
                [$longitude + $offset, $latitude + $offset],
                [$longitude - $offset, $latitude + $offset],
                [$longitude - $offset, $latitude - $offset],
            ]],
        ];
    }

    /** Aggregate unrounded factor scores from each active deployed device's latest reading. */
    private static function conditionFor(Collection $sensors, int $zoneId): array
    {
        $eligible = $sensors->filter(static fn (SensorDevice $sensor): bool =>
            $sensor->is_active
            && $sensor->installation_status === 'deployed'
            && ($sensor->zoneReading ?? $sensor->latestReading)?->zone_id === $zoneId
        );
        $totals = [];
        $complete = $eligible->isNotEmpty();
        foreach ($eligible as $sensor) {
            $reading = $sensor->latestReading;
            $scores = $reading?->zone_id === $zoneId ? SoilConditionIndex::scores($reading) : null;
            if ($scores === null) {
                $complete = false;
                continue;
            }
            foreach ($scores as $factor => $score) {
                $totals[$factor] = ($totals[$factor] ?? 0) + $score;
            }
        }
        $factors = [];
        foreach (config('soil_condition.factors') as $factor => $band) {
            $factors[$factor] = $band + ['score' => $complete ? $totals[$factor] / $eligible->count() : null];
        }
        $index = $complete ? (int) round(array_sum($totals) / ($eligible->count() * 6)) : null;

        return [
            'index' => $index,
            'status' => $eligible->isEmpty() ? 'Inactive' : SoilConditionIndex::status($index),
            'sensorCount' => $eligible->count(),
            'factors' => $factors,
            'healthyMin' => config('soil_condition.healthy_min'),
            'warningMin' => config('soil_condition.warning_min'),
        ];
    }

    /**
     * The map shows current telemetry. Historical zone readings remain stored
     * in sensor_readings, but move off the map when a device is reassigned.
     *
     * @return Collection<int, SensorDevice>
     */
    private static function sensorsForZone(Zone $zone): Collection
    {
        /** @var Collection<int, SensorDevice> $assignedSensors */
        $assignedSensors = $zone->sensorDevices;

        if (! $zone->relationLoaded('latestSensorReadings')) {
            return $assignedSensors;
        }

        $zoneSensorIds = $zone->latestSensorReadings->pluck('sensor_id')->all();
        $sensors = $assignedSensors
            ->filter(static fn (SensorDevice $sensor): bool => ! in_array($sensor->id, $zoneSensorIds, true))
            ->map(function (SensorDevice $sensor): SensorDevice {
                $sensor->setRelation('latestReading', null);

                return $sensor;
            })
            ->keyBy('id');

        foreach ($zone->latestSensorReadings as $reading) {
            $sensor = $reading->sensorDevice;

            if (! $sensor instanceof SensorDevice) {
                continue;
            }

            $sensor->setRelation('zoneReading', $reading);
            $sensors->put($sensor->id, $sensor);
        }

        return $sensors->values();
    }

    /**
     * @return array{id: int, name: string, farmerName: null, location: string|null, address: string|null}|null
     */
    private static function farm(?Farm $farm): ?array
    {
        if (! $farm instanceof Farm) {
            return null;
        }

        $location = array_filter([
            $farm->barangay,
            $farm->municipality,
            $farm->province,
        ]);

        return [
            'id' => $farm->id,
            'name' => $farm->farm_name,
            // farmer_id is UUID while the current application user key is bigint.
            // Do not infer an unsafe relationship until that schema mismatch is resolved.
            'farmerName' => null,
            'location' => $location === [] ? null : implode(', ', $location),
            'address' => $farm->address,
        ];
    }

    /**
     * @return array{latitude: float, longitude: float}|null
     */
    private static function centerFor(Zone $zone, ?Farm $farm): ?array
    {
        if ($zone->center_latitude !== null && $zone->center_longitude !== null) {
            return [
                'latitude' => $zone->center_latitude,
                'longitude' => $zone->center_longitude,
            ];
        }

        if ($farm instanceof Farm && $farm->latitude !== null && $farm->longitude !== null) {
            return ['latitude' => $farm->latitude, 'longitude' => $farm->longitude];
        }

        return null;
    }

    /**
     * @return array<string, mixed>
     */
    private static function sensor(SensorDevice $sensor): array
    {
        return [
            'id' => $sensor->id,
            'deviceName' => $sensor->device_name,
            'sensorCode' => $sensor->sensor_code,
            'status' => $sensor->is_active
                && $sensor->installation_status === 'deployed'
                && $sensor->last_seen_at !== null
                && $sensor->last_seen_at->greaterThanOrEqualTo(now()->subMinutes(max(1, (int) config('services.geopulse.sensor_offline_minutes', 5))))
                    ? (in_array(strtolower((string) $sensor->status), ['offline', 'inactive'], true) ? 'healthy' : $sensor->status)
                    : 'offline',
            'batteryLevel' => $sensor->battery_level,
            'signalStrength' => $sensor->signal_strength,
            'lastSeenAt' => $sensor->last_seen_at?->toIso8601String(),
            'latitude' => $sensor->latitude,
            'longitude' => $sensor->longitude,
            'unresolvedAlertCount' => $sensor->unresolvedAlerts->count(),
            'latestReading' => self::reading($sensor->zoneReading ?? $sensor->latestReading),
        ];
    }

    /**
     * @return array<string, bool|float|int|string|null>|null
     */
    private static function reading(?SensorReading $reading): ?array
    {
        if (! $reading instanceof SensorReading) {
            return null;
        }

        return [
            'soilMoisture' => $reading->soil_moisture,
            'soilTemperature' => $reading->soil_temperature,
            'airTemperature' => $reading->air_temperature,
            'humidity' => $reading->humidity,
            'ph' => $reading->ph,
            'nitrogen' => $reading->nitrogen,
            'phosphorus' => $reading->phosphorus,
            'potassium' => $reading->potassium,
            'status' => $reading->reading_status,
            'isValid' => $reading->is_valid,
            'recordedAt' => $reading->recorded_at?->toIso8601String(),
        ];
    }

    /**
     * @param  Collection<int, SensorDevice>  $sensors
     */
    private static function lastUpdatedAt(Zone $zone, Collection $sensors): ?string
    {
        $timestamps = collect([$zone->updated_at]);

        foreach ($sensors as $sensor) {
            $timestamps->push($sensor->last_seen_at, $sensor->updated_at, $sensor->latestReading?->recorded_at);
        }

        $latest = $timestamps
            ->filter(static fn (mixed $timestamp): bool => $timestamp instanceof DateTimeInterface)
            ->sortByDesc(static fn (DateTimeInterface $timestamp): int => $timestamp->getTimestamp())
            ->first();

        return $latest instanceof DateTimeInterface ? $latest->format(DATE_ATOM) : null;
    }
}
