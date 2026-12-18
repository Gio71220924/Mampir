import { JABODETABEK, type Spot } from './spots'

// Place search on OpenStreetMap data through Photon (https://photon.komoot.io): free, no key.
// ponytail: shared public server with no uptime promise; host our own Photon if Mampir gets busy.
type Feature = {
  geometry: { coordinates: [number, number] }
  properties: {
    osm_type: string
    osm_id: number
    osm_key?: string
    osm_value?: string
    name?: string
    street?: string
    housenumber?: string
    district?: string
    city?: string
  }
}

export async function searchPlaces(query: string, lang: 'en' | 'id', signal: AbortSignal): Promise<Spot[]> {
  const { west, south, east, north } = JABODETABEK
  const params = new URLSearchParams({
    q: query,
    limit: '5',
    bbox: `${west},${south},${east},${north}`,
    lang: lang === 'en' ? 'en' : 'default', // Photon has no 'id'; default is the local name
    osm_tag: '!highway', // streets and bus stops aren't spots
  })
  const res = await fetch(`https://photon.komoot.io/api/?${params}`, { signal })
  if (!res.ok) throw new Error(`Photon ${res.status}`)
  const { features } = (await res.json()) as { features: Feature[] }
  return features.flatMap(({ geometry, properties: p }) => {
    if (!p.name) return []
    const street = [p.street, p.housenumber].filter(Boolean).join(' ')
    return [{
      placeId: `osm:${p.osm_type}${p.osm_id}`,
      name: p.name,
      address: [street, p.district, p.city].filter(Boolean).join(', '),
      lat: geometry.coordinates[1],
      lng: geometry.coordinates[0],
      kind: p.osm_key && p.osm_value ? `${p.osm_key}=${p.osm_value}` : undefined,
      area: p.district ?? p.city,
    }]
  })
}
