<?php

namespace App\Http\Controllers;

use App\Models\Alert;
use App\Models\Announcement;
use App\Models\CropCycle;
use App\Models\CropPrediction;
use App\Models\Farm;
use App\Models\SensorDevice;
use App\Models\SensorReading;
use App\Models\User;
use App\Models\Zone;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the database-backed operations overview.
     */
    public function __invoke(): Response
    {
        $deviceStatusCounts = SensorDevice::query()
            ->selectRaw('lower(status) as status, count(*) as total')
            ->groupByRaw('lower(status)')
            ->pluck('total', 'status');

        $latestReadings = SensorReading::query()
            ->with([
                'sensorDevice:id,farm_id,sensor_code,status',
                'sensorDevice.farm:id,farm_name,current_crop',
            ])
            ->latest('recorded_at')
            ->limit(6)
            ->get();

        $latestValidReading = SensorReading::query()
            ->where('is_valid', true)
            ->latest('recorded_at')
            ->first(['id', 'soil_moisture', 'ph', 'soil_temperature', 'nitrogen', 'phosphorus', 'potassium', 'recorded_at']);

        $latestAlerts = Alert::query()
            ->with([
                'farm:id,farm_name',
                'sensorDevice:id,sensor_code,status',
                'sensorReading:id,sensor_id,recorded_at',
            ])
            ->latest()
            ->limit(5)
            ->get();

        $announcements = Announcement::query()
            ->whereIn('status', ['published', 'active'])
            ->latest('published_at')
            ->limit(3)
            ->get();

        $trendStart = now()->subYear()->startOfDay();
        $soilTrend = SensorReading::query()
            ->where('is_valid', true)
            ->where('recorded_at', '>=', $trendStart)
            ->selectRaw('date(recorded_at) as date')
            ->selectRaw('avg(soil_moisture) as moisture')
            ->selectRaw('avg(ph) as ph')
            ->selectRaw('avg(soil_temperature) as soil_temperature')
            ->selectRaw('avg(nitrogen) as nitrogen')
            ->selectRaw('avg(phosphorus) as phosphorus')
            ->selectRaw('avg(potassium) as potassium')
            ->groupByRaw('date(recorded_at)')
            ->orderBy('date')
            ->get()
            ->map(static function (SensorReading $reading): array {
                $point = [
                'date' => Carbon::parse((string) $reading->getAttribute('date'))->toDateString(),
                ];
                foreach (['moisture', 'ph', 'soil_temperature', 'nitrogen', 'phosphorus', 'potassium'] as $parameter) {
                    $value = $reading->getAttribute($parameter);
                    $point[$parameter] = $value === null ? null : round((float) $value, 2);
                }

                return $point;
            })
            ->values();

        $lastDaySoilReadings = SensorReading::query()
            ->where('is_valid', true)
            ->where('recorded_at', '>=', now()->subDay())
            ->where(function ($query): void {
                $query->whereNotNull('soil_moisture')->orWhereNotNull('ph')->orWhereNotNull('soil_temperature')
                    ->orWhereNotNull('nitrogen')->orWhereNotNull('phosphorus')->orWhereNotNull('potassium');
            })
            ->orderBy('recorded_at')
            ->get(['recorded_at', 'soil_moisture', 'ph', 'soil_temperature', 'nitrogen', 'phosphorus', 'potassium'])
            ->map(static function (SensorReading $reading): array {
                $point = ['timestamp' => $reading->recorded_at?->toIso8601String()];
                foreach (['soil_moisture' => 'moisture', 'ph' => 'ph', 'soil_temperature' => 'soil_temperature', 'nitrogen' => 'nitrogen', 'phosphorus' => 'phosphorus', 'potassium' => 'potassium'] as $field => $parameter) {
                    $value = $reading->getAttribute($field);
                    $point[$parameter] = $value === null ? null : round((float) $value, 2);
                }

                return $point;
            })
            ->values();

        $cropOutcomes = CropCycle::query()
            ->selectRaw("sum(case when status = 'harvested' then 1 else 0 end) as harvested")
            ->selectRaw("sum(case when status = 'failed' then 1 else 0 end) as failed")
            ->selectRaw("sum(case when status in ('growing', 'ready_for_harvest') then 1 else 0 end) as in_progress")
            ->first();

        $harvested = (int) ($cropOutcomes?->getAttribute('harvested') ?? 0);
        $failed = (int) ($cropOutcomes?->getAttribute('failed') ?? 0);
        $completed = $harvested + $failed;

        return Inertia::render('Dashboard', [
            'summary' => [
                'sensors' => [
                    'healthy' => (int) ($deviceStatusCounts['healthy'] ?? 0),
                    'warning' => (int) ($deviceStatusCounts['warning'] ?? 0),
                    'critical' => (int) ($deviceStatusCounts['critical'] ?? 0),
                    'offline' => (int) ($deviceStatusCounts['offline'] ?? 0),
                    'total' => (int) $deviceStatusCounts->sum(),
                ],
                'farms' => [
                    'count' => Farm::query()->count(),
                    'active_area' => round((float) Farm::query()->where('status', 'active')->sum('farm_size'), 2),
                ],
                'open_alerts' => Alert::query()->where('status', '!=', 'resolved')->count(),
                'crop_success' => [
                    'harvested' => $harvested,
                    'failed' => $failed,
                    'in_progress' => (int) ($cropOutcomes?->getAttribute('in_progress') ?? 0),
                    'rate' => $completed === 0 ? null : round(($harvested / $completed) * 100, 1),
                ],
                'supervision' => [
                    'users' => User::query()->count(),
                    'zones' => Zone::query()->count(),
                    'active_sensors' => SensorDevice::query()->where('is_active', true)->count(),
                    'offline_sensors' => SensorDevice::query()->whereRaw('lower(status) = ?', ['offline'])->count(),
                    'healthy_fields' => Zone::query()->whereHas('sensorDevices', fn ($query) => $query->whereRaw('lower(status) = ?', ['healthy']))->count(),
                    'attention_fields' => Zone::query()->whereHas('sensorDevices', fn ($query) => $query->whereRaw('lower(status) = ?', ['warning']))->count(),
                    'critical_fields' => Zone::query()->whereHas('sensorDevices', fn ($query) => $query->whereRaw('lower(status) = ?', ['critical']))->count(),
                ],
            ],
            'latestReadings' => $latestReadings,
            'latestValidReading' => $latestValidReading,
            'latestAlerts' => $latestAlerts,
            'announcements' => $announcements,
            'charts' => [
                'soilTrend' => $soilTrend,
                'lastDaySoilReadings' => $lastDaySoilReadings,
                'averages' => [
                    'moisture' => $this->nullableRounded($latestValidReading?->soil_moisture),
                    'ph' => $this->nullableRounded($latestValidReading?->ph),
                    'soil_temperature' => $this->nullableRounded($latestValidReading?->soil_temperature),
                    'air_temperature' => null,
                    'humidity' => null,
                    'nitrogen' => $this->nullableRounded($latestValidReading?->nitrogen),
                    'phosphorus' => $this->nullableRounded($latestValidReading?->phosphorus),
                    'potassium' => $this->nullableRounded($latestValidReading?->potassium),
                ],
                'cropSuccess' => CropCycle::query()
                    ->selectRaw('crop_name')
                    ->selectRaw("sum(case when status = 'harvested' then 1 else 0 end) as harvested")
                    ->selectRaw("sum(case when status = 'failed' then 1 else 0 end) as failed")
                    ->groupBy('crop_name')
                    ->orderBy('crop_name')
                    ->get()
                    ->map(static function (CropCycle $cycle): array {
                        $harvested = (int) $cycle->getAttribute('harvested');
                        $failed = (int) $cycle->getAttribute('failed');
                        $completed = $harvested + $failed;

                        return [
                            'crop' => (string) $cycle->getAttribute('crop_name'),
                            'harvested' => $harvested,
                            'failed' => $failed,
                            'rate' => $completed === 0 ? null : round(($harvested / $completed) * 100, 1),
                        ];
                    })
                    ->values(),
                'cropRecommendations' => CropPrediction::query()
                    ->whereNotNull('best_crop')
                    ->selectRaw('best_crop as crop')
                    ->selectRaw('count(*) as recommendations')
                    ->groupBy('best_crop')
                    ->orderByDesc('recommendations')
                    ->orderBy('best_crop')
                    ->get()
                    ->map(static fn (CropPrediction $prediction): array => [
                        'crop' => (string) $prediction->getAttribute('crop'),
                        'recommendations' => (int) $prediction->getAttribute('recommendations'),
                    ])
                    ->values(),
            ],
        ]);
    }

    /**
     * Convert database aggregate results into nullable dashboard values.
     */
    private function nullableRounded(mixed $value): ?float
    {
        return $value === null ? null : round((float) $value, 1);
    }
}
