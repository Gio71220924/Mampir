// A place picked from search. The data is OpenStreetMap's, so all of it may be stored as long
// as the app credits OpenStreetMap. placeId is 'osm:' plus the OSM type and number, like osm:N123.
export type Spot = {
  placeId: string
  name: string
  address: string
  lat: number
  lng: number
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
