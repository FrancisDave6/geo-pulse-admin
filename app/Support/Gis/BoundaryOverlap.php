<?php

namespace App\Support\Gis;

final class BoundaryOverlap
{
    public static function overlaps(array $left, array $right): bool
    {
        $leftPolygons = $left['type'] === 'Polygon' ? [$left['coordinates']] : $left['coordinates'];
        $rightPolygons = $right['type'] === 'Polygon' ? [$right['coordinates']] : $right['coordinates'];
        foreach ($leftPolygons as $a) {
            foreach ($rightPolygons as $b) {
                foreach ($a as $ringA) {
                    foreach ($b as $ringB) {
                        for ($i = 0; $i < count($ringA) - 1; $i++) {
                            for ($j = 0; $j < count($ringB) - 1; $j++) {
                                if (self::cross($ringA[$i], $ringA[$i + 1], $ringB[$j]) * self::cross($ringA[$i], $ringA[$i + 1], $ringB[$j + 1]) < 0
                                    && self::cross($ringB[$j], $ringB[$j + 1], $ringA[$i]) * self::cross($ringB[$j], $ringB[$j + 1], $ringA[$i + 1]) < 0) {
                                    return true;
                                }
                            }
                        }
                    }
                }
                // Probe both sides of edges to detect containment and identical outlines.
                foreach ([$a, $b] as $polygon) {
                    $ring = $polygon[0];
                    for ($i = 0; $i < count($ring) - 1; $i++) {
                        $p = $ring[$i];
                        $q = $ring[$i + 1];
                        $dx = $q[0] - $p[0];
                        $dy = $q[1] - $p[1];
                        foreach ([-1, 0, 1] as $side) {
                            $sample = [($p[0] + $q[0]) / 2 - $side * $dy * 1e-6, ($p[1] + $q[1]) / 2 + $side * $dx * 1e-6];
                            if (self::inside($sample, $a) && self::inside($sample, $b)) {
                                return true;
                            }
                        }
                    }
                }
            }
        }

        return false;
    }

    private static function cross(array $a, array $b, array $p): float
    {
        return ($b[0] - $a[0]) * ($p[1] - $a[1]) - ($b[1] - $a[1]) * ($p[0] - $a[0]);
    }

    private static function inside(array $point, array $polygon): bool
    {
        foreach ($polygon as $index => $ring) {
            $inside = false;
            for ($i = 0; $i < count($ring) - 1; $i++) {
                $a = $ring[$i];
                $b = $ring[$i + 1];
                $length = hypot($b[0] - $a[0], $b[1] - $a[1]);
                if ($length > 0 && abs(self::cross($a, $b, $point)) / $length < 1e-12
                    && $point[0] >= min($a[0], $b[0]) && $point[0] <= max($a[0], $b[0])
                    && $point[1] >= min($a[1], $b[1]) && $point[1] <= max($a[1], $b[1])) {
                    return false;
                }
                if (($a[1] > $point[1]) !== ($b[1] > $point[1])
                    && $point[0] < ($b[0] - $a[0]) * ($point[1] - $a[1]) / ($b[1] - $a[1]) + $a[0]) {
                    $inside = ! $inside;
                }
            }
            if (($index === 0 && ! $inside) || ($index > 0 && $inside)) {
                return false;
            }
        }

        return true;
    }
}
