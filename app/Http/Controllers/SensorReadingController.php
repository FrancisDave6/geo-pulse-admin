<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\NormalizesIndexFilters;
use App\Http\Requests\SensorReadingRequest;
use App\Models\SensorDevice;
use App\Models\SensorReading;
use App\Models\Zone;
use Dompdf\Dompdf;
use Dompdf\Options;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SensorReadingController extends Controller
{
    use NormalizesIndexFilters;

    public function exportReading(Request $request, SensorReading $sensorReading): HttpResponse|StreamedResponse
    {
        $request->validate(['format' => ['nullable', 'in:csv,pdf']]);
        $filters = array_fill_keys(['from', 'to', 'search', 'status', 'sensor_id', 'farm_id', 'zone_id'], null);
        $filters['zone_id'] = $sensorReading->zone_id;
        $query = SensorReading::query()->whereKey($sensorReading->id);
        $filename = 'sensor-reading-'.$sensorReading->id;
        if ($request->query('format', 'csv') === 'csv') {
            return $this->downloadReadings($query, $filename);
        }

        $options = new Options;
        $options->set('isRemoteEnabled', false);
        $options->set('isPhpEnabled', false);
        $pdf = new Dompdf($options);
        $pdf->setPaper('a4', 'portrait');
        $pdf->loadHtml(view('exports.reading-history', [
            'readings' => $query->with(['zone.farm', 'sensorDevice'])->orderByDesc('recorded_at')->orderByDesc('id')->get(),
            'filters' => $filters,
            'readingId' => $sensorReading->id,
            'geoPulseLogo' => 'data:image/png;base64,'.base64_encode(file_get_contents(public_path('geo-pulse.png'))),
            'zone' => $filters['zone_id'] ? Zone::query()->findOrFail($filters['zone_id']) : null,
            'generatedAt' => now()->utc()->format('Y-m-d H:i:s').' UTC',
        ])->render());
        $pdf->render();
        $pdf->getCanvas()->page_text(470, 812, 'Page {PAGE_NUM} / {PAGE_COUNT}', null, 8, [0.35, 0.4, 0.38]);

        return response($pdf->output(), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="'.$filename.'-'.now()->format('Y-m-d').'.pdf"',
        ]);
    }

    private function historyFilters(Request $request): array
    {
        $dates = $request->validate([
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d', ...($request->filled('from') ? ['after_or_equal:from'] : [])],
        ]);

        return [
            'from' => $dates['from'] ?? null,
            'to' => $dates['to'] ?? null,
            'search' => $this->queryString($request, 'search'),
            'status' => $this->statusQuery($request),
            'sensor_id' => $this->positiveIntegerQuery($request, 'sensor_id'),
            'farm_id' => $this->positiveIntegerQuery($request, 'farm_id'),
            'zone_id' => $this->positiveIntegerQuery($request, 'zone_id'),
        ];

    }

    private function historyQuery(array $filters): Builder
    {
        return SensorReading::query()
            ->when($filters['search'] !== null, function (Builder $query) use ($filters): void {
                $search = '%'.$filters['search'].'%';

                $query->where(function (Builder $query) use ($search): void {
                    $query
                        ->whereLike('reading_status', $search)
                        ->orWhereLike('data_source', $search)
                        ->orWhereHas('sensorDevice', function (Builder $sensorQuery) use ($search): void {
                            $sensorQuery
                                ->whereLike('sensor_code', $search)
                                ->orWhereLike('device_name', $search);
                        });
                });
            })
            ->when($filters['status'] !== null, function (Builder $query) use ($filters): void {
                $query->where('reading_status', $filters['status']);
            })
            ->when($filters['sensor_id'] !== null, function (Builder $query) use ($filters): void {
                $query->where('sensor_id', $filters['sensor_id']);
            })
            ->when($filters['farm_id'] !== null, function (Builder $query) use ($filters): void {
                $query->whereHas('zone', function (Builder $zoneQuery) use ($filters): void {
                    $zoneQuery->where('farm_id', $filters['farm_id']);
                });
            })
            ->when($filters['zone_id'] !== null, fn (Builder $query) => $query->where('zone_id', $filters['zone_id']))
            ->when($filters['from'] !== null, fn (Builder $query) => $query->whereDate('recorded_at', '>=', $filters['from']))
            ->when($filters['to'] !== null, fn (Builder $query) => $query->whereDate('recorded_at', '<=', $filters['to']));
    }

    public function export(SensorDevice $sensor): StreamedResponse
    {
        return $this->downloadReadings($sensor->sensorReadings()->getQuery(), 'sensor-'.$sensor->id);
    }

    public function exportZone(Zone $zone): StreamedResponse
    {
        return $this->downloadReadings(
            SensorReading::query()->where('zone_id', $zone->id),
            'zone-'.$zone->id,
        );
    }

    private function downloadReadings(Builder $query, string $filename): StreamedResponse
    {
        return response()->streamDownload(function () use ($query): void {
            $output = fopen('php://output', 'w');
            fwrite($output, "\xEF\xBB\xBF");
            $safeText = static fn (?string $value): string => preg_match('/^[\s]*[=+@-]/u', $value ?? '') ? "'".$value : ($value ?? '');
            fputcsv($output, ['Reading ID', 'Sensor code', 'Farm', 'Zone', 'Recorded at (UTC)', 'Received at (UTC)', 'Soil moisture (%)', 'Soil temperature (C)', 'Air temperature (C)', 'Humidity (%)', 'pH', 'Nitrogen', 'Phosphorus', 'Potassium', 'Reading status', 'Valid', 'Data source'], ',', '"', '');
            foreach ($query->with(['zone.farm', 'sensorDevice.farm'])->lazyById(1000) as $reading) {
                $sensor = $reading->sensorDevice;
                fputcsv($output, [
                    $reading->id, $safeText($sensor?->sensor_code), $safeText($reading->zone?->farm?->farm_name ?? $sensor?->farm?->farm_name),
                    $safeText($reading->zone?->name), $reading->recorded_at?->copy()->utc()->format('Y-m-d H:i:s'),
                    $reading->created_at?->copy()->utc()->format('Y-m-d H:i:s'),
                    $reading->soil_moisture, $reading->soil_temperature, $reading->air_temperature,
                    $reading->humidity, $reading->ph, $reading->nitrogen, $reading->phosphorus,
                    $reading->potassium, $safeText($reading->reading_status), $reading->is_valid ? 'Yes' : 'No',
                    $safeText($reading->data_source),
                ], ',', '"', '');
            }
            fclose($output);
        }, $filename.'-readings-'.now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /**
     * Display a paginated, filterable sensor-reading log.
     */
    public function index(Request $request): Response
    {
        $filters = $this->historyFilters($request);
        $readings = $this->historyQuery($filters)
            ->with(['sensorDevice.farm:id,farm_name,municipality,province', 'zone.farm:id,farm_name,municipality,province'])
            ->withCount(['cropPredictions', 'fertilizerPredictions', 'alerts'])
            ->orderByDesc('recorded_at')->orderByDesc('created_at')->orderByDesc('id')
            ->paginate(12)->withQueryString();

        return Inertia::render('SensorReadings/Index', [
            'readings' => $readings,
            'zone' => $filters['zone_id'] !== null ? Zone::query()->with('farm:id,farm_name')->findOrFail($filters['zone_id']) : null,
            'filters' => $filters,
            'sensors' => $this->sensorOptions($filters['zone_id']),
        ]);
    }

    /**
     * Show the form for recording a reading.
     */
    public function create(): Response
    {
        return Inertia::render('SensorReadings/Create', [
            'formOptions' => [
                'sensors' => $this->sensorOptions(),
            ],
        ]);
    }

    /**
     * Store a newly recorded sensor reading.
     */
    public function store(SensorReadingRequest $request): RedirectResponse
    {
        SensorReading::query()->create($this->payload($request));

        return to_route('sensor-readings.index')->with('success', 'Sensor reading recorded successfully.');
    }

    /**
     * Display a sensor reading without introducing a duplicate detail page.
     */
    public function show(SensorReading $sensorReading): Response
    {
        $sensorReading->load([
            'sensorDevice.farm:id,farm_name,municipality,province,latitude,longitude',
            'cropPredictions.fertilizerPredictions',
            'fertilizerPredictions',
            'alerts.sensorDevice',
        ])->loadCount(['cropPredictions', 'fertilizerPredictions', 'alerts']);

        return Inertia::render('SensorReadings/Edit', [
            'sensorReading' => $sensorReading,
            'readOnly' => true,
            'formOptions' => [
                'sensors' => $this->sensorOptions(),
            ],
        ]);
    }

    /**
     * Remove the specified sensor reading.
     */
    public function destroy(SensorReading $sensorReading): RedirectResponse
    {
        if (
            $sensorReading->cropPredictions()->exists()
            || $sensorReading->fertilizerPredictions()->exists()
            || $sensorReading->alerts()->exists()
        ) {
            return to_route('sensor-readings.index')->with(
                'error',
                'This reading cannot be removed while predictions or alerts still reference it.',
            );
        }

        $sensorReading->delete();

        return to_route('sensor-readings.index')->with('success', 'Sensor reading removed successfully.');
    }

    /**
     * @return Collection<int, SensorDevice>
     */
    private function sensorOptions(?int $zoneId = null)
    {
        return SensorDevice::query()
            ->when($zoneId !== null, fn (Builder $query) => $query->whereHas('sensorReadings', fn (Builder $reading) => $reading->where('zone_id', $zoneId)))
            ->with('farm:id,farm_name,municipality,province')
            ->select(['id', 'farm_id', 'sensor_code', 'device_name', 'status'])
            ->orderBy('sensor_code')
            ->get();
    }

    /**
     * Preserve database defaults for optional reading state fields.
     *
     * @return array<string, mixed>
     */
    private function payload(SensorReadingRequest $request): array
    {
        $payload = $request->validated();

        foreach (['reading_status', 'data_source', 'recorded_at'] as $field) {
            if (($payload[$field] ?? null) === null) {
                unset($payload[$field]);
            }
        }

        return $payload;
    }
}
