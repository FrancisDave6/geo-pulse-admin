<?php

namespace Tests\Unit;

use App\Support\Gis\BoundaryOverlap;
use PHPUnit\Framework\TestCase;

class BoundaryOverlapTest extends TestCase
{
    private function box(float $x, float $y, float $size = 1): array
    {
        return ['type' => 'Polygon', 'coordinates' => [[[$x, $y], [$x + $size, $y], [$x + $size, $y + $size], [$x, $y + $size], [$x, $y]]]];
    }

    public function test_overlap_containment_and_shared_edges(): void
    {
        $a = $this->box(120, 14);
        $this->assertTrue(BoundaryOverlap::overlaps($a, $a));
        $this->assertTrue(BoundaryOverlap::overlaps($a, $this->box(120.5, 14.5)));
        $this->assertTrue(BoundaryOverlap::overlaps($a, $this->box(120.2, 14.2, 0.1)));
        $this->assertTrue(BoundaryOverlap::overlaps($a, $this->box(120.5, 14)));
        $this->assertFalse(BoundaryOverlap::overlaps($a, $this->box(121, 14)));
        $this->assertFalse(BoundaryOverlap::overlaps($a, $this->box(121, 15)));
        $this->assertFalse(BoundaryOverlap::overlaps($a, $this->box(122, 14)));
    }

    public function test_holes_and_multipolygons(): void
    {
        $outer = $this->box(120, 14);
        $outer['coordinates'][] = $this->box(120.2, 14.2, 0.5)['coordinates'][0];
        $this->assertFalse(BoundaryOverlap::overlaps($outer, $this->box(120.3, 14.3, 0.1)));
        $multi = ['type' => 'MultiPolygon', 'coordinates' => [$this->box(122, 14)['coordinates'], $this->box(120, 14)['coordinates']]];
        $this->assertTrue(BoundaryOverlap::overlaps($multi, $this->box(120.1, 14.1, 0.1)));
    }
}
