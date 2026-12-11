<?php

use App\Http\Controllers\Api\FarmerContextController;
use App\Http\Controllers\Api\SensorIngestionController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->middleware('throttle:telemetry')->group(function (): void {
    Route::post('/sensors/{sensorCode}/readings', [SensorIngestionController::class, 'store'])
        ->where('sensorCode', '[A-Za-z0-9_-]+')
        ->name('api.sensors.readings.store');
});

Route::prefix('v1/farmer')->middleware(['throttle:60,1', 'supabase-farmer'])->group(function (): void {
    Route::get('/context', FarmerContextController::class)->name('api.farmer.context');
});
