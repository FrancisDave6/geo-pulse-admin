<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class FarmerProfile extends Model
{
    use HasUuids;

    protected $table = 'farmer_profiles';

    protected $fillable = ['auth_user_id', 'full_name', 'email', 'phone', 'municipality', 'province', 'primary_crop', 'status'];

    protected function casts(): array
    {
        return ['created_at' => 'datetime', 'updated_at' => 'datetime'];
    }

    public function farms(): HasMany
    {
        return $this->hasMany(Farm::class, 'farmer_id');
    }
}
