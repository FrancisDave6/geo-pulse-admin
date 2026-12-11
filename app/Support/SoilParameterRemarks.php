<?php

namespace App\Support;

final class SoilParameterRemarks
{
    /** Classify using the project's supplied reference ranges, before display rounding. */
    public static function classify(string $parameter, ?float $value): string
    {
        if ($value === null) {
            return 'Unavailable';
        }

        if (! is_finite($value) || $value < 0 || ($parameter === 'ph' && $value > 14)) {
            return 'Invalid reading';
        }

        return match ($parameter) {
            'ph' => $value < 6.6 ? 'Acidic' : ($value <= 7 ? 'Neutral' : 'Alkaline'),
            'nitrogen' => $value <= 30 ? 'Low' : ($value <= 60 ? 'Medium' : 'High'),
            'phosphorus' => $value <= 13 ? 'Low' : ($value <= 40 ? 'Medium' : 'High'),
            'potassium' => $value <= 80 ? 'Low' : ($value <= 120 ? 'Medium' : ($value <= 160 ? 'High' : 'Very High')),
            default => 'Unavailable',
        };
    }
}
