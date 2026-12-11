<?php

namespace App\Http\Controllers;

use App\Models\CropPrediction;
use App\Models\FertilizerPrediction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RecommendationController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $tab = $request->query('tab') === 'fertilizer' ? 'fertilizer' : 'crop';

        return Inertia::render('Recommendations/Index', [
            'tab' => $tab,
            'cropPredictions' => CropPrediction::query()->with(['farm:id,farm_name', 'sensorDevice:id,sensor_code', 'sensorReading:id,sensor_id,recorded_at'])->latest()->paginate(12, ['*'], 'crop_page')->withQueryString(),
            'fertilizerPredictions' => FertilizerPrediction::query()->with(['farm:id,farm_name', 'sensorDevice:id,sensor_code', 'sensorReading:id,sensor_id,recorded_at', 'cropPrediction:id,best_crop'])->latest()->paginate(12, ['*'], 'fertilizer_page')->withQueryString(),
        ]);
    }
}
