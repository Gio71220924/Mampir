import { JABODETABEK, type Spot } from './spots'
import { distanceMeters, loadStations } from './stations'

// Place search on OpenStreetMap data through Geoapify (https://www.geoapify.com). The free plan
// needs no card; its key is public by design, locked to Mampir's domains in the Geoapify
// dashboard, and the plan asks for "Powered by Geoapify" beside the results.
const KEY = import.meta.env.VITE_GEOAPIFY_KEY
const API = 'https://api.geoapify.com'

// One line in the suggestions. Autocomplete doesn't carry the OSM id, so it's fetched on pick.
export type Suggestion = { id: string; name: string; address: string; lat: number; lng: number; area?: string }

type AutocompleteResult = {
  place_id: string
  name?: string
  address_line2?: string
  lat: number
  lon: number
  result_type?: string
  district?: string
  suburb?: string
  city?: string
}
// Results that are areas or roads, not a place to go.
const NOT_SPOTS = new Set(['street', 'suburb', 'district', 'city', 'county', 'state', 'country', 'postcode'])
// OSM keys that say what a place is, most telling first.
const KIND_KEYS = ['amenity', 'shop', 'tourism', 'leisure', 'historic', 'railway']

async function get(path: string, params: Record<string, string>, signal?: AbortSignal) {
  if (!KEY) throw new Error('VITE_GEOAPIFY_KEY is missing from .env.local')
  const res = await fetch(`${API}${path}?${new URLSearchParams({ ...params, apiKey: KEY })}`, { signal })
  if (!res.ok) throw new Error(`Geoapify ${res.status}`)
  return res.json()
}

// Every call counts against the free daily allowance, so PlaceSearch waits for a pause in typing.
export async function searchPlaces(query: string, lang: 'en' | 'id', signal: AbortSignal): Promise<Suggestion[]> {
  const { west, south, east, north } = JABODETABEK
  const { results } = (await get('/v1/geocode/autocomplete', {
    text: query,
    filter: `rect:${west},${south},${east},${north}`,
    bias: 'proximity:106.8272,-6.1754', // Monas
    lang,
    limit: '5',
    format: 'json',
  }, signal)) as { results: AutocompleteResult[] }
  return results.flatMap((r) =>
    r.name && !NOT_SPOTS.has(r.result_type ?? '')
      ? [{ id: r.place_id, name: r.name, address: shortAddress(r.address_line2), lat: r.lat, lng: r.lon, area: r.district ?? r.suburb ?? r.city }]
      : [],
  )
}

// "Jalan Kendal, Tanah Abang, Central Jakarta 10230, Indonesia" -> "Jalan Kendal, Tanah Abang, Central Jakarta"
function shortAddress(line = '') {
  return line.replace(/,?\s*(DKI Jakarta|Indonesia)\b/g, '').replace(/\s+\d{5}\b/, '').trim()
}

// The picked suggestion as a spot: its OSM id (kept for good) and what kind of place it is.
export async function spotFromSuggestion(s: Suggestion): Promise<Spot> {
  const { features } = await get('/v2/place-details', { id: s.id, features: 'details' })
  const raw: Record<string, string | number> = features?.[0]?.properties?.datasource?.raw ?? {}
  const type = String(raw.osm_type ?? '').charAt(0).toUpperCase()
  if (!raw.osm_id || !type || !'NWR'.includes(type)) throw new Error('No OpenStreetMap id for this place')
  const key = KIND_KEYS.find((k) => raw[k])
  return {
    placeId: `osm:${type}${raw.osm_id}`,
    name: s.name,
    address: s.address,
    lat: s.lat,
    lng: s.lng,
    kind: key ? `${key}=${raw[key]}` : undefined,
    area: s.area,
  }
}

type PlaceFeature = { properties: AutocompleteResult & { categories?: string[] } }

// Places of one Geoapify category around an area, such as cafes near Blok M (Search with AI).
export async function placesNear(category: string, area: string | null, lang: 'en' | 'id'): Promise<Suggestion[]> {
  const point = area ? await areaCenter(area) : null
  const center = point ? `${point.lng},${point.lat}` : '106.8272,-6.1754' // Monas, when no area was named
  const { features } = (await get('/v2/places', { categories: category, filter: `circle:${center},1500`, bias: `proximity:${center}`, lang, limit: '5' })) as { features: PlaceFeature[] }
  return features.flatMap(({ properties: r }) =>
    r.name ? [{ id: r.place_id, name: r.name, address: shortAddress(r.address_line2), lat: r.lat, lng: r.lon, area: r.district ?? r.suburb ?? r.city }] : [],
  )
}

// Where an area named in a search is, such as "Blok M". Jakarta's areas are often named after their
// station, and Geoapify places some of them in the wrong part of town, so Mampir's own station list
// is asked first (trains before TJ stops); Geoapify only when no station has the name.
export async function areaCenter(area: string): Promise<{ lat: number; lng: number; name: string } | null> {
  const want = area.toLowerCase().trim()
  const rows = await loadStations()
  const rank = (mode: string) => (mode === 'TJ' ? 1 : 0)
  const hit = rows
    .filter(([name]) => name.toLowerCase().startsWith(want))
    .sort((a, b) => rank(a[1]) - rank(b[1]) || a[0].length - b[0].length)[0]
  if (hit) return { name: hit[0], lat: hit[2], lng: hit[3] }

  const { west, south, east, north } = JABODETABEK
  const { results } = await get('/v1/geocode/search', { text: `${area}, Jakarta`, filter: `rect:${west},${south},${east},${north}`, bias: 'proximity:106.8272,-6.1754', limit: '1', format: 'json' })
  const r = results?.[0]
  return r ? { lat: r.lat, lng: r.lon, name: r.formatted } : null
}

// A place outside Jabodetabek: shown greyed with its distance and a Google Maps link, never saved.
export type FarPlace = { name: string; where: string; km: number; mapsUrl: string }

// Asked only when the search inside Jabodetabek found nothing (v4-SearchOutside).
export async function searchOutside(query: string, lang: 'en' | 'id', signal: AbortSignal): Promise<FarPlace[]> {
  // Anywhere in Indonesia, with no pull toward Jakarta: Jakarta's own matches were already tried.
  const { results } = (await get('/v1/geocode/autocomplete', { text: query, filter: 'countrycode:id', lang, limit: '5', format: 'json' }, signal)) as {
    results: (AutocompleteResult & { state?: string; county?: string; country?: string })[]
  }
  const { west, south, east, north } = JABODETABEK
  return results.flatMap((r) => {
    const inside = r.lon >= west && r.lon <= east && r.lat >= south && r.lat <= north
    if (!r.name || inside || NOT_SPOTS.has(r.result_type ?? '')) return []
    const where = [r.county ?? r.city, r.state ?? r.country].filter(Boolean).join(', ')
    const km = Math.round(distanceMeters(-6.1754, 106.8272, r.lat, r.lon) / 1000) // from Monas
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${r.lat},${r.lon}`
    return [{ name: r.name, where, km, mapsUrl }]
  }).slice(0, 3)
}
