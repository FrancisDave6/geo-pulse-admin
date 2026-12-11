<?php

namespace Tests\Unit;

use App\Support\SoilParameterRemarks;
use PHPUnit\Framework\TestCase;

class SoilParameterRemarksTest extends TestCase
{
    public function test_reference_boundaries_and_missing_readings(): void
    {
        $cases = [
            ['ph', 6.59, 'Acidic'], ['ph', 6.6, 'Neutral'], ['ph', 7, 'Neutral'], ['ph', 7.01, 'Alkaline'],
            ['nitrogen', 0, 'Low'], ['nitrogen', 30, 'Low'], ['nitrogen', 31, 'Medium'], ['nitrogen', 60, 'Medium'], ['nitrogen', 61, 'High'],
            ['phosphorus', 13, 'Low'], ['phosphorus', 14, 'Medium'], ['phosphorus', 40, 'Medium'], ['phosphorus', 41, 'High'],
            ['potassium', 79, 'Low'], ['potassium', 80, 'Low'], ['potassium', 81, 'Medium'], ['potassium', 120, 'Medium'], ['potassium', 121, 'High'], ['potassium', 160, 'High'], ['potassium', 161, 'Very High'],
            ['ph', null, 'Unavailable'], ['nitrogen', null, 'Unavailable'], ['ph', 15, 'Invalid reading'],
            ['nitrogen', -1, 'Invalid reading'], ['phosphorus', INF, 'Invalid reading'], ['potassium', NAN, 'Invalid reading'],
        ];

        foreach ($cases as [$parameter, $value, $expected]) {
            $this->assertSame($expected, SoilParameterRemarks::classify($parameter, $value), $parameter.' '.var_export($value, true));
        }
    }
}
