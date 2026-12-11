<?php

namespace App\Http\Requests;

use App\Models\Zone;
use App\Support\Gis\BoundaryOverlap;
use App\Support\Gis\GeoJsonBoundary;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class ZoneRequest extends FormRequest
{
    public function after(): array
    {
        return [function (Validator $validator): void {
            if ($validator->errors()->isNotEmpty()) {
                return;
            }
            $boundary = GeoJsonBoundary::normalize($this->input('boundary_geojson'));
            $editing = $this->route('zone');
            $zones = Zone::query()
                ->when($editing instanceof Zone, fn ($query) => $query->whereKeyNot($editing->id))
                ->get();
            foreach ($zones as $zone) {
                $existing = GeoJsonBoundary::normalize($zone->boundary_geojson);
                if ($existing !== null && BoundaryOverlap::overlaps($boundary, $existing)) {
                    $validator->errors()->add('boundary_geojson', 'This boundary overlaps existing zone "'.$zone->name.'". Draw outside its orange outline.');
                    break;
                }
            }
        }];
    }

    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        if ($this->filled('name_en')) {
            $this->merge(['name' => trim((string) $this->input('name_en'))]);
        }

        if ($this->filled('soil_type')) {
            $value = strtolower(str_replace('_', ' ', trim((string) $this->input('soil_type'))));
            $labels = [
                'sandy' => 'Sandy', 'sandy loam' => 'Sandy Loam', 'loam' => 'Loam',
                'clay loam' => 'Clay Loam', 'clay' => 'Clay', 'silty loam' => 'Silty Loam',
                'silt' => 'Silt', 'peaty' => 'Peaty', 'unknown' => 'Unknown',
            ];
            $this->merge(['soil_type' => $labels[$value] ?? $this->input('soil_type')]);
        }
    }

    public function rules(): array
    {
        return [
            'boundary_geojson' => ['required', function (string $attribute, mixed $value, \Closure $fail): void {
                $geometry = GeoJsonBoundary::normalize($value);
                if ($geometry === null) {
                    $fail('Draw a valid field boundary with at least three distinct corners.');

                    return;
                }

                $polygons = $geometry['type'] === 'Polygon' ? [$geometry['coordinates']] : $geometry['coordinates'];
                foreach ($polygons as $polygon) {
                    foreach ($polygon as $ring) {
                        $origin = $ring[0];
                        $area = 0;
                        for ($i = 0; $i < count($ring) - 1; $i++) {
                            $area += ($ring[$i][0] - $origin[0]) * ($ring[$i + 1][1] - $origin[1])
                                - ($ring[$i + 1][0] - $origin[0]) * ($ring[$i][1] - $origin[1]);
                        }
                        if (abs($area) < 1e-14) {
                            $fail('The boundary must enclose an area. Choose at least three distinct corners that are not in a straight line.');

                            return;
                        }
                    }
                }
            }],
            'farm_id' => ['required', 'integer', Rule::exists('farms', 'id')],
            'name' => ['required', 'string', 'max:150'],
            'name_en' => ['required', 'string', 'max:150'],
            'name_tl' => ['required', 'string', 'max:150'],
            'current_crop' => ['nullable', 'string', 'max:100'],
            'soil_type' => ['nullable', Rule::in(['Sandy', 'Sandy Loam', 'Loam', 'Clay Loam', 'Clay', 'Silty Loam', 'Silt', 'Peaty', 'Unknown'])],
            'area' => ['nullable', 'numeric', 'min:0'],
            'area_unit' => ['nullable', Rule::in(['hectare', 'square_meter'])],
            'center_latitude' => ['required', 'numeric', 'between:-90,90'],
            'center_longitude' => ['required', 'numeric', 'between:-180,180'],
        ];
    }
}
