<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SensorIngestionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'zone_id' => ['nullable', 'integer', 'exists:zones,id'],
            'soil_moisture' => ['nullable', 'numeric', 'between:0,100', 'required_without_all:soil_temperature,air_temperature,humidity,ph,nitrogen,phosphorus,potassium'],
            'soil_temperature' => ['nullable', 'numeric', 'between:-100,100'],
            'air_temperature' => ['nullable', 'numeric', 'between:-100,100'],
            'humidity' => ['nullable', 'numeric', 'between:0,100'],
            'ph' => ['nullable', 'numeric', 'between:0,14'],
            'nitrogen' => ['nullable', 'integer', 'min:0'],
            'phosphorus' => ['nullable', 'integer', 'min:0'],
            'potassium' => ['nullable', 'integer', 'min:0'],
            'reading_status' => ['nullable', 'string', 'max:20'],
            'recorded_at' => ['nullable', 'date'],
        ];
    }
}
