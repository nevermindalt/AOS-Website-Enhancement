/**
 * Shared Africa geometry used by the dot-matrix canvas and the image mosaic.
 * Coordinates are (lon, lat) pairs, simplified from Natural Earth.
 */

export const AFRICA: number[] = [
  -5.9, 35.8, -2.9, 35.3, 0, 35.9, 3, 36.8, 8, 37, 10.2, 37.3, 11, 36.9, 10.3, 34.5,
  11.2, 33.2, 15, 32.3, 19, 30.3, 20, 32, 23, 32.7, 25, 31.7, 29, 30.9, 31.3, 31.5,
  32.3, 31.2, 34.2, 31.3, 34.9, 29.5, 34.3, 27.7, 33.5, 27.3, 34, 26, 35.5, 24,
  36.9, 22, 37.3, 19, 38.5, 18, 39.5, 15.5, 41, 14.5, 42.6, 13, 43.2, 12, 44, 10.5,
  47, 11.2, 51.2, 11.8, 51, 10.4, 50.3, 8, 48.5, 5, 46, 2, 43.5, 0, 41.5, -2,
  40.2, -3, 39.3, -5, 38.8, -7, 39.5, -9, 40.5, -10.5, 40.5, -14.5, 39, -17, 36.5,
  -18.8, 35, -20, 35.5, -23.5, 33, -25.5, 32.8, -26.9, 32.4, -28.5, 31, -30, 30,
  -31.2, 28, -33, 26, -34, 23, -34.1, 20, -34.8, 18.4, -34.2, 18.4, -33.9, 17.8,
  -32, 16.5, -28.6, 15, -26.5, 14.5, -22.5, 13, -20, 11.8, -17.2, 11.8, -15, 13.5,
  -12, 13.2, -9, 12.3, -6, 11.5, -4, 9.3, -0.5, 9.6, 1, 9.5, 3.5, 8.5, 4.5, 6,
  4.3, 4.5, 6.3, 2, 6.3, -2, 4.8, -4.5, 5.2, -7.5, 4.4, -9.5, 5.5, -11.5, 7,
  -13.2, 8.5, -14.5, 10.5, -16.7, 12.5, -17.5, 14.7, -16.5, 16.5, -16.5, 20.5,
  -17, 21, -16, 23.7, -14.5, 26, -13, 27.7, -11, 28.5, -9.8, 30, -9.7, 31.5, -8.5,
  33.3, -6.8, 34.2
];

export const MADAGASCAR: number[] = [
  49.3, -12, 50.5, -15.5, 49.5, -17.5, 47.5, -24.5, 45, -25.5, 43.5, -23, 44.4, -16.5,
  47, -15
];

/** Bounds used to project lon/lat into the map box. */
export const AFRICA_BOUNDS = {
  minLon: -18.2,
  maxLon: 51.5,
  maxLat: 37.5,
  minLat: -35,
  lonSpan: 69.7,
  latSpan: 72.5
} as const;

/** Width / height of the continent silhouette. */
export const AFRICA_ASPECT = AFRICA_BOUNDS.lonSpan / AFRICA_BOUNDS.latSpan;

export function insideAfrica(lon: number, lat: number) {
  return insidePolygon(lon, lat, AFRICA) || insidePolygon(lon, lat, MADAGASCAR);
}

export function insidePolygon(x: number, y: number, polygon: number[]) {
  let isInside = false;
  for (let i = 0, j = polygon.length - 2; i < polygon.length; j = i, i += 2) {
    const xi = polygon[i];
    const yi = polygon[i + 1];
    const xj = polygon[j];
    const yj = polygon[j + 1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      isInside = !isInside;
    }
  }
  return isInside;
}

const toNormalized = (polygon: number[]) => {
  const points: string[] = [];
  for (let i = 0; i < polygon.length; i += 2) {
    const x = (polygon[i] - AFRICA_BOUNDS.minLon) / AFRICA_BOUNDS.lonSpan;
    const y = (AFRICA_BOUNDS.maxLat - polygon[i + 1]) / AFRICA_BOUNDS.latSpan;
    points.push(`${x.toFixed(5)},${y.toFixed(5)}`);
  }
  return `M${points.join('L')}Z`;
};

/**
 * SVG path in objectBoundingBox units (0..1), used to clip the project-image
 * mosaic to the exact same silhouette as the dot map.
 */
export const AFRICA_CLIP_PATH = `${toNormalized(AFRICA)} ${toNormalized(MADAGASCAR)}`;
