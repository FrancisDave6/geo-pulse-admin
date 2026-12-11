<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SensorHardwareComponent extends Model
{
    protected $fillable = [
        'sensor_id', 'catalog_id', 'replacement_component_id', 'component_name', 'manufacturer',
        'model_number', 'serial_number', 'country_of_manufacture', 'purchase_date', 'installed_at',
        'estimated_lifespan_years', 'expected_replacement_at', 'warranty_expires_at',
        'physical_condition', 'operational_condition', 'last_inspected_at', 'notes', 'replaced_at',
    ];

    protected function casts(): array
    {
        return [
            'purchase_date' => 'date', 'installed_at' => 'date', 'expected_replacement_at' => 'date',
            'warranty_expires_at' => 'date', 'last_inspected_at' => 'date', 'replaced_at' => 'datetime',
            'estimated_lifespan_years' => 'integer',
        ];
    }

    public function catalog(): BelongsTo { return $this->belongsTo(HardwareComponentCatalog::class, 'catalog_id'); }
    public function sensorDevice(): BelongsTo { return $this->belongsTo(SensorDevice::class, 'sensor_id'); }
    public function replacementComponent(): BelongsTo { return $this->belongsTo(self::class, 'replacement_component_id'); }
}
