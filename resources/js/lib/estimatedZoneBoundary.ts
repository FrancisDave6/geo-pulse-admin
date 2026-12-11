type Point = { latitude: number; longitude: number };

/** A roughly square boundary centered on the GPS fix, with the requested spherical area. */
export function estimatedZoneBoundary(center: Point, areaSquareMeters: number): Point[] {
    if (!Number.isFinite(areaSquareMeters) || areaSquareMeters <= 0) {
return [];
}

    const radius = 6371008.8;
    const radians = Math.PI / 180;
    const latitude = center.latitude * radians;
    const halfHeight = Math.sqrt(areaSquareMeters) / (2 * radius);
    const south = latitude - halfHeight;
    const north = latitude + halfHeight;

    if (south <= -Math.PI / 2 || north >= Math.PI / 2) {
return [];
}

    const halfWidth = areaSquareMeters / (2 * radius ** 2 * (Math.sin(north) - Math.sin(south)));

    if (!Number.isFinite(halfWidth) || halfWidth >= Math.PI) {
return [];
}

    const west = center.longitude - halfWidth / radians;
    const east = center.longitude + halfWidth / radians;

    if (west < -180 || east > 180) {
return [];
}

    return [
        { latitude: south / radians, longitude: west },
        { latitude: south / radians, longitude: east },
        { latitude: north / radians, longitude: east },
        { latitude: north / radians, longitude: west },
    ];
}
