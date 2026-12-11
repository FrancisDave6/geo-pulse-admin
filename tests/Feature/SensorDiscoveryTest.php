<?php

namespace Tests\Feature;

use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class SensorDiscoveryTest extends TestCase
{
    public function test_telemetry_requires_an_administrator_registered_device(): void
    {
        config(['services.geopulse.sensor_ingestion_key' => 'test-device-key']);
        Schema::create('zones', function (Blueprint $table): void {
            $table->id();
            $table->integer('farm_id');
        });
        Schema::create('sensor_devices', function (Blueprint $table): void {
            $table->id();
            $table->integer('farm_id');
            $table->integer('zone_id');
            $table->string('sensor_code')->unique();
            $table->boolean('is_active');
            $table->string('installation_status');
            $table->string('status')->nullable();
            $table->timestamp('last_seen_at')->nullable();
            $table->timestamps();
        });
        Schema::create('sensor_readings', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('zone_id')->nullable();
            $table->integer('sensor_id');
            $table->float('ph');
            $table->boolean('is_valid');
            $table->string('data_source');
            $table->timestamp('recorded_at');
            $table->timestamp('created_at');
        });
        Schema::create('sensor_deployments', function (Blueprint $table): void {
            $table->id();
            $table->integer('sensor_id');
            $table->integer('farm_id');
            $table->integer('zone_id')->nullable();
            $table->float('latitude')->nullable();
            $table->float('longitude')->nullable();
            $table->string('location_description')->nullable();
            $table->timestamp('assigned_at');
            $table->timestamp('released_at')->nullable();
            $table->timestamps();
        });
        Schema::create('sensor_status_logs', function (Blueprint $table): void {
            $table->id();
            $table->integer('sensor_id');
            $table->string('from_status')->nullable();
            $table->string('to_status');
            $table->string('reason');
            $table->timestamp('recorded_at');
            $table->timestamps();
        });
        DB::table('zones')->insert([['id' => 1, 'farm_id' => 5], ['id' => 2, 'farm_id' => 5], ['id' => 3, 'farm_id' => 6]]);
        $url = '/api/v1/sensors/AUTO-1/readings';
        $this->postJson($url, ['zone_id' => 1, 'ph' => 6.2])->assertUnauthorized();
        $this->withHeader('X-GeoPulse-Device-Key', 'test-device-key');
        $this->postJson($url, ['zone_id' => 1, 'ph' => 6.2])->assertNotFound();
        DB::table('sensor_devices')->insert([
            'id' => 1,
            'farm_id' => 5,
            'zone_id' => 1,
            'sensor_code' => 'AUTO-1',
            'is_active' => true,
            'installation_status' => 'deployed',
            'status' => 'offline',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $this->postJson($url, ['zone_id' => 1, 'ph' => 6.2])->assertCreated();
        $this->postJson($url, ['ph' => 6.4])->assertCreated();
        $this->postJson($url, ['zone_id' => 2, 'ph' => 8.1])->assertCreated();
        $this->postJson($url, ['zone_id' => 3, 'ph' => 8.2])->assertUnprocessable();
        $this->assertDatabaseCount('sensor_devices', 1);
        $this->assertDatabaseCount('sensor_readings', 3);
        $this->assertDatabaseHas('sensor_readings', ['zone_id' => 1, 'ph' => 6.2]);
        $this->assertDatabaseHas('sensor_readings', ['zone_id' => 1, 'ph' => 6.4]);
        $this->assertDatabaseHas('sensor_readings', ['zone_id' => 2, 'ph' => 8.1]);
        $this->assertDatabaseMissing('sensor_readings', ['ph' => 8.2]);
        $this->assertDatabaseHas('sensor_devices', ['id' => 1, 'zone_id' => 2]);
        $this->assertDatabaseHas('sensor_deployments', ['sensor_id' => 1, 'zone_id' => 2]);
        $this->assertDatabaseHas('sensor_status_logs', ['sensor_id' => 1, 'from_status' => 'offline', 'to_status' => 'healthy']);
        $this->assertTrue(Route::has('sensors.store'));
        $this->assertTrue(Route::has('sensors.create'));
    }
}
