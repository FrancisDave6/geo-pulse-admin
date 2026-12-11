<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\NormalizesIndexFilters;
use App\Http\Requests\SensorDeviceRequest;
use App\Models\Farm;
use App\Models\HardwareComponentCatalog;
use App\Models\SensorDevice;
use App\Models\Zone;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class SensorDeviceController extends Controller
{
    use NormalizesIndexFilters;

    /**
     * Display a paginated, filterable sensor directory.
     */
    public function index(Request $request): Response
    {
        $offlineMinutes = max(1, (int) config('services.geopulse.sensor_offline_minutes', 5));
        $cutoff = now()->subMinutes($offlineMinutes);
        $filters = [
            'search' => $this->queryString($request, 'search'),
            'status' => $this->statusQuery($request),
            'farm_id' => $this->positiveIntegerQuery($request, 'farm_id'),
        ];

        $databaseStatus = $filters['status'] === 'online' ? 'healthy' : $filters['status'];

        $sensors = SensorDevice::query()
            ->with(['farm:id,farm_name,municipality,province', 'zone:id,farm_id,name', 'latestReading', 'latestAccuracyVerification', 'latestCalibration', 'hardwareComponents'])
            ->withCount(['sensorReadings', 'alerts'])
            ->when($filters['search'] !== null, function (Builder $query) use ($filters): void {
                $search = '%'.$filters['search'].'%';

                $query->where(function (Builder $query) use ($search): void {
                    $query
                        ->whereLike('sensor_code', $search)
                        ->orWhereLike('device_name', $search)
                        ->orWhereLike('device_model', $search)
                        ->orWhereLike('serial_number', $search);
                });
            })
            ->when($databaseStatus !== null, function (Builder $query) use ($databaseStatus, $cutoff): void {
                if ($databaseStatus === 'offline') {
                    $query->where(fn (Builder $q) => $q->whereNull('last_seen_at')->orWhere('last_seen_at', '<', $cutoff));
                } elseif ($databaseStatus === 'maintenance') {
                    $query->where('installation_status', 'maintenance');
                } elseif ($databaseStatus === 'healthy') {
                    $query->where('status', 'healthy')->where('last_seen_at', '>=', $cutoff);
                } else {
                    $query->where('status', $databaseStatus);
                }
            })
            ->when($filters['farm_id'] !== null, function (Builder $query) use ($filters): void {
                $query->where('farm_id', $filters['farm_id']);
            })
            ->orderByDesc('last_seen_at')
            ->orderByDesc('created_at')
            ->paginate(12)
            ->withQueryString();

        foreach ($sensors as $sensor) {
            [$monitoringStatus, $statusReason] = $this->monitoringStatus($sensor, $cutoff);
            $sensor->setAttribute('monitoring_status', $monitoringStatus);
            $sensor->setAttribute('status_reason', $statusReason);
            $sensor->setAttribute('calibration_status', $this->calibrationStatus($sensor));
            $sensor->setAttribute('lifecycle_status', $this->lifecycleStatus($sensor));
            $sensor->setAttribute('hardware_condition', $this->hardwareCondition($sensor));
        }

        $activeDevices = SensorDevice::query()->where('is_active', true);
        $summary = [
            'total' => SensorDevice::query()->count(),
            'healthy' => (clone $activeDevices)->where('status', 'healthy')->where('last_seen_at', '>=', $cutoff)->whereHas('sensorReadings', fn (Builder $query) => $query->where('is_valid', true))->count(),
            'warning' => (clone $activeDevices)->where('status', 'warning')->where('last_seen_at', '>=', $cutoff)->count(),
            'critical' => (clone $activeDevices)->where('status', 'critical')->where('last_seen_at', '>=', $cutoff)->count(),
            'offline' => (clone $activeDevices)->where(fn (Builder $query) => $query->whereNull('last_seen_at')->orWhere('last_seen_at', '<', $cutoff))->where('installation_status', '!=', 'maintenance')->count(),
            'maintenance' => (clone $activeDevices)->where('installation_status', 'maintenance')->count(),
        ];

        return Inertia::render('Sensors/Index', [
            'sensors' => $sensors,
            'summary' => $summary,
            'filters' => $filters,
            'farms' => $this->farmOptions(),
            'zones' => Zone::query()->select(['id', 'farm_id', 'name'])->orderBy('name')->get(),
        ]);
    }

    /**
     * Show the form for registering a sensor device.
     */
    public function create(): Response
    {
        return Inertia::render('Sensors/Create', [
            'formOptions' => [
                'farms' => $this->farmOptions(),
                'zones' => Zone::query()->select(['id', 'farm_id', 'name'])->orderBy('name')->get(),
                'sensorCode' => $this->nextSensorCode(),
            ],
        ]);
    }

    /**
     * Store a newly registered sensor device.
     */
    public function store(SensorDeviceRequest $request): RedirectResponse
    {
        $payload = $this->payload($request);
        $payload['sensor_code'] = $this->nextSensorCode();
        $payload['status'] = 'offline';
        $payload['installation_status'] = empty($payload['installed_at']) ? 'pending' : 'deployed';
        $payload['is_active'] = true;
        $payload['last_seen_at'] = null;

        DB::transaction(function () use ($payload): void {
            $sensor = SensorDevice::query()->create($payload);
            $sensor->deploymentHistory()->create([
                'farm_id' => $sensor->farm_id,
                'zone_id' => $sensor->zone_id,
                'latitude' => $sensor->latitude,
                'longitude' => $sensor->longitude,
                'location_description' => $sensor->location_description,
                'assigned_at' => $sensor->installed_at ?? now(),
            ]);
            $sensor->statusHistory()->create([
                'from_status' => null,
                'to_status' => 'offline',
                'reason' => 'Registered; waiting for the first valid device reading.',
                'recorded_at' => now(),
            ]);
        });

        return to_route('sensors.index')->with('success', 'Sensor device registered successfully.');
    }

    /**
     * Display sensor details without introducing a duplicate detail page.
     */
    public function show(SensorDevice $sensor): Response
    {
        $sensor->load([
            'farm:id,farm_name,municipality,province,latitude,longitude',
            'zone:id,farm_id,name',
            'latestReading',
            'latestCalibration',
            'latestAccuracyVerification',
            'hardwareComponents.catalog',
            'hardwareComponents.replacementComponent',
            'calibrations',
            'accuracyVerifications',
            'maintenanceRecords',
            'alerts' => fn ($query) => $query->latest()->limit(20),
            'sensorReadings' => fn ($query) => $query->latest('recorded_at')->limit(20),
            'deploymentHistory',
            'statusHistory',
            'thresholdSettings',
        ])->loadCount([
            'sensorReadings',
            'cropPredictions',
            'fertilizerPredictions',
            'alerts',
        ]);

        [$monitoringStatus, $statusReason] = $this->monitoringStatus(
            $sensor,
            now()->subMinutes(max(1, (int) config('services.geopulse.sensor_offline_minutes', 5))),
        );
        $sensor->setAttribute('monitoring_status', $monitoringStatus);
        $sensor->setAttribute('status_reason', $statusReason);
        $sensor->setAttribute('service_life_end_at', $sensor->installed_at?->copy()->addYears(3));
        $sensor->setAttribute('calibration_status', $this->calibrationStatus($sensor));
        $sensor->setAttribute('lifecycle_status', $this->lifecycleStatus($sensor));
        $sensor->setAttribute('hardware_condition', $this->hardwareCondition($sensor));

        return Inertia::render('Sensors/Show', [
            'sensor' => $sensor,
            'hardwareCatalog' => HardwareComponentCatalog::query()->orderBy('name')->get(),
        ]);
    }

    /**
     * Show the form for editing a sensor device.
     */
    public function edit(SensorDevice $sensor): Response
    {
        $sensor->load('farm:id,farm_name,municipality,province');

        return Inertia::render('Sensors/Edit', [
            'sensor' => $sensor,
            'readOnly' => false,
            'formOptions' => [
                'farms' => $this->farmOptions(),
                'zones' => Zone::query()->select(['id', 'farm_id', 'name'])->orderBy('name')->get(),
            ],
        ]);
    }

    /**
     * Update the specified sensor device.
     */
    public function update(SensorDeviceRequest $request, SensorDevice $sensor): RedirectResponse
    {
        DB::transaction(function () use ($request, $sensor): void {
            $before = $sensor->only(['farm_id', 'zone_id', 'latitude', 'longitude', 'location_description']);
            $sensor->update($this->payload($request));
            $after = $sensor->only(['farm_id', 'zone_id', 'latitude', 'longitude', 'location_description']);

            if ($before !== $after) {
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
        });

        return to_route('sensors.index')->with('success', 'Sensor device updated successfully.');
    }

    /**
     * Remove the specified sensor device.
     */
    public function destroy(SensorDevice $sensor): RedirectResponse
    {
        DB::transaction(function () use ($sensor): void {
            $from = $sensor->status;
            $sensor->forceFill(['is_active' => false, 'status' => 'offline', 'installation_status' => 'retired'])->save();
            $sensor->deploymentHistory()->whereNull('released_at')->update(['released_at' => now()]);
            $sensor->statusHistory()->create([
                'from_status' => $from,
                'to_status' => 'offline',
                'reason' => 'Device retired by an administrator; registration and reading history are retained.',
                'recorded_at' => now(),
            ]);
        });

        return to_route('sensors.index')->with('success', 'Sensor retired. Its readings and registration history remain available.');
    }

    public function lifecycle(Request $request, SensorDevice $sensor): RedirectResponse
    {
        $action = $request->validate(['action' => ['required', 'in:maintenance,resume,retire']])['action'];
        $from = (string) $sensor->status;
        $changes = match ($action) {
            'maintenance' => ['installation_status' => 'maintenance'],
            'resume' => ['installation_status' => $sensor->installed_at ? 'deployed' : 'pending', 'is_active' => true, 'status' => 'offline'],
            default => ['installation_status' => 'retired', 'is_active' => false, 'status' => 'offline'],
        };

        DB::transaction(function () use ($sensor, $action, $from, $changes): void {
            $sensor->forceFill($changes)->save();
            if (in_array($action, ['retire', 'resume'], true)) {
                $sensor->deploymentHistory()->whereNull('released_at')->update(['released_at' => now()]);
            }
            if ($action === 'resume') {
                $sensor->deploymentHistory()->create([
                    'farm_id' => $sensor->farm_id,
                    'zone_id' => $sensor->zone_id,
                    'latitude' => $sensor->latitude,
                    'longitude' => $sensor->longitude,
                    'location_description' => $sensor->location_description,
                    'assigned_at' => now(),
                ]);
            }
            $sensor->statusHistory()->create([
                'from_status' => $from,
                'to_status' => $action === 'maintenance' ? 'maintenance' : 'offline',
                'reason' => match ($action) {
                    'maintenance' => 'Device marked under maintenance by an administrator.',
                    'resume' => 'Device returned to active monitoring; waiting for a valid reading.',
                    default => 'Device retired by an administrator; historical records are retained.',
                },
                'recorded_at' => now(),
            ]);
        });

        return to_route('sensors.index')->with('success', match ($action) {
            'maintenance' => 'Sensor marked under maintenance.',
            'resume' => 'Sensor returned to monitoring and will remain offline until it reports valid data.',
            default => 'Sensor retired; its registration and reading history remain available.',
        });
    }

    /**
     * @return Collection<int, Farm>
     */
    private function farmOptions()
    {
        return Farm::query()
            ->select(['id', 'farm_name', 'municipality', 'province'])
            ->orderBy('farm_name')
            ->get();
    }

    /**
     * Preserve database defaults for optional device state fields.
     *
     * @return array<string, mixed>
     */
    private function payload(SensorDeviceRequest $request): array
    {
        $payload = $request->validated();

        return $payload;
    }

    private function nextSensorCode(): string
    {
        $highest = SensorDevice::query()->pluck('sensor_code')->reduce(static function (int $highest, string $code): int {
            return preg_match('/^GP-SNS-(\d+)$/', $code, $matches) === 1
                ? max($highest, (int) $matches[1])
                : $highest;
        }, 0);

        do {
            $candidate = 'GP-SNS-'.str_pad((string) ++$highest, 4, '0', STR_PAD_LEFT);
        } while (SensorDevice::query()->where('sensor_code', $candidate)->exists());

        return $candidate;
    }

    /** @return array{string, string} */
private function monitoringStatus(SensorDevice $sensor, CarbonInterface $cutoff): array    {
        if (! $sensor->is_active || $sensor->installation_status === 'retired') {
            return ['offline', 'Device is retired or deactivated.'];
        }
        if ($sensor->installation_status === 'maintenance') {
            return ['maintenance', 'Device is under maintenance.'];
        }
        if ($sensor->last_seen_at === null || $sensor->last_seen_at->lessThan($cutoff)) {
            return ['offline', $sensor->last_seen_at === null
                ? 'The device has not reported yet.'
                : 'No successful communication in the last '.max(1, (int) config('services.geopulse.sensor_offline_minutes', 5)).' minutes.'];
        }
        if ($sensor->latestReading === null || ! $sensor->latestReading->is_valid) {
            return ['warning', 'The device communicated, but has no latest valid reading.'];
        }

        if ($sensor->latestAccuracyVerification?->result === 'failed') {
            return ['critical', 'The latest accuracy verification failed; the device requires inspection.'];
        }
        $calibration = $sensor->relationLoaded('latestCalibration') ? $sensor->latestCalibration : $sensor->latestCalibration()->first();
        if ($calibration?->result === 'failed') return ['critical', 'The latest calibration failed.'];
        $components = $sensor->relationLoaded('hardwareComponents')
            ? $sensor->hardwareComponents
            : $sensor->hardwareComponents()->whereNull('replaced_at')->get();
        if ($components->contains(fn ($component) => $component->physical_condition === 'damaged' || $component->operational_condition === 'failed')) {
            return ['critical', 'A current hardware component is damaged or has failed.'];
        }
        if ($components->contains(fn ($component) => $component->physical_condition === 'degraded' || $component->operational_condition === 'intermittent')) {
            return ['warning', 'A current hardware component is degraded or intermittent.'];
        }
        if ($calibration?->next_calibration_at !== null && $calibration->next_calibration_at->lessThanOrEqualTo(now()->addDays(max(1, (int) config('services.geopulse.calibration_due_soon_days', 30))))) {
            return ['warning', $calibration->next_calibration_at->isPast() ? 'Calibration is overdue.' : 'Calibration is due soon.'];
        }
        $latestVerification = $sensor->latestAccuracyVerification;
        $majorReplacementNeedsChecks = $components->contains(function ($component) use ($calibration, $latestVerification): bool {
            $major = str_contains(strtolower($component->component_name), 'soil multi-parameter sensor')
                || str_contains(strtolower($component->component_name), 'esp32');
            if (! $major || $component->installed_at === null) return false;
            $installed = Carbon::parse($component->installed_at);
            return $calibration?->calibrated_at === null || $calibration->calibrated_at->lt($installed)
                || $latestVerification?->result !== 'passed' || $latestVerification->verified_at->lt($installed);
        });
        if ($majorReplacementNeedsChecks) return ['warning', 'A major component was replaced; calibration and accuracy verification are required.'];

        $status = strtolower((string) $sensor->status);
        if ($status === 'critical') {
            return ['critical', 'A critical device condition is recorded.'];
        }
        if ($status === 'warning') {
            return ['warning', 'A device warning is recorded and needs review.'];
        }

        return ['healthy', 'Recent communication and a valid reading are available.'];
    }

    private function calibrationStatus(SensorDevice $sensor): string
    {
        $calibration = $sensor->relationLoaded('latestCalibration')
            ? $sensor->latestCalibration
            : $sensor->latestCalibration()->first();
        if ($calibration === null) return 'Not calibrated';
        if ($calibration->result === 'failed') return 'Failed';
        if ($calibration->next_calibration_at === null) return 'Calibrated; next date not set';
        if ($calibration->next_calibration_at->isPast()) return 'Overdue';
        if ($calibration->next_calibration_at->lessThanOrEqualTo(now()->addDays(max(1, (int) config('services.geopulse.calibration_due_soon_days', 30))))) return 'Due soon';
        return 'Calibrated';
    }

    private function lifecycleStatus(SensorDevice $sensor): string
    {
        if ($sensor->installation_status === 'retired') return 'Retired';
        if ($sensor->installation_status === 'maintenance') return 'Under maintenance';
        if ($sensor->latestAccuracyVerification?->result === 'failed') return 'Requires inspection';
        $components = $sensor->relationLoaded('hardwareComponents') ? $sensor->hardwareComponents : $sensor->hardwareComponents()->whereNull('replaced_at')->get();
        if ($components->contains(fn ($component) => in_array($component->physical_condition, ['degraded', 'damaged'], true) || in_array($component->operational_condition, ['intermittent', 'failed'], true))) return 'Requires inspection';
        if ($sensor->installed_at === null) return 'Installation date not recorded';
        return $sensor->installed_at->copy()->addYears(3)->isPast() ? 'Extended operational life' : 'Within expected service life';
    }

    private function hardwareCondition(SensorDevice $sensor): string
    {
        $components = $sensor->relationLoaded('hardwareComponents') ? $sensor->hardwareComponents : $sensor->hardwareComponents()->whereNull('replaced_at')->get();
        $current = $components->whereNull('replaced_at');
        if ($current->isEmpty()) return 'Not recorded';
        if ($current->contains(fn ($component) => $component->physical_condition === 'damaged' || $component->operational_condition === 'failed')) return 'Requires inspection';
        if ($current->contains(fn ($component) => $component->physical_condition === 'degraded' || $component->operational_condition === 'intermittent')) return 'Review condition';
        return 'Recorded as good';
    }
}
