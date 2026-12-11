<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SensorDeployment extends Model
{
    protected $fillable = [
        'sensor_id', 'farm_id', 'zone_id', 'latitude', 'longitude',
        'location_description', 'assigned_at', 'released_at',
    ];

    protected function casts(): array
    {
        return [
            'latitude' => 'float',
            'longitude' => 'float',
            'assigned_at' => 'datetime',
            'released_at' => 'datetime',
        ];
    }

    public function sensorDevice(): BelongsTo
    {
        return $this->belongsTo(SensorDevice::class, 'sensor_id');
    }

    public function farm(): BelongsTo
    {
        return $this->belongsTo(Farm::class);
    }

    public function zone(): BelongsTo
    {
        return $this->belongsTo(Zone::class);
    }
}
