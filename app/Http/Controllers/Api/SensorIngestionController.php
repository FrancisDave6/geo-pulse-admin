<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SensorIngestionRequest;
use App\Models\SensorDevice;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SensorIngestionController extends Controller
{
    /**
     * Accept telemetry only from a device registered by an administrator.
     *
     * The shared ingestion key is deliberately environment-only. It must not
     * be returned to the web application or committed to source control.
     */
    public function store(SensorIngestionRequest $request, string $sensorCode): JsonResponse
    {
        $this->ensureAuthorized($request);

        $reading = DB::transaction(function () use ($request, $sensorCode) {
            $sensor = SensorDevice::query()->where('sensor_code', $sensorCode)->lockForUpdate()->first();
            abort_if($sensor === null, 404, 'This device is not registered. Contact an administrator before sending production readings.');
            $priorStatus = $sensor->status;
            $previousZoneId = $sensor->zone_id;
            $zoneId = $request->integer('zone_id');
            if ($sensor->zone_id === null) {
                if ($zoneId < 1) {
                    throw ValidationException::withMessages(['zone_id' => 'Send the zone ID when this device first reports data.']);
                }
                $zone = \App\Models\Zone::query()->findOrFail($zoneId);
                abort_unless($zone->farm_id === $sensor->farm_id, 422, 'The selected zone does not belong to this device\'s assigned farm.');
                $sensor->fill(['farm_id' => $zone->farm_id, 'zone_id' => $zone->id]);
            } elseif ($zoneId > 0 && $sensor->zone_id !== $zoneId) {
                $zone = \App\Models\Zone::query()->findOrFail($zoneId);
                abort_unless($zone->farm_id === $sensor->farm_id, 422, 'The selected zone does not belong to this device\'s assigned farm.');
                $sensor->fill(['zone_id' => $zone->id]);
            }
            abort_unless($sensor->is_active, 403, 'Device is inactive.');
            $sensor->save();
            $payload = $request->validated();
            unset($payload['recorded_at'], $payload['zone_id']);
            $reading = $sensor->sensorReadings()->create([
                ...$payload,
                'zone_id' => $sensor->zone_id,
                'data_source' => 'sensor',
                'is_valid' => true,
                'recorded_at' => $request->date('recorded_at') ?? now(),
            ]);
            $sensor->forceFill(['last_seen_at' => now(), 'status' => 'healthy'])->save();

            if ($previousZoneId !== $sensor->zone_id) {
                $sensor->deploymentHistory()->whereNull('released_at')->update(['released_at' => now()]);
                $sensor->deploymentHistory()->create([
                    'farm_id' => $sensor->farm_id,
                    'zone_id' => $sensor->zone_id,
                    'latitude' => $sensor->latitude,
                    'longitude' => $sensor->longitude,
                    'location_description' => $sensor->location_description,
                    'assigned_at' => now(),
                ]);
            }
            if ($priorStatus !== 'healthy') {
                $sensor->statusHistory()->create([
                    'from_status' => $priorStatus,
                    'to_status' => 'healthy',
                    'reason' => 'A valid reading was received from the registered device.',
                    'recorded_at' => now(),
                ]);
            }

            return $reading;
        });

        return response()->json([
            'message' => 'Telemetry accepted.',
            'reading_id' => $reading->id,
            'zone_id' => $reading->zone_id,
            'recorded_at' => $reading->recorded_at?->toIso8601String(),
        ], 201);
    }

    private function ensureAuthorized(Request $request): void
    {
        $configuredKey = (string) config('services.geopulse.sensor_ingestion_key');
        $providedKey = (string) $request->header('X-GeoPulse-Device-Key');

        abort_if($configuredKey === '' || ! hash_equals($configuredKey, $providedKey), 401, 'Invalid device credentials.');
    }
}
