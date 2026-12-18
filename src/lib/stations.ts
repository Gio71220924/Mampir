// The nearest MRT, LRT, KRL station or TransJakarta stop to a spot, worked out on the phone.
// The list comes from OpenStreetMap through scripts/fetch-stations.mjs.
export type Mode = 'MRT' | 'LRT' | 'KRL' | 'TJ'
export type StationRow = [name: string, mode: Mode, lat: number, lng: number]
export type Nearest = { name: string; mode: Mode; meters: number; walkMinutes: number }

// ponytail: straight line times 1.3 for streets, at 80 m a minute, so it reads "about".
// Swap in real walking routes if people say the minutes are off.
const DETOUR = 1.3
const METERS_PER_MINUTE = 80

export function distanceMeters(lat1: number, lng1: number, lat2: number, lng2: number) {
  const rad = Math.PI / 180
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2
  return 2 * 6371000 * Math.asin(Math.sqrt(a))
}

export function nearestStop(rows: StationRow[], lat: number, lng: number): Nearest | null {
  let best: StationRow | null = null
  let bestMeters = Infinity
  for (const row of rows) {
    const m = distanceMeters(lat, lng, row[2], row[3])
    if (m < bestMeters) {
      best = row
      bestMeters = m
    }
  }
  if (!best) return null
  return { name: best[0], mode: best[1], meters: Math.round(bestMeters), walkMinutes: Math.max(1, Math.ceil((bestMeters * DETOUR) / METERS_PER_MINUTE)) }
}

// Loads the list once, as its own download, the first time a spot needs it.
let rowsPromise: Promise<StationRow[]> | null = null
export function loadStations() {
  rowsPromise ??= import('../data/stations.json').then((m) => m.default as StationRow[])
  return rowsPromise
}
