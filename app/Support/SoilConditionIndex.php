<?php

namespace App\Support;

use App\Models\SensorReading;

final class SoilConditionIndex
{
    public static function factorScore(mixed $value, float $min, float $max, float $multiplier, string $factor): ?float
    {
        if (! is_numeric($value) || ! is_finite((float) $value)
            || ($factor !== 'soil_temperature' && $value < 0)
            || ($factor === 'ph' && $value > 14)
            || ($factor === 'soil_moisture' && $value > 100)
            || ! is_finite($min) || ! is_finite($max) || ! is_finite($multiplier)
            || $max <= $min || $multiplier <= 0) {
            return null;
        }

        $distance = max($min - $value, $value - $max, 0);
        $tolerance = (($max - $min) / 2) * $multiplier;

        return max(0, min(100, 100 * (1 - $distance / $tolerance)));
    }

    /** Keep full precision until the overall average is rounded. */
    public static function scores(?SensorReading $reading): ?array
    {
        if ($reading === null || ! $reading->is_valid) {
            return null;
        }

        $scores = [];
        foreach (config('soil_condition.factors') as $factor => $band) {
            $score = self::factorScore($reading->{$factor}, $band['min'], $band['max'], $band['multiplier'], $factor);
            if ($score === null) {
                return null;
            }
            $scores[$factor] = $score;
        }

        return count($scores) === 6 ? $scores : null;
    }

    public static function status(?int $index): string
    {
        return $index === null ? 'Unavailable' : ($index >= config('soil_condition.healthy_min')
            ? 'Healthy' : ($index >= config('soil_condition.warning_min') ? 'Warning' : 'Critical'));
    }
}
