<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Farms are assigned through Farmer Profiles, whose UUID is selected by
     * the farm form. The legacy constraint incorrectly referenced users.
     */
    public function up(): void
    {
        // This legacy PostgreSQL constraint was created outside Laravel's
        // default naming convention.
        DB::statement('alter table "farms" drop constraint if exists "farms_farmer_id_fkey"');

        Schema::table('farms', function (Blueprint $table): void {
            $table->foreign('farmer_id')
                ->references('id')
                ->on('farmer_profiles')
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('farms', function (Blueprint $table): void {
            $table->dropForeign(['farmer_id']);
            $table->foreign('farmer_id')
                ->references('id')
                ->on('users')
                ->nullOnDelete();
        });
    }
};
