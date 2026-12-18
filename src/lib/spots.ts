// A place picked from search. The data is OpenStreetMap's, so all of it may be stored as long
// as the app credits OpenStreetMap. placeId is 'osm:' plus the OSM type and number, like osm:N123.
export type Spot = {
  placeId: string
  name: string
  address: string
  lat: number
  lng: number
  kind?: string // the OSM tag, such as amenity=cafe (see src/lib/kinds.ts)
  area?: string // the district, such as Kebayoran Baru
}

// A spot's own page address, so a spot can be opened again or shared: /spot?id=osm:N123&name=...
export function spotPath(spot: Spot) {
  const params = new URLSearchParams({ id: spot.placeId, name: spot.name, lat: String(spot.lat), lng: String(spot.lng) })
  if (spot.kind) params.set('kind', spot.kind)
  if (spot.area) params.set('area', spot.area)
  if (spot.address) params.set('address', spot.address)
  return `/spot?${params}`
}

export function spotFromParams(params: URLSearchParams): Spot | null {
  const placeId = params.get('id')
  const name = params.get('name')
  const lat = Number(params.get('lat'))
  const lng = Number(params.get('lng'))
  if (!placeId?.startsWith('osm:') || !name || !Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return { placeId, name, lat, lng, address: params.get('address') ?? '', kind: params.get('kind') ?? undefined, area: params.get('area') ?? undefined }
}

// Monas, the middle of the map on first open.
export const JAKARTA_CENTER = { lat: -6.1754, lng: 106.8272 }

// Greater Jakarta (Jabodetabek), roughly. Search only returns places inside this box.
export const JABODETABEK = { west: 106.38, south: -6.75, east: 107.2, north: -5.95 }

// Google Maps URL that opens transit directions to the spot. No API key needed.
// It uses the coordinates: the name alone could lead to another branch of the same cafe.
// https://developers.google.com/maps/documentation/urls/get-started
export function directionsUrl(spot: Spot) {
  const params = new URLSearchParams({
    api: '1',
    destination: `${spot.lat},${spot.lng}`,
    travelmode: 'transit',
  })
  return `https://www.google.com/maps/dir/?${params}`
}

// A guest who taps Save: remember the spot while they sign in, then save it (week 3).
const PENDING_KEY = 'mampir.pendingSave'

export function rememberPendingSave(spot: Spot) {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(spot))
  } catch {
    // Storage blocked: the person just taps Save again after signing in.
  }
}

export function readPendingSave(): Spot | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY)
    return raw ? (JSON.parse(raw) as Spot) : null
  } catch {
    return null
  }
}
