<?php

namespace Tests\Feature;

use App\Http\Middleware\EnsureSchoolAdmin;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class SensorRegistrationTest extends TestCase
{
    public function test_sensor_registration_generates_code_and_starts_offline_until_valid_telemetry(): void
    {
        $this->withoutMiddleware([Authenticate::class, EnsureSchoolAdmin::class]);
        $this->createRegistrationSchema();
        DB::table('farms')->insert(['id' => 1, 'farm_name' => 'Demo Farm']);
        DB::table('zones')->insert(['id' => 1, 'farm_id' => 1, 'name' => 'North Field']);

        $payload = [
            'farm_id' => 1,
            'zone_id' => 1,
            'device_identifier' => 'AA:BB:CC:DD:EE:01',
            'device_name' => 'North field probe',
            'manufacturer' => 'Verified manufacturer',
            'installed_at' => '2026-11-01',
            'latitude' => '14.123456',
            'longitude' => '120.123456',
        ];

        $this->post('/sensors', $payload)->assertRedirect('/sensors')->assertSessionHasNoErrors();
        $this->assertDatabaseHas('sensor_devices', [
            'sensor_code' => 'GP-SNS-0001',
            'device_identifier' => 'AA:BB:CC:DD:EE:01',
            'status' => 'offline',
            'is_active' => true,
        ]);
        $this->assertDatabaseHas('sensor_deployments', ['sensor_id' => 1, 'farm_id' => 1, 'zone_id' => 1, 'released_at' => null]);
        $this->assertDatabaseHas('sensor_status_logs', ['sensor_id' => 1, 'to_status' => 'offline']);

        $this->from('/sensors/create')->post('/sensors', $payload)->assertSessionHasErrors('device_identifier');
        $payload['device_identifier'] = 'AA:BB:CC:DD:EE:02';
        $this->post('/sensors', $payload)->assertRedirect('/sensors')->assertSessionHasNoErrors();
        $this->assertDatabaseHas('sensor_devices', ['sensor_code' => 'GP-SNS-0002', 'device_identifier' => 'AA:BB:CC:DD:EE:02']);
    }

    private function createRegistrationSchema(): void
    {
        Schema::create('farms', function (Blueprint $table): void { $table->id(); $table->string('farm_name'); $table->string('municipality')->nullable(); $table->string('province')->nullable(); });
        Schema::create('zones', function (Blueprint $table): void { $table->id(); $table->integer('farm_id'); $table->string('name'); });
        Schema::create('sensor_devices', function (Blueprint $table): void {
            $table->id(); $table->integer('farm_id'); $table->integer('zone_id')->nullable(); $table->string('sensor_code')->unique(); $table->string('device_identifier')->nullable()->unique();
            $table->string('device_name')->nullable(); $table->string('manufacturer')->nullable(); $table->string('device_model')->nullable(); $table->string('serial_number')->nullable();
            $table->float('latitude')->nullable(); $table->float('longitude')->nullable(); $table->float('battery_level')->nullable(); $table->integer('signal_strength')->nullable();
            $table->string('firmware_version')->nullable(); $table->string('connection_type')->nullable(); $table->string('hardware_version')->nullable(); $table->string('power_source')->nullable();
            $table->text('device_description')->nullable(); $table->string('location_description')->nullable(); $table->text('installation_notes')->nullable(); $table->string('installer')->nullable();
            $table->date('purchase_date')->nullable(); $table->date('warranty_expires_at')->nullable(); $table->string('status')->nullable(); $table->string('installation_status')->nullable();
            $table->boolean('is_active')->default(true); $table->timestamp('installed_at')->nullable(); $table->timestamp('last_seen_at')->nullable(); $table->timestamps();
        });
        Schema::create('sensor_deployments', function (Blueprint $table): void {
            $table->id(); $table->integer('sensor_id'); $table->integer('farm_id'); $table->integer('zone_id')->nullable(); $table->float('latitude')->nullable(); $table->float('longitude')->nullable();
            $table->string('location_description')->nullable(); $table->timestamp('assigned_at'); $table->timestamp('released_at')->nullable(); $table->timestamps();
        });
        Schema::create('sensor_status_logs', function (Blueprint $table): void {
            $table->id(); $table->integer('sensor_id'); $table->string('from_status')->nullable(); $table->string('to_status'); $table->string('reason'); $table->timestamp('recorded_at'); $table->timestamps();
        });
    }
}
