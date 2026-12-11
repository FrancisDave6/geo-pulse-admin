<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sensor_deployments', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('sensor_id')->constrained('sensor_devices')->cascadeOnUpdate()->restrictOnDelete();
            $table->foreignId('farm_id')->constrained('farms')->cascadeOnUpdate()->restrictOnDelete();
            $table->foreignId('zone_id')->nullable()->constrained('zones')->cascadeOnUpdate()->nullOnDelete();
            $table->double('latitude')->nullable();
            $table->double('longitude')->nullable();
            $table->string('location_description', 255)->nullable();
            $table->timestampTz('assigned_at');
            $table->timestampTz('released_at')->nullable();
            $table->timestampsTz();
            $table->index(['sensor_id', 'released_at']);
            $table->index(['farm_id', 'zone_id']);
        });

        Schema::create('sensor_status_logs', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('sensor_id')->constrained('sensor_devices')->cascadeOnUpdate()->restrictOnDelete();
            $table->string('from_status', 30)->nullable();
            $table->string('to_status', 30);
            $table->string('reason', 500);
            $table->timestampTz('recorded_at')->useCurrent();
            $table->timestampsTz();
            $table->index(['sensor_id', 'recorded_at']);
        });

        DB::statement('CREATE UNIQUE INDEX sensor_deployments_one_active_per_sensor ON sensor_deployments (sensor_id) WHERE released_at IS NULL');
    }

    public function down(): void
    {
        Schema::dropIfExists('sensor_status_logs');
        Schema::dropIfExists('sensor_deployments');
    }
};
