<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class HardwareComponentCatalog extends Model
{
    protected $table = 'hardware_component_catalog';

    protected $fillable = ['name', 'manufacturer', 'lifespan_min_years', 'lifespan_max_years'];

    public function components(): HasMany
    {
        return $this->hasMany(SensorHardwareComponent::class, 'catalog_id');
    }
}
