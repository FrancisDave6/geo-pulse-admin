<?php

namespace App\Http\Requests;

use App\Models\SensorDevice;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SensorDeviceRequest extends FormRequest
{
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
        /** @var SensorDevice|string|int|null $sensor */
        $sensor = $this->route('sensor');

        return [
            'farm_id' => ['required', 'integer', Rule::exists('farms', 'id')],
            'zone_id' => ['nullable', 'integer', Rule::exists('zones', 'id')->where('farm_id', $this->input('farm_id'))],
            'device_identifier' => [
                'required', 'string', 'max:100',
                Rule::unique('sensor_devices', 'device_identifier')->ignore(
                    $sensor instanceof SensorDevice ? $sensor->getKey() : $sensor,
                ),
            ],
            'device_name' => ['required', 'string', 'max:150'],
            'manufacturer' => ['nullable', 'string', 'max:150'],
            'device_model' => ['nullable', 'string', 'max:100'],
            'serial_number' => [
                'nullable',
                'string',
                'max:150',
                Rule::unique('sensor_devices', 'serial_number')->ignore(
                    $sensor instanceof SensorDevice ? $sensor->getKey() : $sensor,
                ),
            ],
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
            'battery_level' => ['nullable', 'numeric', 'between:0,100'],
            'signal_strength' => ['nullable', 'integer', 'between:-200,200'],
            'firmware_version' => ['nullable', 'string', 'max:50'],
            'connection_type' => ['nullable', 'string', 'max:30'],
            'hardware_version' => ['nullable', 'string', 'max:50'],
            'power_source' => ['nullable', 'string', 'max:100'],
            'device_description' => ['nullable', 'string', 'max:5000'],
            'location_description' => ['nullable', 'string', 'max:255'],
            'installation_notes' => ['nullable', 'string', 'max:5000'],
            'installer' => ['nullable', 'string', 'max:150'],
            'purchase_date' => ['nullable', 'date'],
            'warranty_expires_at' => ['nullable', 'date', 'after_or_equal:purchase_date'],
            'installed_at' => ['nullable', 'date'],
        ];
    }

    /**
     * Convert optional blank form controls to null before validation.
     */
    protected function prepareForValidation(): void
    {
        $this->merge($this->nullableInputs([
            'zone_id',
            'manufacturer',
            'device_model',
            'serial_number',
            'latitude',
            'longitude',
            'battery_level',
            'signal_strength',
            'firmware_version',
            'connection_type',
            'hardware_version',
            'power_source',
            'device_description',
            'location_description',
            'installation_notes',
            'installer',
            'purchase_date',
            'warranty_expires_at',
            'installed_at',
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
