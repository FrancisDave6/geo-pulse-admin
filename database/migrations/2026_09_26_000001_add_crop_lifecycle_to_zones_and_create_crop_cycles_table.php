<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('zones', function (Blueprint $table): void {
            $table->string('crop_status', 20)->default('growing')->index();
        });

        Schema::create('crop_cycles', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('zone_id')->constrained()->cascadeOnDelete();
            $table->string('crop_name', 100);
            $table->string('status', 20)->default('growing')->index();
            $table->timestampTz('started_at')->useCurrent();
            $table->timestampTz('completed_at')->nullable();
            $table->timestampsTz();

            $table->index(['zone_id', 'completed_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('crop_cycles');

        Schema::table('zones', function (Blueprint $table): void {
            $table->dropIndex(['crop_status']);
            $table->dropColumn('crop_status');
        });
    }
};
