<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use App\Support\Gis\GeoJsonBoundary;
use Illuminate\Validation\Validator;

class FarmRequest extends FormRequest
{
    public function after(): array
    {
        return [function (Validator $validator): void {
            if ($validator->errors()->has('boundary_geojson')) {
                return;
            }

            $geometry = GeoJsonBoundary::normalize($this->input('boundary_geojson'));
            if ($geometry === null) {
                return;
            }

            $polygons = $geometry['type'] === 'Polygon' ? [$geometry['coordinates']] : $geometry['coordinates'];
            foreach ($polygons as $polygon) {
                $ring = $polygon[0] ?? [];
                $uniqueCorners = [];
                foreach (array_slice($ring, 0, -1) as $position) {
                    $uniqueCorners[$position[0].','.$position[1]] = true;
                }

                $origin = $ring[0] ?? null;
                $area = 0.0;
                if ($origin !== null) {
                    for ($index = 0; $index < count($ring) - 1; $index++) {
                        $area += ($ring[$index][0] - $origin[0]) * ($ring[$index + 1][1] - $origin[1])
                            - ($ring[$index + 1][0] - $origin[0]) * ($ring[$index][1] - $origin[1]);
                    }
                }

                if (count($uniqueCorners) < 3 || abs($area) < 1e-14) {
                    $validator->errors()->add('boundary_geojson', 'The farm boundary must enclose an area using at least three distinct corners.');

                    return;
                }
            }
        }];
    }

    /**
     * Determine whether the current user can submit this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'farmer_id' => ['nullable', 'uuid', 'exists:farmer_profiles,id'],
            'farm_name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:5000'],
            'address' => ['nullable', 'string', 'max:255'],
            'barangay' => ['nullable', 'string', 'max:100'],
            'municipality' => ['nullable', 'string', 'max:100'],
            'province' => ['nullable', 'string', 'max:100'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
            'boundary_geojson' => [
                $this->route('farm') ? 'nullable' : 'required',
                function (string $attribute, mixed $value, \Closure $fail): void {
                    if ($value !== null && ! GeoJsonBoundary::isValid($value)) {
                        $fail('Draw a valid farm boundary with at least three distinct corners.');
                    }
                },
            ],
            'farm_size' => ['nullable', 'numeric', 'min:0'],
            'farm_size_unit' => ['nullable', 'in:hectare,square_meter'],
            'soil_type' => ['nullable', 'in:Sandy,Sandy Loam,Loam,Clay Loam,Clay,Silty Loam,Silt,Peaty,Unknown'],
            'current_crop' => ['nullable', 'string', 'max:100'],
            'irrigation_type' => ['nullable', 'string', 'max:50'],
            'status' => ['nullable', 'string', 'max:20'],
        ];
    }

    /**
     * Convert optional blank form controls to null before validation.
     */
    protected function prepareForValidation(): void
    {
        if ($this->filled('soil_type')) {
            $soilType = strtolower(str_replace('_', ' ', trim((string) $this->input('soil_type'))));
            $soilType = match ($soilType) {
                'loamy' => 'Loam',
                'silty' => 'Silt',
                'sandy' => 'Sandy',
                'sandy loam' => 'Sandy Loam',
                'loam' => 'Loam',
                'clay loam' => 'Clay Loam',
                'clay' => 'Clay',
                'silty loam' => 'Silty Loam',
                'silt' => 'Silt',
                'peaty' => 'Peaty',
                'unknown' => 'Unknown',
                default => $this->input('soil_type'),
            };

            $this->merge(['soil_type' => $soilType]);
        }

        $this->merge($this->nullableInputs([
            'farmer_id',
            'description',
            'address',
            'barangay',
            'municipality',
            'province',
            'farm_size',
            'farm_size_unit',
            'soil_type',
            'current_crop',
            'irrigation_type',
            'status',
        ]));
    }

    /**
     * @param  list<string>  $fields
     * @return array<string, null>
     */
    private function nullableInputs(array $fields): array
    {
        $values = [];

        foreach ($fields as $field) {
            if ($this->has($field) && $this->input($field) === '') {
                $values[$field] = null;
            }
        }

        return $values;
    }
}
