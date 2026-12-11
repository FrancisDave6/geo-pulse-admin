<?php

namespace Tests\Feature;

use App\Http\Middleware\EnsureSchoolAdmin;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class LocationSearchTest extends TestCase
{
    public function test_search_requires_authentication(): void
    {
        $this->get('/locations/search?q=Nasugbu')->assertRedirect('/login');
    }

    public function test_address_search_maps_coordinates_and_caches_results(): void
    {
        $this->withoutMiddleware([Authenticate::class, EnsureSchoolAdmin::class]);
        Cache::flush();
        Http::preventStrayRequests();
        Http::fake(['photon.komoot.io/*' => Http::response(['features' => [
            ['geometry' => ['coordinates' => [120.63, 14.07]], 'properties' => ['name' => 'Nasugbu', 'state' => 'Batangas', 'country' => 'Philippines']],
            ['geometry' => ['coordinates' => [999, 14]], 'properties' => []],
        ]])]);
        $this->getJson('/locations/search?q=Nasugbu')->assertOk()->assertJsonCount(1, 'results')
            ->assertJsonPath('results.0.latitude', 14.07)->assertJsonPath('results.0.longitude', 120.63)
            ->assertJsonPath('results.0.label', 'Nasugbu, Batangas, Philippines');
        $this->getJson('/locations/search?q=Nasugbu')->assertOk();
        Http::assertSentCount(1);
        $this->getJson('/locations/search?q=a')->assertOk()->assertJsonCount(1, 'results');
        $this->getJson('/locations/search?q=')->assertUnprocessable()->assertJsonValidationErrors('q');
    }

    public function test_lookup_failure_returns_a_recoverable_message(): void
    {
        $this->withoutMiddleware([Authenticate::class, EnsureSchoolAdmin::class]);
        Cache::flush();
        Http::fake([
            'photon.komoot.io/*' => Http::response([], 503),
            'geocode.arcgis.com/*' => Http::response([], 503),
        ]);
        $this->getJson('/locations/search?q=Batangas')->assertStatus(503)->assertJsonStructure(['message']);
    }

    public function test_search_uses_backup_when_primary_provider_fails(): void
    {
        $this->withoutMiddleware([Authenticate::class, EnsureSchoolAdmin::class]);
        Cache::flush();
        Http::preventStrayRequests();
        Http::fake([
            'photon.komoot.io/*' => Http::response([], 503),
            'geocode.arcgis.com/*' => Http::response(['candidates' => [
                ['address' => 'Matabungkay, Lian, Batangas', 'location' => ['x' => 120.63, 'y' => 13.95]],
                ['address' => 'Invalid', 'location' => ['x' => 999, 'y' => 13]],
            ]]),
        ]);

        $this->getJson('/locations/search?q=Matabungkay')->assertOk()
            ->assertJsonCount(1, 'results')
            ->assertJsonPath('results.0.label', 'Matabungkay, Lian, Batangas')
            ->assertJsonPath('results.0.latitude', 13.95)
            ->assertJsonPath('results.0.longitude', 120.63);
        Http::assertSentCount(2);
    }
}
