<?php

namespace App\Http\Controllers;

use App\Models\Zone;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LiveMonitoringController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $status = strtolower(trim((string) $request->query('status', '')));
        $status = in_array($status, ['online', 'offline'], true) ? $status : '';
        $cutoff = now()->subMinutes(max(1, (int) config('services.geopulse.sensor_offline_minutes', 5)));
        $search = trim((string) $request->query('search', ''));
        $zoneId = $request->integer('zone_id');

        $monitoredZones = Zone::query()
            ->with(['farm:id,farm_name,municipality,province', 'sensorDevices', 'latestSensorReadings.sensorDevice'])
            ->withCount('sensorDevices')
            ->when($zoneId > 0, fn (Builder $query) => $query->whereKey($zoneId))
            ->when($search !== '', function (Builder $query) use ($search): void {
                $pattern = "%{$search}%";
                $query->where(fn (Builder $query) => $query
                    ->whereLike('name', $pattern)
                    ->orWhereLike('current_crop', $pattern)
                    ->orWhereLike('soil_type', $pattern)
                    ->orWhereHas('farm', fn (Builder $farm) => $farm
                        ->whereLike('farm_name', $pattern)
                        ->orWhereLike('municipality', $pattern)
                        ->orWhereLike('province', $pattern))
                    ->orWhereHas('sensorDevices', fn (Builder $sensor) => $sensor
                        ->whereLike('sensor_code', $pattern)->orWhereLike('device_name', $pattern)));
            })
            ->when($status === 'online', fn (Builder $query) => $query->whereHas('latestSensorReadings', fn (Builder $reading) => $reading->where('recorded_at', '>', $cutoff)->whereHas('sensorDevice', fn (Builder $sensor) => $sensor->where('is_active', true))))
            ->when($status === 'offline', fn (Builder $query) => $query->whereDoesntHave('latestSensorReadings', fn (Builder $reading) => $reading->where('recorded_at', '>', $cutoff)->whereHas('sensorDevice', fn (Builder $sensor) => $sensor->where('is_active', true))))
            ->orderBy('name')->paginate(12)->withQueryString();

        foreach ($monitoredZones as $zone) {
            $online = false;
            $readings = $zone->latestSensorReadings->keyBy('sensor_id');
            $devices = $zone->sensorDevices->keyBy('id');
            foreach ($zone->latestSensorReadings as $reading) {
                if ($reading->sensorDevice !== null) {
                    $devices->put($reading->sensor_id, $reading->sensorDevice);
                }
            }
            $zone->setRelation('sensorDevices', $devices->values());
            $zone->unsetRelation('latestSensorReadings');
            foreach ($zone->sensorDevices as $sensor) {
                $reading = $readings->get($sensor->id);
                // The reading's zone_id is the authoritative destination for
                // telemetry, even when the device's registered zone differs.
                $sensor->setAttribute('receiving_zone', $reading === null ? null : [
                    'id' => $zone->id,
                    'name' => $zone->name,
                    'farm' => $zone->farm?->farm_name,
                ]);
                $receivedAt = $sensor->last_seen_at;
                $hasRecentZoneReading = $reading !== null
                    && $reading->recorded_at !== null
                    && $reading->recorded_at->greaterThan($cutoff);
                $sensor->setAttribute('status', $sensor->is_active && $sensor->zone_id === $zone->id && ($hasRecentZoneReading || ($receivedAt !== null && $receivedAt->greaterThan($cutoff))) ? 'online' : 'offline');
                $sensor->setRelation('latestReading', $reading);
                $sensor->unsetRelation('latestReceivedReading');
                $online = $online || $sensor->status === 'online';
            }
            $zone->setAttribute('connectivity', $online ? 'online' : 'offline');
        }

        return Inertia::render('LiveMonitoring', [
            'monitoredZones' => $monitoredZones,
            'filters' => ['search' => $search, 'status' => $status, 'zone_id' => $zoneId ?: null],
            'zones' => Zone::query()->with('farm:id,farm_name')->select(['id', 'farm_id', 'name'])->orderBy('name')->get(),
            'refreshedAt' => now()->toIso8601String(),
        ]);
    }
}
