<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class LocationSearchController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $data = $request->validate(['q' => ['required', 'string', 'min:1', 'max:250']]);

        try {
            $results = Cache::remember('location-search:'.hash('sha256', mb_strtolower(trim($data['q']))), 86400, function () use ($data): array {
                try {
                    $response = Http::acceptJson()->connectTimeout(2)->timeout(3)->get(config('services.geocoding.url'), [
                        'q' => $data['q'], 'limit' => 5, 'lang' => 'en',
                        'lat' => 14.07, 'lon' => 120.63,
                    ])->throw();
                } catch (\Throwable) {
                    $fallback = Http::acceptJson()->connectTimeout(2)->timeout(5)->get(config('services.geocoding.fallback_url', 'https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates'), [
                        'f' => 'json', 'SingleLine' => $data['q'], 'maxLocations' => 5,
                        'sourceCountry' => 'PHL', 'outSR' => 4326,
                    ])->throw();

                    if ($fallback->json('error') !== null) {
                        throw new \RuntimeException('The fallback address service returned an error.');
                    }

                    return collect($fallback->json('candidates', []))
                        ->filter(fn (array $candidate): bool => is_numeric($candidate['location']['x'] ?? null)
                            && is_numeric($candidate['location']['y'] ?? null)
                            && abs($candidate['location']['x']) <= 180 && abs($candidate['location']['y']) <= 90)
                        ->map(fn (array $candidate): array => [
                            'latitude' => (float) $candidate['location']['y'],
                            'longitude' => (float) $candidate['location']['x'],
                            'label' => $candidate['address'],
                        ])->values()->all();
                }

                return collect($response->json('features', []))->filter(function (array $feature): bool {
                    $coordinates = $feature['geometry']['coordinates'] ?? [];

                    return count($coordinates) >= 2 && is_numeric($coordinates[0]) && is_numeric($coordinates[1])
                        && abs($coordinates[0]) <= 180 && abs($coordinates[1]) <= 90;
                })->map(function (array $feature): array {
                    $properties = $feature['properties'] ?? [];

                    return [
                        'latitude' => (float) $feature['geometry']['coordinates'][1],
                        'longitude' => (float) $feature['geometry']['coordinates'][0],
                        'label' => implode(', ', array_unique(array_filter([
                            $properties['name'] ?? null, $properties['street'] ?? null,
                            $properties['district'] ?? null, $properties['city'] ?? null,
                            $properties['state'] ?? null, $properties['country'] ?? null,
                        ]))),
                    ];
                })->values()->all();
            });
        } catch (\Throwable $exception) {
            report($exception);

            return response()->json(['message' => 'Address lookup is unavailable. Try again or select a point on the map.'], 503);
        }

        return response()->json(['results' => $results]);
    }
}
