<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\NormalizesIndexFilters;
use App\Http\Requests\FarmRequest;
use App\Models\Farm;
use App\Models\FarmerProfile;
use App\Support\Gis\GeoJsonBoundary;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FarmController extends Controller
{
    use NormalizesIndexFilters;

    /**
     * Display a paginated farm directory.
     */
    public function index(Request $request): Response
    {
        $filters = ['search' => $this->queryString($request, 'search')];

        $farms = Farm::query()
            ->with(['zones' => fn (HasMany $zones): HasMany => $zones
                ->whereRaw('LOWER(TRIM(name)) <> ?', ['zone c'])
                ->withCount('sensorDevices')
                ->orderBy('name')])
            ->withCount(['zones' => fn (Builder $zones): Builder => $zones
                ->whereRaw('LOWER(TRIM(name)) <> ?', ['zone c'])])
            ->when($filters['search'] !== null, function (Builder $query) use ($filters): void {
                $search = '%'.$filters['search'].'%';

                $query->where(function (Builder $query) use ($search): void {
                    $query
                        ->whereLike('farm_name', $search)
                        ->orWhereLike('municipality', $search)
                        ->orWhereLike('province', $search)
                        ->orWhereHas('zones', fn (Builder $zone): Builder => $zone
                            ->whereRaw('LOWER(TRIM(name)) <> ?', ['zone c'])
                            ->where(function (Builder $zoneSearch) use ($search): void {
                                $zoneSearch->whereLike('name', $search)
                                    ->orWhereLike('current_crop', $search)
                                    ->orWhereLike('soil_type', $search);
                            }));
                });
            })
            ->orderBy('farm_name')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Farms/Index', [
            'farms' => $farms,
            'filters' => $filters,
        ]);
    }

    /**
     * New field records are shared with the farmer application through zones.
     */
    public function create(): Response
    {
        return Inertia::render('Farms/Create', [
            'farmers' => $this->farmerOptions(),
        ]);
    }

    /**
     * Store a newly created farm.
     */
    public function store(FarmRequest $request): RedirectResponse
    {
        $farm = Farm::query()->create($this->payload($request));

        return to_route('zones.create', ['farm_id' => $farm->id])
            ->with('success', 'Farm registered. It is selected for your new field zone.');
    }

    /**
     * Display a farm without introducing a separate duplicate detail page.
     */
    public function show(Farm $farm): Response
    {
        $farm->load([
            'sensorDevices' => fn ($query) => $query->latest('last_seen_at'),
            'thresholdSettings.sensorDevice',
            'alerts.sensorDevice',
        ])->loadCount(['sensorDevices', 'alerts', 'cropPredictions', 'fertilizerPredictions']);

        return Inertia::render('Farms/Edit', [
            'farm' => array_merge($farm->toArray(), ['boundary_geojson' => GeoJsonBoundary::normalize($farm->boundary_geojson)]),
            'readOnly' => true,
            'farmers' => $this->farmerOptions(),
        ]);
    }

    /**
     * Show the form for editing a farm.
     */
    public function edit(Farm $farm): Response
    {
        return Inertia::render('Farms/Edit', [
            'farm' => array_merge($farm->toArray(), ['boundary_geojson' => GeoJsonBoundary::normalize($farm->boundary_geojson)]),
            'readOnly' => false,
            'farmers' => $this->farmerOptions(),
        ]);
    }

    /**
     * Update the specified farm.
     */
    public function update(FarmRequest $request, Farm $farm): RedirectResponse
    {
        $farm->update($this->payload($request));

        return to_route('farms.index')->with('success', 'Farm updated successfully.');
    }

    /**
     * Remove the specified farm.
     */
    public function destroy(Farm $farm): RedirectResponse
    {
        if (
            $farm->sensorDevices()->exists()
            || $farm->cropPredictions()->exists()
            || $farm->fertilizerPredictions()->exists()
            || $farm->alerts()->exists()
            || $farm->thresholdSettings()->exists()
        ) {
            return to_route('farms.index')->with(
                'error',
                'This farm cannot be removed while operational records are still linked to it.',
            );
        }

        $farm->delete();

        return to_route('farms.index')->with('success', 'Farm removed successfully.');
    }

    /**
     * Preserve database defaults when an optional form status is blank.
     *
     * @return array<string, mixed>
     */
    private function payload(FarmRequest $request): array
    {
        $payload = $request->validated();

        if (array_key_exists('boundary_geojson', $payload) && $payload['boundary_geojson'] !== null) {
            $payload['boundary_geojson'] = GeoJsonBoundary::normalize($payload['boundary_geojson']);
        }

        if (($payload['status'] ?? null) === null) {
            unset($payload['status']);
        }

        return $payload;
    }

    /** @return list<array{id: string, name: string}> */
    private function farmerOptions(): array
    {
        return FarmerProfile::query()
            ->orderBy('full_name')
            ->get(['id', 'full_name'])
            ->map(fn (FarmerProfile $farmer): array => ['id' => $farmer->id, 'name' => $farmer->full_name])
            ->all();
    }
}
