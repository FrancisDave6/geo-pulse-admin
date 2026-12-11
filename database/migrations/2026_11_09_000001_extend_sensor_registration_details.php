<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sensor_devices', function (Blueprint $table): void {
            $table->string('device_identifier', 100)->nullable()->unique();
            $table->string('manufacturer', 150)->nullable();
            $table->string('hardware_version', 50)->nullable();
            $table->string('power_source', 100)->nullable();
            $table->text('device_description')->nullable();
            $table->string('location_description', 255)->nullable();
            $table->text('installation_notes')->nullable();
            $table->string('installer', 150)->nullable();
            $table->date('purchase_date')->nullable();
            $table->date('warranty_expires_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('sensor_devices', function (Blueprint $table): void {
            $table->dropUnique(['device_identifier']);
            $table->dropColumn([
                'device_identifier',
                'manufacturer',
                'hardware_version',
                'power_source',
                'device_description',
                'location_description',
                'installation_notes',
                'installer',
                'purchase_date',
                'warranty_expires_at',
            ]);
        });
    }
};
