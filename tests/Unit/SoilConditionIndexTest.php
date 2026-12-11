<?php

namespace Tests\Unit;

use App\Models\SensorDevice;
use App\Models\SensorReading;
use App\Models\Zone;
use App\Support\Gis\ZoneMapTransformer;
use App\Support\SoilConditionIndex;
use Illuminate\Database\Eloquent\Collection;
use Tests\TestCase;

class SoilConditionIndexTest extends TestCase
{
    public function test_linear_decay_boundaries_and_invalid_values(): void
    {
        foreach ([[45, 100], [65, 100], [55, 100], [35, 50], [75, 50], [25, 0], [85, 0], [99, 0]] as [$value, $expected]) {
            $this->assertEqualsWithDelta($expected, SoilConditionIndex::factorScore($value, 45, 65, 2, 'soil_moisture'), 0.00001);
        }
        foreach ([null, NAN, INF, -1, 101] as $value) {
            $this->assertNull(SoilConditionIndex::factorScore($value, 45, 65, 2, 'soil_moisture'));
        }
        $this->assertNull(SoilConditionIndex::factorScore(15, 6.6, 7, 2, 'ph'));
        $this->assertNull(SoilConditionIndex::factorScore(50, 45, 65, 0, 'soil_moisture'));
        $this->assertSame('Healthy', SoilConditionIndex::status(80));
        $this->assertSame('Warning', SoilConditionIndex::status(79));
        $this->assertSame('Warning', SoilConditionIndex::status(50));
        $this->assertSame('Critical', SoilConditionIndex::status(49));
        $this->assertSame('Unavailable', SoilConditionIndex::status(null));
    }

    private function sensor(array $values = [], array $attributes = []): SensorDevice
    {
        $sensor = new SensorDevice(array_merge(['installation_status' => 'deployed', 'is_active' => true, 'status' => 'online'], $attributes));
        $sensor->setRelation('latestReading', new SensorReading(array_merge([
            'zone_id' => 1, 'soil_moisture' => 55, 'soil_temperature' => 26,
            'ph' => 6.8, 'nitrogen' => 45, 'phosphorus' => 25, 'potassium' => 100,
            'is_valid' => true, 'recorded_at' => now(),
        ], $values)));
        $sensor->setRelation('unresolvedAlerts', new Collection);

        return $sensor;
    }

    private function transform(array $sensors, ?array $latestZoneReadings = null): array
    {
        $zone = new Zone(['name' => 'Test', 'boundary_geojson' => ['type' => 'Polygon', 'coordinates' => [[[120, 14], [121, 14], [121, 15], [120, 14]]]]]);
        $zone->id = 1;
        $zone->setRelation('farm', null);
        $zone->setRelation('sensorDevices', new Collection($sensors));
        if ($latestZoneReadings !== null) {
            $zone->setRelation('latestSensorReadings', new Collection($latestZoneReadings));
        }

        return ZoneMapTransformer::transform($zone);
    }

    public function test_zone_averages_all_six_scores_across_devices_and_rounds_only_once(): void
    {
        $zone = $this->transform([$this->sensor(), $this->sensor(['soil_moisture' => 35])]);
        $this->assertSame(96, $zone['condition']['index']);
        $this->assertSame(75.0, $zone['condition']['factors']['soil_moisture']['score']);
        $this->assertSame('Healthy', $zone['status']);
        $this->assertSame(2, $zone['onlineSensorCount']);
        $zone = $this->transform([$this->sensor(['soil_moisture' => 0, 'soil_temperature' => 60, 'ph' => 0, 'nitrogen' => 0, 'phosphorus' => 0, 'potassium' => 0])]);
        $this->assertSame('Critical', $zone['status']);
    }

    public function test_incomplete_invalid_or_wrong_zone_readings_do_not_produce_an_index(): void
    {
        foreach ([['ph' => null], ['is_valid' => false], ['zone_id' => 2], ['soil_moisture' => 101]] as $values) {
            $zone = $this->transform([$this->sensor(), $this->sensor($values)]);
            $this->assertNull($zone['condition']['index']);
            $this->assertSame('Unavailable', $zone['status']);
        }
        $sensor = $this->sensor();
        $sensor->setRelation('latestReading', null);
        $this->assertNull($this->transform([$sensor])['condition']['index']);
    }

    public function test_offline_inactive_and_undeployed_devices_are_excluded(): void
    {
        foreach ([['status' => 'offline'], ['is_active' => false], ['installation_status' => 'pending']] as $attributes) {
            $values = ['ph' => null];
            if (($attributes['status'] ?? null) === 'offline') {
                $values['recorded_at'] = now()->subMinutes(6);
            }
            $sensor = $this->sensor($values, $attributes);
            $this->assertSame('Inactive', $this->transform([$sensor])['status']);
            $this->assertSame(100, $this->transform([$this->sensor(), $sensor])['condition']['index']);
        }
        $this->assertSame('Inactive', $this->transform([])['status']);
        $this->assertSame(0, $this->transform([])['onlineSensorCount']);
    }

    public function test_recent_reading_marks_an_otherwise_offline_sensor_as_online_and_calculates_its_index(): void
    {
        $sensor = $this->sensor(['recorded_at' => now()], ['status' => 'offline']);

        $zone = $this->transform([$sensor]);

        $this->assertSame(1, $zone['onlineSensorCount']);
        $this->assertSame('healthy', $zone['sensors'][0]['status']);
        $this->assertSame(100, $zone['condition']['index']);
        $this->assertSame('Healthy', $zone['status']);
    }

    public function test_stale_readings_do_not_keep_a_sensor_or_zone_online(): void
    {
        $sensor = $this->sensor(['recorded_at' => now()->subMinutes(6)], ['status' => 'healthy']);

        $zone = $this->transform([$sensor]);

        $this->assertSame(0, $zone['onlineSensorCount']);
        $this->assertSame('offline', $zone['sensors'][0]['status']);
        $this->assertSame('Inactive', $zone['status']);
    }

    public function test_reassigned_sensor_does_not_keep_its_latest_reading_on_the_previous_zone_map(): void
    {
        $sensor = $this->sensor(['zone_id' => 2], ['status' => 'healthy']);
        $reading = new SensorReading([
            'zone_id' => 1,
            'soil_moisture' => 55,
            'soil_temperature' => 26,
            'ph' => 6.8,
            'nitrogen' => 45,
            'phosphorus' => 25,
            'potassium' => 100,
            'is_valid' => true,
        ]);
        $reading->setRelation('sensorDevice', $sensor);

        $zone = $this->transform([], [$reading]);

        $this->assertSame(0, $zone['sensorCount']);
        $this->assertSame(0, $zone['onlineSensorCount']);
        $this->assertSame('Inactive', $zone['status']);
    }
}
