<?php

return [
    // Provisional reference bands and tolerance multipliers; confirm for local crops/soil.
    'factors' => [
        'soil_moisture' => ['label' => 'Soil moisture', 'unit' => '%', 'min' => 45, 'max' => 65, 'multiplier' => 2],
        'soil_temperature' => ['label' => 'Soil temperature', 'unit' => '°C', 'min' => 20, 'max' => 32, 'multiplier' => 2],
        'ph' => ['label' => 'Soil pH', 'unit' => '', 'min' => 6.6, 'max' => 7, 'multiplier' => 2],
        'nitrogen' => ['label' => 'Nitrogen', 'unit' => 'mg/kg', 'min' => 30, 'max' => 60, 'multiplier' => 2],
        'phosphorus' => ['label' => 'Phosphorus', 'unit' => 'mg/kg', 'min' => 13, 'max' => 40, 'multiplier' => 2],
        'potassium' => ['label' => 'Potassium', 'unit' => 'mg/kg', 'min' => 80, 'max' => 120, 'multiplier' => 2],
    ],
    'healthy_min' => 80,
    'warning_min' => 50,
];
