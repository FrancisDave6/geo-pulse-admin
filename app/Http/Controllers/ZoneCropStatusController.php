<?php

namespace App\Http\Controllers;

use App\Models\CropCycle;
use App\Models\Zone;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class ZoneCropStatusController extends Controller
{
    public function update(Request $request, Zone $zone): RedirectResponse
    {
        $data = $request->validate([
            'crop_status' => ['required', Rule::in(['growing', 'ready_for_harvest', 'harvested', 'failed'])],
        ]);

        if ($zone->current_crop === null || trim($zone->current_crop) === '') {
            return back()->with('error', 'Set a current crop for this zone before updating its crop status.');
        }

        DB::transaction(function () use ($data, $zone): void {
            $status = $data['crop_status'];
            $cycle = CropCycle::query()
                ->where('zone_id', $zone->id)
                ->latest('started_at')
                ->first();

            $isFinalStatus = in_array($status, ['harvested', 'failed'], true);
            $startsNewCycle = $cycle === null || ($cycle->completed_at !== null && ! $isFinalStatus);

            if ($startsNewCycle) {
                $cycle = CropCycle::query()->create([
                    'zone_id' => $zone->id,
                    'crop_name' => $zone->current_crop,
                    'status' => $status,
                ]);
            } else {
                $cycle->update(['status' => $status]);
            }

            if ($isFinalStatus) {
                $cycle->update(['completed_at' => now()]);
            }

            $zone->update(['crop_status' => $status]);
        });

        return back()->with('success', 'Zone crop status updated.');
    }
}
