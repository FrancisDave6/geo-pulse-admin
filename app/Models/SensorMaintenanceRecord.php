<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SensorMaintenanceRecord extends Model
{
    protected $fillable = ['sensor_id', 'maintenance_date', 'maintenance_type', 'reported_issue', 'inspection_findings', 'action_taken', 'components_affected', 'technician', 'result', 'next_scheduled_at', 'notes'];

    protected function casts(): array
    {
        return ['maintenance_date' => 'datetime', 'next_scheduled_at' => 'datetime'];
    }

    public function sensorDevice(): BelongsTo { return $this->belongsTo(SensorDevice::class, 'sensor_id'); }
}
