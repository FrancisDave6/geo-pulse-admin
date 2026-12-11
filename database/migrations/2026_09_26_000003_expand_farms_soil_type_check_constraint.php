<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::statement('alter table "farms" drop constraint if exists "farms_soil_type_check"');
        DB::statement("update \"farms\" set \"soil_type\" = case lower(trim(\"soil_type\")) when 'loamy' then 'loam' when 'silty' then 'silt' when 'sandy' then 'sandy' when 'clay' then 'clay' when 'unknown' then 'unknown' else 'unknown' end where \"soil_type\" is not null");
        DB::statement("alter table \"farms\" add constraint \"farms_soil_type_check\" check (\"soil_type\" in ('sandy', 'sandy_loam', 'loam', 'clay_loam', 'clay', 'silty_loam', 'silt', 'peaty', 'unknown') or \"soil_type\" is null)");
    }

    public function down(): void
    {
        DB::statement('alter table "farms" drop constraint if exists "farms_soil_type_check"');
        DB::statement("alter table \"farms\" add constraint \"farms_soil_type_check\" check (\"soil_type\" in ('sandy', 'clay', 'loamy', 'silty', 'unknown') or \"soil_type\" is null)");
    }
};
