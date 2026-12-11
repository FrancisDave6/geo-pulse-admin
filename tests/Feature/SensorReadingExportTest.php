<?php

namespace Tests\Feature;

use App\Http\Middleware\EnsureSchoolAdmin;
use Illuminate\Auth\Middleware\Authenticate;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class SensorReadingExportTest extends TestCase
{
    public function test_guests_cannot_export_readings(): void
    {
        $this->get('/sensors/1/readings/export')->assertRedirect('/login');
        $this->get('/sensor-readings/1/export?format=pdf')->assertRedirect('/login');
    }

    public function test_export_contains_only_the_selected_sensors_history(): void
    {
        $this->withoutMiddleware([
            Authenticate::class,
            EnsureSchoolAdmin::class,
        ]);
        foreach (['farms', 'zones'] as $name) {
            Schema::create($name, function (Blueprint $table): void {
                $table->id();
            });
        }
        Schema::create('sensor_devices', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('farm_id')->nullable();
            $table->unsignedBigInteger('zone_id')->nullable();
            $table->string('sensor_code');
        });
        Schema::create('sensor_readings', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('zone_id')->nullable();
            $table->unsignedBigInteger('sensor_id');
            $table->float('ph')->nullable();
            $table->timestamp('recorded_at')->nullable();
        });
        DB::table('sensor_devices')->insert(['id' => 1, 'sensor_code' => '=TEST']);
        DB::table('sensor_readings')->insert([
            ['id' => 1, 'sensor_id' => 1, 'ph' => 6.5, 'recorded_at' => '2026-10-10 01:00:00'],
            ['id' => 2, 'sensor_id' => 2, 'ph' => 9.9, 'recorded_at' => '2026-10-10 02:00:00'],
            ['id' => 3, 'sensor_id' => 1, 'ph' => 7.1, 'recorded_at' => '2026-10-10 03:00:00'],
        ]);

        $response = $this->get('/sensors/1/readings/export')->assertOk()->assertDownload();
        $csv = $response->streamedContent();
        $this->assertStringContainsString("'=TEST", $csv);
        $this->assertStringContainsString('6.5', $csv);
        $this->assertStringContainsString('7.1', $csv);
        $this->assertStringNotContainsString('9.9', $csv);
        $this->assertCount(3, array_filter(explode("\n", trim($csv))));
        $single = $this->get('/sensor-readings/1/export?format=csv')->assertOk()->assertDownload()->streamedContent();
        $this->assertStringContainsString('6.5', $single);
        $this->assertStringNotContainsString('7.1', $single);
        $this->assertStringNotContainsString('9.9', $single);
        $this->assertCount(2, array_filter(explode("\n", trim($single))));
        $pdf = $this->get('/sensor-readings/1/export?format=pdf')->assertOk()->assertHeader('Content-Type', 'application/pdf')->assertDownload()->getContent();
        $this->assertStringStartsWith('%PDF-', $pdf);
        preg_match('/\/MediaBox\s*\[([^\]]+)\]/', $pdf, $pageSize);
        $this->assertSame('0.000 0.000 595.280 841.890', trim($pageSize[1] ?? ''));
        $this->assertSame(1, preg_match_all('/\/Type\s*\/Page\b/', $pdf));
        $this->assertStringContainsString('/Subtype /Image', $pdf);
        $this->get('/sensor-readings/999/export?format=csv')->assertNotFound();
        $this->get('/sensor-readings/1/export?format=xlsx')->assertSessionHasErrors('format');

    }
}
