<?php

namespace App\Http\Controllers;

use App\Http\Requests\ZoneRequest;
use App\Models\Farm;
use App\Models\Zone;
use App\Support\Gis\GeoJsonBoundary;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ZoneController extends Controller
{
    public function create(Request $request): Response
    {
        return Inertia::render('Zones/Create', [
            'farms' => Farm::query()->orderBy('farm_name')->get(['id', 'farm_name', 'latitude', 'longitude', 'current_crop', 'soil_type']),
            'existingZones' => $this->existingZones(),
            'selectedFarmId' => Farm::query()->whereKey($request->query('farm_id'))->value('id'),
        ]);
    }

    public function edit(Zone $zone): Response
    {
        return Inertia::render('Zones/Create', [
            'zone' => $zone,
            'existingZones' => $this->existingZones(),
            'farms' => Farm::query()->orderBy('farm_name')->get(['id', 'farm_name', 'latitude', 'longitude', 'current_crop', 'soil_type']),
        ]);
    }

    private function existingZones(): array
    {
        return Zone::query()->get(['id', 'farm_id', 'name', 'boundary_geojson'])
            ->map(fn (Zone $zone): array => [
                'id' => $zone->id, 'farm_id' => $zone->farm_id, 'name' => $zone->name,
                'boundary_geojson' => GeoJsonBoundary::normalize($zone->boundary_geojson),
            ])->filter(fn (array $zone): bool => $zone['boundary_geojson'] !== null)->values()->all();
    }

    public function update(ZoneRequest $request, Zone $zone): RedirectResponse
    {
        $data = $request->validated();
        $data['boundary_geojson'] = GeoJsonBoundary::normalize($data['boundary_geojson']);
        $zone->update($data);

        return to_route('gis-map-view')->with('success', 'Zone boundary updated. The map now highlights the saved field outline.');
    }

    public function store(ZoneRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['boundary_geojson'] = GeoJsonBoundary::normalize($data['boundary_geojson']);

        Zone::query()->create($data);

        return to_route('gis-map-view')->with('success', 'Field zone registered with its saved field boundary.');
    }
}
