<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\FarmerProfile;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FarmerContextController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        /** @var FarmerProfile $farmer */
        $farmer = $request->attributes->get('farmer');

        $farmer->load([
            'farms' => fn ($query) => $query
                ->select(['id', 'farmer_id', 'farm_name', 'municipality', 'province', 'farm_size', 'farm_size_unit', 'current_crop', 'irrigation_type', 'status'])
                ->with([
                    'zones:id,farm_id,name,current_crop,soil_type,area,area_unit',
                    'sensorDevices:id,farm_id,zone_id,sensor_code,device_name,status,is_active,last_seen_at',
                    'sensorDevices.latestReading' => static function ($query): void {
                        $query->select([
                            'sensor_readings.id', 'sensor_readings.sensor_id', 'sensor_readings.zone_id', 'sensor_readings.soil_moisture',
                            'sensor_readings.soil_temperature', 'sensor_readings.air_temperature', 'sensor_readings.humidity',
                            'sensor_readings.ph', 'sensor_readings.nitrogen', 'sensor_readings.phosphorus',
                            'sensor_readings.potassium', 'sensor_readings.recorded_at',
                        ]);
                    },
                ]),
        ]);

        return response()->json([
            'profile' => $farmer,
            'farms' => $farmer->farms,
        ]);
    }
}
