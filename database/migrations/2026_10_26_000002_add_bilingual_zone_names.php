<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('zones', function (Blueprint $table): void {
            if (! Schema::hasColumn('zones', 'name_en')) {
                $table->string('name_en', 150)->nullable();
            }
            if (! Schema::hasColumn('zones', 'name_tl')) {
                $table->string('name_tl', 150)->nullable();
            }
        });

        DB::table('zones')->whereNull('name_en')->update([
            'name_en' => DB::raw('name'),
        ]);
        DB::table('zones')->whereNull('name_tl')->update([
            'name_tl' => DB::raw('name'),
        ]);
    }

    public function down(): void
    {
        Schema::table('zones', function (Blueprint $table): void {
            $columns = [];
            if (Schema::hasColumn('zones', 'name_en')) $columns[] = 'name_en';
            if (Schema::hasColumn('zones', 'name_tl')) $columns[] = 'name_tl';
            if ($columns !== []) $table->dropColumn($columns);
        });
    }
};
