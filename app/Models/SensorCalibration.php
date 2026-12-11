<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SensorCalibration extends Model
{
    protected $fillable = ['sensor_id', 'parameter', 'calibrated_at', 'technician', 'reference_value', 'original_reading', 'adjusted_reading', 'correction_offset', 'method', 'result', 'next_calibration_at', 'notes'];

    protected function casts(): array
    {
        return ['calibrated_at' => 'datetime', 'next_calibration_at' => 'datetime', 'reference_value' => 'float', 'original_reading' => 'float', 'adjusted_reading' => 'float', 'correction_offset' => 'float'];
    }

    public function sensorDevice(): BelongsTo { return $this->belongsTo(SensorDevice::class, 'sensor_id'); }
}
