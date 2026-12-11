<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hardware_component_catalog', function (Blueprint $table): void {
            $table->id();
            $table->string('name', 180)->unique();
            $table->string('manufacturer', 200)->nullable();
            $table->unsignedTinyInteger('lifespan_min_years')->nullable();
            $table->unsignedTinyInteger('lifespan_max_years')->nullable();
            $table->timestampTz('created_at')->nullable();
            $table->timestampTz('updated_at')->nullable();
        });

        DB::table('hardware_component_catalog')->insert([
            ['name' => 'USB 7-in-1 Soil Multi-Parameter Sensor', 'manufacturer' => 'YIERYI / SHEN ZHEN YIERYI Technology Co., Ltd.', 'lifespan_min_years' => 2, 'lifespan_max_years' => 5],
            ['name' => 'ESP32-S3 Development Board', 'manufacturer' => 'Espressif Systems (chip); board maker unspecified', 'lifespan_min_years' => 5, 'lifespan_max_years' => 10],
            ['name' => '18650 Rechargeable Lithium-Ion Battery', 'manufacturer' => 'Unspecified', 'lifespan_min_years' => 2, 'lifespan_max_years' => 5],
            ['name' => 'Mini 2-Pin On/Off Rocker Switch', 'manufacturer' => 'Generic / unspecified', 'lifespan_min_years' => 3, 'lifespan_max_years' => 5],
            ['name' => 'DuPont Jumper Wires', 'manufacturer' => 'Unspecified', 'lifespan_min_years' => 3, 'lifespan_max_years' => 5],
            ['name' => 'USB Type-C Female 2-Pin Socket', 'manufacturer' => 'Unspecified', 'lifespan_min_years' => 3, 'lifespan_max_years' => 5],
            ['name' => 'FARAZ Transparent IP65 Enclosure', 'manufacturer' => 'FARAZ (brand; legal manufacturer unverified)', 'lifespan_min_years' => 5, 'lifespan_max_years' => 10],
        ]);

        Schema::create('sensor_hardware_components', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('sensor_id')->constrained('sensor_devices')->cascadeOnUpdate()->restrictOnDelete();
            $table->foreignId('catalog_id')->nullable()->constrained('hardware_component_catalog')->nullOnDelete();
            $table->foreignId('replacement_component_id')->nullable()->constrained('sensor_hardware_components')->nullOnDelete();
            $table->string('component_name', 180);
            $table->string('manufacturer', 200)->nullable();
            $table->string('model_number', 120)->nullable();
            $table->string('serial_number', 150)->nullable();
            $table->string('country_of_manufacture', 100)->nullable();
            $table->date('purchase_date')->nullable();
            $table->date('installed_at')->nullable();
            $table->unsignedTinyInteger('estimated_lifespan_years')->nullable();
            $table->date('expected_replacement_at')->nullable();
            $table->date('warranty_expires_at')->nullable();
            $table->string('physical_condition', 20)->default('good');
            $table->string('operational_condition', 30)->default('unknown');
            $table->date('last_inspected_at')->nullable();
            $table->text('notes')->nullable();
            $table->timestampTz('replaced_at')->nullable();
            $table->timestampsTz();
            $table->index(['sensor_id', 'replaced_at']);
        });

        Schema::create('sensor_calibrations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('sensor_id')->constrained('sensor_devices')->cascadeOnUpdate()->restrictOnDelete();
            $table->string('parameter', 40);
            $table->timestampTz('calibrated_at');
            $table->string('technician', 150)->nullable();
            $table->double('reference_value');
            $table->double('original_reading');
            $table->double('adjusted_reading');
            $table->double('correction_offset')->nullable();
            $table->string('method', 180)->nullable();
            $table->string('result', 20);
            $table->timestampTz('next_calibration_at')->nullable();
            $table->text('notes')->nullable();
            $table->timestampsTz();
            $table->index(['sensor_id', 'calibrated_at']);
        });

        Schema::create('sensor_accuracy_verifications', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('sensor_id')->constrained('sensor_devices')->cascadeOnUpdate()->restrictOnDelete();
            $table->string('parameter', 40);
            $table->timestampTz('verified_at');
            $table->double('sensor_reading');
            $table->double('reference_reading');
            $table->double('difference');
            $table->double('percentage_deviation')->nullable();
            $table->double('acceptable_tolerance');
            $table->string('result', 20);
            $table->string('evaluator', 150)->nullable();
            $table->text('notes')->nullable();
            $table->timestampsTz();
            $table->index(['sensor_id', 'verified_at']);
        });

        Schema::create('sensor_maintenance_records', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('sensor_id')->constrained('sensor_devices')->cascadeOnUpdate()->restrictOnDelete();
            $table->timestampTz('maintenance_date');
            $table->string('maintenance_type', 80);
            $table->text('reported_issue')->nullable();
            $table->text('inspection_findings')->nullable();
            $table->text('action_taken')->nullable();
            $table->text('components_affected')->nullable();
            $table->string('technician', 150)->nullable();
            $table->string('result', 50)->nullable();
            $table->timestampTz('next_scheduled_at')->nullable();
            $table->text('notes')->nullable();
            $table->timestampsTz();
            $table->index(['sensor_id', 'maintenance_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sensor_maintenance_records');
        Schema::dropIfExists('sensor_accuracy_verifications');
        Schema::dropIfExists('sensor_calibrations');
        Schema::dropIfExists('sensor_hardware_components');
        Schema::dropIfExists('hardware_component_catalog');
    }
};
