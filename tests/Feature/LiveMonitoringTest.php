<?php

namespace Tests\Feature;

use App\Http\Middleware\EnsureSchoolAdmin;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LiveMonitoringTest extends TestCase
{
    public function test_monitoring_uses_farmland_zones_including_empty_zones(): void
    {
        $this->withoutMiddleware([Authenticate::class, EnsureSchoolAdmin::class]);
        Schema::create('farms', function (Blueprint $table): void {
            $table->id();
            foreach (['farm_name', 'municipality', 'province'] as $field) {
                $table->string($field)->nullable();
            }
        });
        Schema::create('zones', function (Blueprint $table): void {
            $table->id();
            $table->integer('farm_id');
            $table->string('name');
            $table->string('current_crop')->nullable();
            $table->string('soil_type')->nullable();
        });
        Schema::create('sensor_devices', function (Blueprint $table): void {
            $table->id();
            $table->integer('farm_id');
            $table->integer('zone_id')->nullable();
            $table->string('sensor_code');
            $table->string('device_name')->nullable();
            $table->string('status');
            $table->boolean('is_active')->default(true);
            $table->timestamp('last_seen_at')->nullable();
        });
        Schema::create('sensor_readings', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('zone_id')->nullable();
            $table->integer('sensor_id');
            $table->timestamp('recorded_at');
            $table->timestamp('created_at')->nullable();
            $table->string('reading_status')->nullable();
            $table->string('data_source')->nullable();
            $table->float('ph');
        });
        foreach (['crop_predictions', 'fertilizer_predictions', 'alerts'] as $name) {
            Schema::create($name, function (Blueprint $table): void {
                $table->id();
                $table->integer('reading_id');
            });
        }
        DB::table('farms')->insert(['id' => 1, 'farm_name' => 'Corn Farm', 'municipality' => 'Nasugbu']);
        DB::table('zones')->insert([
            ['id' => 1, 'farm_id' => 1, 'name' => 'Zone 1'],
            ['id' => 2, 'farm_id' => 1, 'name' => 'Zone A'],
        ]);
        DB::table('sensor_devices')->insert([
            ['id' => 1, 'farm_id' => 1, 'zone_id' => 2, 'sensor_code' => 'ASSIGNED', 'status' => 'healthy', 'is_active' => true, 'last_seen_at' => now()],
            ['id' => 2, 'farm_id' => 1, 'zone_id' => null, 'sensor_code' => 'UNASSIGNED', 'status' => 'healthy', 'is_active' => true, 'last_seen_at' => null],
        ]);
        DB::table('sensor_readings')->insert(['zone_id' => 2, 'sensor_id' => 1, 'recorded_at' => '2026-10-10 01:00:00', 'created_at' => now(), 'ph' => 6.5]);
        $this->get('/live-monitoring')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('LiveMonitoring')->has('monitoredZones.data', 2)
            ->where('monitoredZones.data.0.name', 'Zone 1')
            ->has('monitoredZones.data.0.sensor_devices', 0)
            ->where('monitoredZones.data.1.farm.farm_name', 'Corn Farm')
            ->has('monitoredZones.data.1.sensor_devices', 1)
            ->where('monitoredZones.data.1.sensor_devices.0.sensor_code', 'ASSIGNED')
            ->where('monitoredZones.data.1.sensor_devices.0.latest_reading.ph', 6.5)
            ->where('monitoredZones.data.1.sensor_devices.0.status', 'online')
            ->where('monitoredZones.data.0.connectivity', 'offline'));
        $this->get('/live-monitoring?status=online')->assertOk()->assertInertia(fn (Assert $page) => $page->has('monitoredZones.data', 1)->where('monitoredZones.data.0.id', 2));
        $this->get('/live-monitoring?status=offline')->assertOk()->assertInertia(fn (Assert $page) => $page->has('monitoredZones.data', 1)->where('monitoredZones.data.0.id', 1));
        DB::table('sensor_devices')->where('id', 1)->update(['last_seen_at' => now()->subMinutes(11)]);
        $this->get('/live-monitoring?status=offline')->assertOk()->assertInertia(fn (Assert $page) => $page->has('monitoredZones.data', 2)->where('monitoredZones.data.1.sensor_devices.0.status', 'offline'));
        $this->get('/sensor-readings?zone_id=1')->assertOk()->assertInertia(fn (Assert $page) => $page->has('readings.data', 0)->where('zone.name', 'Zone 1'));
        $this->get('/sensor-readings?zone_id=2')->assertOk()->assertInertia(fn (Assert $page) => $page->has('readings.data', 1)->where('readings.data.0.ph', 6.5)->where('zone.name', 'Zone A'));
        DB::table('sensor_readings')->insert([
            ['zone_id' => 2, 'sensor_id' => 1, 'recorded_at' => '2026-10-01 09:00:00', 'created_at' => now(), 'ph' => 5.8],
            ['zone_id' => null, 'sensor_id' => 2, 'recorded_at' => '2026-10-01 09:00:00', 'created_at' => now(), 'ph' => 8.9],
        ]);
        $this->get('/sensor-readings?zone_id=2')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->has('readings.data', 2)->has('sensors', 1)
            ->where('readings.data.0.ph', 6.5)->where('readings.data.1.ph', 5.8));
        $this->get('/sensor-readings?zone_id=2&from=2026-10-01&to=2026-10-01')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->has('readings.data', 1)->where('readings.data.0.ph', 5.8));
        $this->get('/sensor-readings?zone_id=2&to=2026-10-02')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->has('readings.data', 1)->where('readings.data.0.ph', 5.8));
        $this->get('/sensor-readings?zone_id=2&from=2026-10-11')->assertOk()->assertInertia(fn (Assert $page) => $page->has('readings.data', 0));
        $this->get('/sensor-readings?zone_id=2&from=2026-10-10&to=2026-10-01')->assertSessionHasErrors('to');
        $zoneCsv = $this->get('/zones/2/readings/export')->assertOk()->streamedContent();
        $this->assertStringContainsString('6.5', $zoneCsv);
        $this->assertStringContainsString('Zone A', $zoneCsv);
        $this->assertStringNotContainsString('6.5', $this->get('/zones/1/readings/export')->assertOk()->streamedContent());
        // Moving a device must not move readings already captured in another zone.
        DB::table('sensor_devices')->where('id', 1)->update(['zone_id' => 1]);
        $this->get('/sensor-readings?zone_id=2')->assertOk()->assertInertia(fn (Assert $page) => $page->has('readings.data', 2));
        $this->get('/sensor-readings?zone_id=1')->assertOk()->assertInertia(fn (Assert $page) => $page->has('readings.data', 0));
        $this->get('/live-monitoring?zone_id=2')->assertOk()->assertInertia(fn (Assert $page) => $page->where('monitoredZones.data.0.sensor_devices.0.latest_reading.zone_id', 2));
        $this->get('/live-monitoring?zone_id=1')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->has('monitoredZones.data', 1)->where('monitoredZones.data.0.id', 1));
        $this->get('/live-monitoring?search=Nasugbu')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->has('monitoredZones.data', 2));
    }
}
