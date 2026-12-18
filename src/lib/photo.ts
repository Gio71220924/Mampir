// A free photo for a spot, when OpenStreetMap links it to Wikimedia Commons. Most landmarks have
// one; most cafes don't, and the spot shows its 3D object instead. Every photo carries its credit.
export type Photo = { src: string; page: string; artist: string; license: string }

const COMMONS = 'https://commons.wikimedia.org/w/api.php?format=json&origin=*&'
const cache = new Map<string, Promise<Photo | null>>()

async function json(url: string) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.json()
}

// placeId is osm: plus the type letter and number, such as osm:W510896714.
async function lookup(placeId: string): Promise<Photo | null> {
  // Nominatim (OpenStreetMap's own search) gives the place's tags, with its Wikidata and Commons links.
  const [hit] = await json(`https://nominatim.openstreetmap.org/lookup?osm_ids=${placeId.slice(4)}&extratags=1&format=json`)
  const tags: Record<string, string> = hit?.extratags ?? {}
  const commons = tags.wikimedia_commons ?? ''
  let file = commons.startsWith('File:') ? commons : null
  if (!file && tags.wikidata) {
    const w = await json(`https://www.wikidata.org/w/api.php?action=wbgetclaims&entity=${tags.wikidata}&property=P18&format=json&origin=*`)
    const name = w.claims?.P18?.[0]?.mainsnak?.datavalue?.value
    if (name) file = `File:${name}`
  }
  if (!file && commons.startsWith('Category:')) {
    const c = await json(`${COMMONS}action=query&list=categorymembers&cmtype=file&cmlimit=1&cmtitle=${encodeURIComponent(commons)}`)
    file = c.query?.categorymembers?.[0]?.title ?? null
  }
  if (!file) return null
  const q = await json(`${COMMONS}action=query&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=800&titles=${encodeURIComponent(file)}`)
  const info = (Object.values(q.query?.pages ?? {})[0] as { imageinfo?: { thumburl?: string; descriptionurl: string; extmetadata?: Record<string, { value: string }> }[] })?.imageinfo?.[0]
  if (!info?.thumburl) return null
  const meta = info.extmetadata ?? {}
  // The artist comes as HTML (often a link to their user page); keep the words only.
  const artist = new DOMParser().parseFromString(meta.Artist?.value ?? '', 'text/html').body.textContent?.trim() || 'Wikimedia Commons'
  return { src: info.thumburl, page: info.descriptionurl, artist, license: meta.LicenseShortName?.value ?? '' }
}

export function findPhoto(placeId: string) {
  let p = cache.get(placeId)
  if (!p) {
    p = lookup(placeId).catch(() => null) // no signal or a busy server: the 3D object stands in
    cache.set(placeId, p)
  }
  return p
}
