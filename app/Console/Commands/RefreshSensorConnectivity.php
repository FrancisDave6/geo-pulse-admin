<?php

namespace App\Console\Commands;

use App\Models\SensorDevice;
use App\Models\Zone;
use Illuminate\Console\Command;

class RefreshSensorConnectivity extends Command
{
    protected $signature = 'sensors:refresh-connectivity';

    protected $description = 'Refresh registered sensor connectivity and record health status changes.';

    public function handle(): int
    {
        $now = now();
        $cutoff = $now->copy()->subMinutes(max(1, (int) config('services.geopulse.sensor_offline_minutes', 5)));

        SensorDevice::query()->with(['latestAccuracyVerification', 'latestCalibration', 'hardwareComponents'])->where('is_active', true)->where('installation_status', '!=', 'retired')->each(function (SensorDevice $sensor) use ($now, $cutoff): void {
            if ($sensor->installation_status === 'maintenance') {
                return;
            }

            $latestReading = $sensor->sensorReadings()->latest('recorded_at')->first();
            if ($latestReading?->zone_id !== null && $latestReading->zone_id !== $sensor->zone_id) {
                $reportedZone = Zone::query()->find($latestReading->zone_id);

                if ($reportedZone?->farm_id === $sensor->farm_id) {
                    $sensor->deploymentHistory()->whereNull('released_at')->update(['released_at' => $now]);
                    $sensor->forceFill(['zone_id' => $reportedZone->id])->save();
                    $sensor->deploymentHistory()->create([
                        'farm_id' => $sensor->farm_id,
                        'zone_id' => $reportedZone->id,
                        'latitude' => $sensor->latitude,
                        'longitude' => $sensor->longitude,
                        'location_description' => $sensor->location_description,
                        'assigned_at' => $now,
                    ]);
                }
            }
            $latestReportedAt = $latestReading?->recorded_at;
            $recentlyConnected = ($latestReportedAt !== null && $latestReportedAt->greaterThanOrEqualTo($cutoff))
                || ($sensor->last_seen_at !== null && $sensor->last_seen_at->greaterThanOrEqualTo($cutoff));
            if ($latestReportedAt !== null && ($sensor->last_seen_at === null || $latestReportedAt->greaterThan($sensor->last_seen_at))) {
                $sensor->forceFill(['last_seen_at' => $latestReportedAt])->save();
            }
            $components = $sensor->hardwareComponents->whereNull('replaced_at');
            $criticalCondition = $sensor->latestAccuracyVerification?->result === 'failed'
                || $sensor->latestCalibration?->result === 'failed'
                || $components->contains(fn ($component) => $component->physical_condition === 'damaged' || $component->operational_condition === 'failed');
            $majorReplacementNeedsChecks = $components->contains(function ($component) use ($sensor): bool {
                $major = str_contains(strtolower($component->component_name), 'soil multi-parameter sensor')
                    || str_contains(strtolower($component->component_name), 'esp32');
                if (! $major || $component->installed_at === null) return false;
                $installed = \Illuminate\Support\Carbon::parse($component->installed_at);
                return $sensor->latestCalibration?->calibrated_at === null
                    || $sensor->latestCalibration->calibrated_at->lt($installed)
                    || $sensor->latestAccuracyVerification?->result !== 'passed'
                    || $sensor->latestAccuracyVerification->verified_at->lt($installed);
            });
            $warningCondition = $components->contains(fn ($component) => $component->physical_condition === 'degraded' || $component->operational_condition === 'intermittent')
                || $sensor->latestCalibration?->result === 'failed'
                || ($sensor->latestCalibration?->next_calibration_at?->lessThanOrEqualTo($now->copy()->addDays(max(1, (int) config('services.geopulse.calibration_due_soon_days', 30)))) ?? false)
                || $majorReplacementNeedsChecks;
            $status = ! $recentlyConnected
                ? 'offline'
                : ($criticalCondition
                    ? 'critical'
                    : ($warningCondition
                        ? 'warning'
                        : ($latestReading !== null && $latestReading->is_valid ? 'healthy' : 'warning')));

            if ($sensor->status !== $status) {
                $from = $sensor->status;
                $sensor->forceFill(['status' => $status])->save();
                $reason = match (true) {
                    ! $recentlyConnected => 'No successful communication within the configured timeout.',
                    $sensor->latestAccuracyVerification?->result === 'failed' => 'Accuracy verification failed; inspection is required.',
                    $components->contains(fn ($component) => $component->physical_condition === 'damaged' || $component->operational_condition === 'failed') => 'A current hardware component is damaged or has failed.',
                    $components->contains(fn ($component) => $component->physical_condition === 'degraded' || $component->operational_condition === 'intermittent') => 'A current hardware component needs inspection.',
                    $majorReplacementNeedsChecks => 'A major component was replaced; calibration and accuracy verification are required.',
                    $sensor->latestCalibration?->result === 'failed' => 'Calibration failed and must be reviewed.',
                    $sensor->latestCalibration?->next_calibration_at?->isPast() ?? false => 'Calibration is overdue.',
                        $sensor->latestCalibration?->next_calibration_at?->lessThanOrEqualTo($now->copy()->addDays(max(1, (int) config('services.geopulse.calibration_due_soon_days', 30)))) ?? false => 'Calibration is due soon.',
                    $latestReading === null || ! $latestReading->is_valid => 'Recent communication has no latest valid reading.',
                    default => 'A recent valid device reading was received.',
                };
                $sensor->statusHistory()->create([
                    'from_status' => $from,
                    'to_status' => $status,
                    'reason' => $reason,
                    'recorded_at' => $now,
                ]);

                if ($status !== 'healthy') {
                    $this->alertOnce($sensor, 'sensor_'.$status, $status, 'Sensor '.ucfirst($status), $reason, 'connectivity');
                } elseif ($from === 'offline') {
                    $this->alertOnce($sensor, 'sensor_reconnected', 'info', 'Sensor reconnected', 'The device resumed communication and submitted a valid reading.', 'connectivity');
                    $sensor->alerts()->where('alert_type', 'sensor_offline')->whereNotIn('status', ['resolved', 'dismissed'])->update(['status' => 'resolved', 'resolved_at' => $now]);
                }
            }

            $calibration = $sensor->latestCalibration;
            if ($calibration?->next_calibration_at !== null && $calibration->next_calibration_at->lessThanOrEqualTo($now->copy()->addDays(max(1, (int) config('services.geopulse.calibration_due_soon_days', 30))))) {
                $overdue = $calibration->next_calibration_at->isPast();
                $this->alertOnce($sensor, 'calibration_due', $overdue ? 'warning' : 'info', $overdue ? 'Calibration overdue' : 'Calibration due soon', 'Calibration for '.$calibration->parameter.' is due '.$calibration->next_calibration_at->toDateString().'.', $calibration->parameter);
            }

            foreach ($components as $component) {
                if ($component->expected_replacement_at !== null && $component->expected_replacement_at->lessThanOrEqualTo($now->copy()->addDays(max(1, (int) config('services.geopulse.component_near_expiration_days', 90))))) {
                    $this->alertOnce($sensor, 'component_lifespan', 'warning', 'Component estimate needs review', $component->component_name.' is nearing or beyond its estimated replacement date. Inspect it before deciding whether to replace it.', (string) $component->id);
                }
            }

            if ($sensor->installed_at !== null) {
                $serviceLifeEnd = $sensor->installed_at->copy()->addYears(3);
                if ($serviceLifeEnd->betweenIncluded($now, $now->copy()->addDays(max(1, (int) config('services.geopulse.device_lifecycle_alert_days', 30))))) {
                    $this->alertOnce($sensor, 'device_lifecycle', 'info', 'Expected service-life date approaching', 'The calculated 3-year date is approaching. Review condition and verification records; the device does not expire automatically.', 'service-life');
                } elseif ($serviceLifeEnd->isPast()) {
                    $this->alertOnce($sensor, 'device_extended_life', 'info', 'Device is beyond expected service life', 'The 3-year calculated date has passed. This is not an automatic expiry; review inspection and verification records.', 'service-life');
                }
            }
        });

        $this->info('Sensor connectivity status refreshed.');

        return self::SUCCESS;
    }

    private function alertOnce(SensorDevice $sensor, string $type, string $severity, string $title, string $message, string $parameter): void
    {
        $exists = $sensor->alerts()->where('alert_type', $type)->where('parameter_name', $parameter)->where(fn ($query) => $query->whereNull('status')->orWhereNotIn('status', ['resolved', 'dismissed']))->exists();
        if ($exists) return;

        $sensor->alerts()->create(['farm_id' => $sensor->farm_id, 'alert_type' => $type, 'severity' => $severity, 'title' => $title, 'message' => $message, 'parameter_name' => $parameter, 'status' => 'open']);
    }
}
