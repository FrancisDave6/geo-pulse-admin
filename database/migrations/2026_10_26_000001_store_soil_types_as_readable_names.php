<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement('alter table "farms" drop constraint if exists "farms_soil_type_check"');

        foreach (['farms', 'zones'] as $table) {
            DB::statement("update \"{$table}\" set \"soil_type\" = case lower(replace(trim(\"soil_type\"), '_', ' ')) when 'sandy' then 'Sandy' when 'sandy loam' then 'Sandy Loam' when 'loam' then 'Loam' when 'loamy' then 'Loam' when 'clay loam' then 'Clay Loam' when 'clay' then 'Clay' when 'silty loam' then 'Silty Loam' when 'silt' then 'Silt' when 'silty' then 'Silt' when 'peaty' then 'Peaty' when 'unknown' then 'Unknown' else \"soil_type\" end where \"soil_type\" is not null");
        }

        DB::statement("alter table \"farms\" add constraint \"farms_soil_type_check\" check (\"soil_type\" in ('Sandy', 'Sandy Loam', 'Loam', 'Clay Loam', 'Clay', 'Silty Loam', 'Silt', 'Peaty', 'Unknown') or \"soil_type\" is null)");
    }

    public function down(): void
    {
        DB::statement('alter table "farms" drop constraint if exists "farms_soil_type_check"');
        foreach (['farms', 'zones'] as $table) {
            DB::statement("update \"{$table}\" set \"soil_type\" = case \"soil_type\" when 'Sandy' then 'sandy' when 'Sandy Loam' then 'sandy_loam' when 'Loam' then 'loam' when 'Clay Loam' then 'clay_loam' when 'Clay' then 'clay' when 'Silty Loam' then 'silty_loam' when 'Silt' then 'silt' when 'Peaty' then 'peaty' when 'Unknown' then 'unknown' else \"soil_type\" end where \"soil_type\" is not null");
        }
        DB::statement("alter table \"farms\" add constraint \"farms_soil_type_check\" check (\"soil_type\" in ('sandy', 'sandy_loam', 'loam', 'clay_loam', 'clay', 'silty_loam', 'silt', 'peaty', 'unknown') or \"soil_type\" is null)");
    }
};
