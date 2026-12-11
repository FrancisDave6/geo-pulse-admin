<?php

namespace Tests\Feature;

use App\Http\Middleware\EnsureSchoolAdmin;
use App\Models\Zone;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class ZoneBoundaryTest extends TestCase
{
    public function test_drawn_boundary_is_saved_and_can_replace_an_existing_outline(): void
    {
        $this->withoutMiddleware([Authenticate::class, EnsureSchoolAdmin::class]);
        Schema::create('farms', fn (Blueprint $table) => $table->id());
        Schema::create('zones', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('farm_id');
            $table->string('name');
            $table->string('name_en')->nullable();
            $table->string('name_tl')->nullable();
            $table->string('current_crop')->nullable();
            $table->string('soil_type')->nullable();
            $table->float('area')->nullable();
            $table->string('area_unit')->nullable();
            $table->float('center_latitude');
            $table->float('center_longitude');
            $table->json('boundary_geojson');
            $table->timestamps();
        });
        DB::table('farms')->insert(['id' => 1]);
        $boundary = ['type' => 'Polygon', 'coordinates' => [[[120.63, 14.07], [120.631, 14.07], [120.6305, 14.071], [120.63, 14.07]]]];
        $data = [
            'farm_id' => 1,
            'name' => 'Actual field',
            'name_en' => 'Actual field',
            'name_tl' => 'Tunay na bukid',
            'center_latitude' => 14.07,
            'center_longitude' => 120.63,
            'boundary_geojson' => json_encode($boundary),
        ];
        $this->post('/zones', $data)->assertRedirect('/gis-map-view');
        $zone = Zone::query()->firstOrFail();
        $this->assertEquals($boundary, $zone->boundary_geojson);
        $this->assertCount(4, $zone->boundary_geojson['coordinates'][0]);
        $boundary['coordinates'][0][1] = [120.632, 14.07];
        $data['boundary_geojson'] = json_encode($boundary);
        $this->put('/zones/'.$zone->id, $data)->assertRedirect('/gis-map-view');
        $this->assertEquals($boundary, $zone->fresh()->boundary_geojson);
        $this->post('/zones', $data)->assertSessionHasErrors('boundary_geojson');
        $this->assertEquals(1, Zone::query()->count());
        $data['boundary_geojson'] = '';
        $this->post('/zones', $data)->assertSessionHasErrors('boundary_geojson');
        $data['boundary_geojson'] = json_encode(['type' => 'Polygon', 'coordinates' => [[[120, 14], [121, 14], [120, 14]]]]);
        $this->put('/zones/'.$zone->id, $data)->assertSessionHasErrors('boundary_geojson');
        $data['boundary_geojson'] = json_encode(['type' => 'Polygon', 'coordinates' => [[[120, 14], [120, 14], [120, 14], [120, 14]]]]);
        $this->post('/zones', $data)->assertSessionHasErrors('boundary_geojson');
        $this->assertEquals($boundary, $zone->fresh()->boundary_geojson);
    }
}
