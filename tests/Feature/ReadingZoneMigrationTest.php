<?php

namespace Tests\Feature;

use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class ReadingZoneMigrationTest extends TestCase
{
    public function test_migration_backfills_known_zones_and_keeps_unknown_readings(): void
    {
        Schema::create('zones', fn (Blueprint $table) => $table->id());
        Schema::create('sensor_devices', function (Blueprint $table): void {
            $table->id();
            $table->integer('zone_id')->nullable();
        });
        Schema::create('sensor_readings', function (Blueprint $table): void {
            $table->id();
            $table->integer('sensor_id')->nullable();
            $table->timestamp('recorded_at')->nullable();
        });
        DB::table('zones')->insert(['id' => 4]);
        DB::table('sensor_devices')->insert([['id' => 1, 'zone_id' => 4], ['id' => 2, 'zone_id' => null]]);
        DB::table('sensor_readings')->insert([['id' => 1, 'sensor_id' => 1], ['id' => 2, 'sensor_id' => 2], ['id' => 3, 'sensor_id' => null]]);
        $migration = require database_path('migrations/2026_10_10_000000_add_zone_id_to_sensor_readings_table.php');
        $migration->up();
        $this->assertDatabaseHas('sensor_readings', ['id' => 1, 'zone_id' => 4]);
        $this->assertDatabaseHas('sensor_readings', ['id' => 2, 'zone_id' => null]);
        $this->assertDatabaseHas('sensor_readings', ['id' => 3, 'zone_id' => null]);
        $this->assertDatabaseCount('sensor_readings', 3);
        // An existing shared schema and existing ownership must be preserved.
        DB::table('sensor_devices')->where('id', 1)->update(['zone_id' => null]);
        $migration->up();
        $this->assertDatabaseHas('sensor_readings', ['id' => 1, 'zone_id' => 4]);
        $this->assertTrue(Schema::hasIndex('sensor_readings', ['zone_id', 'recorded_at']));
        $migration->down();
        $this->assertDatabaseHas('sensor_readings', ['id' => 1, 'zone_id' => 4]);
    }
}
