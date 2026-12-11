<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CropCycle extends Model
{
    protected $fillable = ['zone_id', 'crop_name', 'status', 'started_at', 'completed_at'];

    protected function casts(): array
    {
        return ['zone_id' => 'integer', 'started_at' => 'datetime', 'completed_at' => 'datetime'];
    }

    /** @return BelongsTo<Zone, $this> */
    public function zone(): BelongsTo
    {
        return $this->belongsTo(Zone::class);
    }
}
