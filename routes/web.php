<?php

use App\Http\Controllers\AlertController;
use App\Http\Controllers\AnnouncementController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\CropPredictionController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FarmController;
use App\Http\Controllers\FarmerProfileController;
use App\Http\Controllers\FertilizerPredictionController;
use App\Http\Controllers\GISController;
use App\Http\Controllers\LiveMonitoringController;
use App\Http\Controllers\LocationSearchController;
use App\Http\Controllers\RecommendationController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SensorReadingController;
use App\Http\Controllers\SensorDeviceController;
use App\Http\Controllers\SensorManagementController;
use App\Http\Controllers\ThresholdSettingController;
use App\Http\Controllers\ZoneController;
use App\Http\Controllers\ZoneCropStatusController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware('guest')->group(function (): void {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('login.store');
});

Route::middleware(['auth', 'school-admin'])->group(function (): void {
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::get('/', DashboardController::class)->name('dashboard');

    Route::get('/gis-map-view', GISController::class)->name('gis-map-view');
    Route::get('/locations/search', LocationSearchController::class)->middleware('throttle:60,1')->name('locations.search');
    Route::patch('/zones/{zone}/crop-status', [ZoneCropStatusController::class, 'update'])->name('zones.crop-status.update');
    Route::get('/zones/create', [ZoneController::class, 'create'])->name('zones.create');
    Route::post('/zones', [ZoneController::class, 'store'])->name('zones.store');
    Route::get('/zones/{zone}/edit', [ZoneController::class, 'edit'])->name('zones.edit');
    Route::put('/zones/{zone}', [ZoneController::class, 'update'])->name('zones.update');
    Route::get('/live-monitoring', LiveMonitoringController::class)->name('live-monitoring');
    Route::get('/recommendations', RecommendationController::class)->name('recommendations');

    Route::resource('farmers', FarmerProfileController::class)
        ->only(['index', 'store', 'update', 'destroy']);

    Route::redirect('/farmlands', '/farms');

    Route::resource('farms', FarmController::class);
    Route::patch('/sensors/{sensor}/lifecycle', [SensorDeviceController::class, 'lifecycle'])->name('sensors.lifecycle');
    Route::post('/sensors/{sensor}/components', [SensorManagementController::class, 'storeComponent'])->name('sensors.components.store');
    Route::post('/sensors/{sensor}/components/{component}/replace', [SensorManagementController::class, 'replaceComponent'])->name('sensors.components.replace');
    Route::post('/sensors/{sensor}/calibrations', [SensorManagementController::class, 'storeCalibration'])->name('sensors.calibrations.store');
    Route::post('/sensors/{sensor}/accuracy-verifications', [SensorManagementController::class, 'storeVerification'])->name('sensors.verifications.store');
    Route::post('/sensors/{sensor}/maintenance-records', [SensorManagementController::class, 'storeMaintenance'])->name('sensors.maintenance.store');
    Route::resource('sensors', SensorDeviceController::class);
    Route::get('/zones/{zone}/readings/export', [SensorReadingController::class, 'exportZone'])->name('zones.readings.export');
    Route::get('/sensors/{sensor}/readings/export', [SensorReadingController::class, 'export'])->name('sensors.readings.export');
    Route::get('/sensor-readings/{sensorReading}/export', [SensorReadingController::class, 'exportReading'])->name('sensor-readings.export');
    Route::resource('sensor-readings', SensorReadingController::class)
        ->except(['edit', 'update'])
        ->parameters(['sensor-readings' => 'sensorReading']);
    Route::resource('crop-predictions', CropPredictionController::class)
        ->parameters(['crop-predictions' => 'cropPrediction']);
    Route::resource('fertilizer-predictions', FertilizerPredictionController::class)
        ->only(['index', 'show'])
        ->parameters(['fertilizer-predictions' => 'fertilizerPrediction']);
    Route::resource('alerts', AlertController::class);
    Route::resource('threshold-settings', ThresholdSettingController::class)
        ->parameters(['threshold-settings' => 'thresholdSetting']);
    Route::resource('announcements', AnnouncementController::class);
    Route::resource('reports', ReportController::class);

    Route::redirect('/health-monitor', '/live-monitoring');
    Route::redirect('/historical-data', '/historical-analytics');

    Route::get('/historical-analytics', function () {
        return Inertia::render('HistoricalAnalytics');
    })->name('historical-analytics');

    Route::get('/settings', function () {
        return Inertia::render('Settings');
    })->name('settings');
});
