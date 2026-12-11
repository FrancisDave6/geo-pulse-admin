<?php

namespace App\Http\Controllers;

use App\Models\Alert;
use App\Models\HardwareComponentCatalog;
use App\Models\SensorAccuracyVerification;
use App\Models\SensorCalibration;
use App\Models\SensorDevice;
use App\Models\SensorHardwareComponent;
use App\Models\SensorMaintenanceRecord;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class SensorManagementController extends Controller
{
    public function storeComponent(Request $request, SensorDevice $sensor): RedirectResponse
    {
        $data = $request->validate([
            'catalog_id' => ['nullable', 'integer', 'exists:hardware_component_catalog,id'],
            'component_name' => ['nullable', 'string', 'max:180'],
            'manufacturer' => ['nullable', 'string', 'max:200'],
            'model_number' => ['nullable', 'string', 'max:120'],
            'serial_number' => ['nullable', 'string', 'max:150'],
            'country_of_manufacture' => ['nullable', 'string', 'max:100'],
            'purchase_date' => ['nullable', 'date'],
            'installed_at' => ['required', 'date'],
            'estimated_lifespan_years' => ['nullable', 'integer', 'between:1,50'],
            'warranty_expires_at' => ['nullable', 'date'],
            'physical_condition' => ['required', 'in:good,degraded,damaged'],
            'operational_condition' => ['required', 'in:working,intermittent,failed,unknown'],
            'last_inspected_at' => ['nullable', 'date'],
            'notes' => ['nullable', 'string', 'max:5000'],
        ]);

        $catalog = isset($data['catalog_id']) ? HardwareComponentCatalog::query()->find($data['catalog_id']) : null;
        $name = trim((string) ($data['component_name'] ?? $catalog?->name));
        abort_if($name === '', 422, 'Choose a catalog component or enter a component name.');
        $data['component_name'] = $name;
        $data['manufacturer'] = $data['manufacturer'] ?? $catalog?->manufacturer;
        unset($data['catalog_id']);
        $data['expected_replacement_at'] = isset($data['estimated_lifespan_years'])
            ? Carbon::parse($data['installed_at'])->addYears((int) $data['estimated_lifespan_years'])->toDateString()
            : null;

        DB::transaction(function () use ($sensor, $data, $catalog): void {
            $component = $sensor->hardwareComponents()->create([...$data, 'catalog_id' => $catalog?->id]);
            $this->recordComponentCondition($sensor, $component, $data['physical_condition'], $data['operational_condition']);
        });

        return back()->with('success', 'Hardware component added to the sensor inventory.');
    }

    public function replaceComponent(Request $request, SensorDevice $sensor, SensorHardwareComponent $component): RedirectResponse
    {
        abort_unless($component->sensor_id === $sensor->id && $component->replaced_at === null, 404);
        $data = $request->validate([
            'manufacturer' => ['nullable', 'string', 'max:200'],
            'model_number' => ['nullable', 'string', 'max:120'],
            'serial_number' => ['nullable', 'string', 'max:150'],
            'country_of_manufacture' => ['nullable', 'string', 'max:100'],
            'purchase_date' => ['nullable', 'date'],
            'installed_at' => ['required', 'date'],
            'estimated_lifespan_years' => ['nullable', 'integer', 'between:1,50'],
            'warranty_expires_at' => ['nullable', 'date'],
            'notes' => ['nullable', 'string', 'max:5000'],
        ]);
        $data['expected_replacement_at'] = isset($data['estimated_lifespan_years'])
            ? Carbon::parse($data['installed_at'])->addYears((int) $data['estimated_lifespan_years'])->toDateString()
            : null;

        DB::transaction(function () use ($sensor, $component, $data): void {
            $component->forceFill(['physical_condition' => 'replaced', 'replaced_at' => now()])->save();
            $replacement = $sensor->hardwareComponents()->create([
                ...$data,
                'catalog_id' => $component->catalog_id,
                'component_name' => $component->component_name,
                'physical_condition' => 'good',
                'operational_condition' => 'unknown',
            ]);
            $component->forceFill(['replacement_component_id' => $replacement->id])->save();
            $sensor->forceFill(['status' => 'warning'])->save();
            $sensor->statusHistory()->create([
                'from_status' => 'healthy',
                'to_status' => 'warning',
                'reason' => 'A component was replaced; verify calibration and sensor accuracy before relying on readings.',
                'recorded_at' => now(),
            ]);
            Alert::query()->create([
                'farm_id' => $sensor->farm_id,
                'sensor_id' => $sensor->id,
                'alert_type' => 'component_replaced',
                'severity' => 'warning',
                'title' => 'Sensor component replaced',
                'message' => $component->component_name.' was replaced. Verify calibration and accuracy before relying on readings.',
                'parameter_name' => 'component',
                'status' => 'open',
            ]);
        });

        return back()->with('success', 'Component replacement recorded. The previous component remains in history.');
    }

    public function storeCalibration(Request $request, SensorDevice $sensor): RedirectResponse
    {
        $data = $request->validate([
            'parameter' => ['required', 'in:soil_moisture,soil_temperature,ph,nitrogen,phosphorus,potassium,electrical_conductivity'],
            'calibrated_at' => ['required', 'date'],
            'technician' => ['nullable', 'string', 'max:150'],
            'reference_value' => ['required', 'numeric'],
            'original_reading' => ['required', 'numeric'],
            'adjusted_reading' => ['required', 'numeric'],
            'correction_offset' => ['nullable', 'numeric'],
            'method' => ['nullable', 'string', 'max:180'],
            'result' => ['required', 'in:calibrated,failed'],
            'next_calibration_at' => ['nullable', 'date', 'after:calibrated_at'],
            'notes' => ['nullable', 'string', 'max:5000'],
        ]);
        DB::transaction(function () use ($sensor, $data): void {
            $sensor->calibrations()->create($data);
            if ($data['result'] === 'failed') {
                $from = $sensor->status;
                $sensor->forceFill(['status' => 'critical'])->save();
                $sensor->statusHistory()->create([
                    'from_status' => $from,
                    'to_status' => 'critical',
                    'reason' => 'Calibration failed for '.$data['parameter'].'; inspection is required.',
                    'recorded_at' => now(),
                ]);
                Alert::query()->create([
                    'farm_id' => $sensor->farm_id,
                    'sensor_id' => $sensor->id,
                    'alert_type' => 'sensor_calibration',
                    'severity' => 'critical',
                    'title' => 'Sensor calibration failed',
                    'message' => 'Calibration did not pass for '.$data['parameter'].'. Review the calibration record and verify accuracy before relying on readings.',
                    'parameter_name' => $data['parameter'],
                    'parameter_value' => $data['adjusted_reading'],
                    'threshold_value' => $data['reference_value'],
                    'status' => 'open',
                ]);
            }
        });

        return back()->with('success', 'Calibration result saved without replacing earlier records.');
    }

    public function storeVerification(Request $request, SensorDevice $sensor): RedirectResponse
    {
        $data = $request->validate([
            'parameter' => ['required', 'in:soil_moisture,soil_temperature,ph,nitrogen,phosphorus,potassium,electrical_conductivity'],
            'verified_at' => ['required', 'date'],
            'sensor_reading' => ['required', 'numeric'],
            'reference_reading' => ['required', 'numeric'],
            'acceptable_tolerance' => ['required', 'numeric', 'min:0'],
            'evaluator' => ['nullable', 'string', 'max:150'],
            'notes' => ['nullable', 'string', 'max:5000'],
        ]);
        $difference = abs((float) $data['sensor_reading'] - (float) $data['reference_reading']);
        $data['difference'] = $difference;
        $data['percentage_deviation'] = (float) $data['reference_reading'] === 0.0
            ? null
            : round(($difference / abs((float) $data['reference_reading'])) * 100, 4);
        $data['result'] = $difference <= (float) $data['acceptable_tolerance'] ? 'passed' : 'failed';

        DB::transaction(function () use ($sensor, $data): void {
            $sensor->accuracyVerifications()->create($data);
            if ($data['result'] === 'failed') {
                $from = $sensor->status;
                $sensor->forceFill(['status' => 'critical'])->save();
                $sensor->statusHistory()->create([
                    'from_status' => $from,
                    'to_status' => 'critical',
                    'reason' => 'Accuracy verification failed for '.$data['parameter'].'; inspection is required.',
                    'recorded_at' => now(),
                ]);
                Alert::query()->create([
                    'farm_id' => $sensor->farm_id,
                    'sensor_id' => $sensor->id,
                    'alert_type' => 'sensor_accuracy',
                    'severity' => 'critical',
                    'title' => 'Sensor accuracy verification failed',
                    'message' => 'Measured difference '.$data['difference'].' exceeds the recorded tolerance '.$data['acceptable_tolerance'].' for '.$data['parameter'].'.',
                    'parameter_name' => $data['parameter'],
                    'parameter_value' => $data['sensor_reading'],
                    'threshold_value' => $data['acceptable_tolerance'],
                    'status' => 'open',
                ]);
            }
        });

        return back()->with($data['result'] === 'failed' ? 'error' : 'success', $data['result'] === 'failed'
            ? 'Verification failed. The device is flagged critical and an alert was created.'
            : 'Accuracy verification passed and was saved.');
    }

    public function storeMaintenance(Request $request, SensorDevice $sensor): RedirectResponse
    {
        $data = $request->validate([
            'maintenance_date' => ['required', 'date'],
            'maintenance_type' => ['required', 'string', 'max:80'],
            'reported_issue' => ['nullable', 'string', 'max:5000'],
            'inspection_findings' => ['nullable', 'string', 'max:5000'],
            'action_taken' => ['nullable', 'string', 'max:5000'],
            'components_affected' => ['nullable', 'string', 'max:5000'],
            'technician' => ['nullable', 'string', 'max:150'],
            'result' => ['nullable', 'string', 'max:50'],
            'next_scheduled_at' => ['nullable', 'date'],
            'notes' => ['nullable', 'string', 'max:5000'],
        ]);
        $sensor->maintenanceRecords()->create($data);

        return back()->with('success', 'Maintenance record saved.');
    }

    private function recordComponentCondition(SensorDevice $sensor, SensorHardwareComponent $component, string $physical, string $operational): void
    {
        if ($physical === 'damaged' || $operational === 'failed') {
            $from = $sensor->status;
            $sensor->forceFill(['status' => 'critical'])->save();
            $sensor->statusHistory()->create(['from_status' => $from, 'to_status' => 'critical', 'reason' => 'A hardware component is damaged or has failed operationally.', 'recorded_at' => now()]);
            Alert::query()->create(['farm_id' => $sensor->farm_id, 'sensor_id' => $sensor->id, 'alert_type' => 'component_fault', 'severity' => 'critical', 'title' => 'Hardware component needs attention', 'message' => $component->component_name.' is recorded as damaged or failed.', 'parameter_name' => (string) $component->id, 'status' => 'open']);
        } elseif ($physical === 'degraded' || $operational === 'intermittent') {
            $from = $sensor->status;
            $sensor->forceFill(['status' => 'warning'])->save();
            $sensor->statusHistory()->create(['from_status' => $from, 'to_status' => 'warning', 'reason' => 'A hardware component condition needs inspection.', 'recorded_at' => now()]);
            Alert::query()->create(['farm_id' => $sensor->farm_id, 'sensor_id' => $sensor->id, 'alert_type' => 'component_condition', 'severity' => 'warning', 'title' => 'Hardware component needs inspection', 'message' => $component->component_name.' is recorded as degraded or intermittent.', 'parameter_name' => (string) $component->id, 'status' => 'open']);
        }
    }
}
