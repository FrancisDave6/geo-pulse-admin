<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SensorAccuracyVerification extends Model
{
    protected $fillable = ['sensor_id', 'parameter', 'verified_at', 'sensor_reading', 'reference_reading', 'difference', 'percentage_deviation', 'acceptable_tolerance', 'result', 'evaluator', 'notes'];

    protected function casts(): array
    {
        return ['verified_at' => 'datetime', 'sensor_reading' => 'float', 'reference_reading' => 'float', 'difference' => 'float', 'percentage_deviation' => 'float', 'acceptable_tolerance' => 'float'];
    }

    public function sensorDevice(): BelongsTo { return $this->belongsTo(SensorDevice::class, 'sensor_id'); }
}
