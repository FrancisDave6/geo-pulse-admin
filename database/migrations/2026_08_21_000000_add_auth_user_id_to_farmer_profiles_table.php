<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('farmer_profiles', function (Blueprint $table): void {
            $table->uuid('auth_user_id')->nullable()->unique();
            $table->foreign('auth_user_id')
                ->references('id')
                ->on('auth.users')
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('farmer_profiles', function (Blueprint $table): void {
            $table->dropForeign(['auth_user_id']);
            $table->dropUnique(['auth_user_id']);
            $table->dropColumn('auth_user_id');
        });
    }
};
