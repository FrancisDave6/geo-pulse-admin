<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('crop_predictions', function (Blueprint $table): void {
            $table->string('crop_status', 20)->default('growing')->index();
        });
    }

    public function down(): void
    {
        Schema::table('crop_predictions', function (Blueprint $table): void {
            $table->dropIndex(['crop_status']);
            $table->dropColumn('crop_status');
        });
    }
};
