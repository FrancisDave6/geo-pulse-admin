<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('sensor_readings', 'zone_id')) {
            Schema::table('sensor_readings', function (Blueprint $table): void {
                $table->foreignId('zone_id')->nullable()->constrained('zones')->restrictOnDelete();
            });
        }

        if (! Schema::hasIndex('sensor_readings', ['zone_id', 'recorded_at'])) {
            Schema::table('sensor_readings', function (Blueprint $table): void {
                $table->index(['zone_id', 'recorded_at']);
            });
        }

        DB::table('sensor_readings')->whereNull('zone_id')->update([
            'zone_id' => DB::table('sensor_devices')->select('zone_id')
                ->whereColumn('sensor_devices.id', 'sensor_readings.sensor_id')->limit(1),
        ]);
    }

    public function down(): void
    {
        // Zone ownership may predate this migration in the shared database.
        // Retain the column, constraints, index, and ownership data on rollback.
    }
};
