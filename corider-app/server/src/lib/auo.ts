/**
 * Adaptive Update Optimization (AUO)
 *
 * Dynamically adjusts GPS broadcast frequency based on:
 * - Current speed (km/h)
 * - Displacement since last update (meters)
 *
 * Tiers:
 * - Stopped (< 3 km/h):    30s interval → save battery
 * - Walking (3-10 km/h):   10s interval
 * - Slow ride (10-30):      5s interval
 * - Normal ride (30-60):    3s interval
 * - Fast ride (60-100):     2s interval
 * - Highway (> 100):        1.5s interval → max precision
 *
 * Displacement override: if rider moved > 20m since last update,
 * force an update regardless of speed-based timer.
 */

const SPEED_TIERS = [
  { maxSpeed: 3, interval: 30000 },   // stopped
  { maxSpeed: 10, interval: 10000 },  // walking
  { maxSpeed: 30, interval: 5000 },   // slow
  { maxSpeed: 60, interval: 3000 },   // normal
  { maxSpeed: 100, interval: 2000 },  // fast
  { maxSpeed: Infinity, interval: 1500 }, // highway
];

const DISPLACEMENT_FORCE_THRESHOLD = 20; // meters

export function computeAUOInterval(
  speedKmh: number,
  displacementMeters: number,
  currentInterval: number
): number {
  // If significant displacement, force shorter interval
  if (displacementMeters > DISPLACEMENT_FORCE_THRESHOLD) {
    return Math.min(currentInterval, 2000);
  }

  // Find the correct tier based on speed
  for (const tier of SPEED_TIERS) {
    if (speedKmh <= tier.maxSpeed) {
      // Smooth transition: blend 70% toward target, 30% current
      return Math.round(tier.interval * 0.7 + currentInterval * 0.3);
    }
  }

  return 3000; // fallback
}

/**
 * Compute convoy spread metric.
 * Returns the max distance (in meters) between any two riders.
 * Used for determining if convoy is too spread out.
 */
export function computeConvoySpread(
  locations: { lat: number; lng: number }[]
): number {
  if (locations.length < 2) return 0;

  let maxDist = 0;
  for (let i = 0; i < locations.length; i++) {
    for (let j = i + 1; j < locations.length; j++) {
      const d = haversineMeters(
        locations[i].lat, locations[i].lng,
        locations[j].lat, locations[j].lng
      );
      if (d > maxDist) maxDist = d;
    }
  }
  return maxDist;
}

function haversineMeters(
  lat1: number, lon1: number,
  lat2: number, lon2: number
): number {
  const R = 6371000;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
