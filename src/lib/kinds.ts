import type { Obj3DName } from '../components/Obj3D'
import type { TextKey } from '../i18n'

// What a spot is, from its OpenStreetMap tag: the word shown on the spot and the 3D object that
// stands in when there is no photo (the same objects as the Paspor stickers, design/3d/README.md).
type Kind = { label: TextKey; object: Obj3DName }

const KINDS: Record<string, Kind> = {
  'amenity=cafe': { label: 'kindCoffee', object: 'es-kopi-susu' },
  'amenity=restaurant': { label: 'kindFood', object: 'bakso' },
  'amenity=fast_food': { label: 'kindFood', object: 'bakso' },
  'amenity=food_court': { label: 'kindFood', object: 'gerobak' },
  'amenity=ice_cream': { label: 'kindDrinks', object: 'es-teh-plastik' },
  'amenity=bar': { label: 'kindDrinks', object: 'es-teh-plastik' },
  'amenity=pub': { label: 'kindDrinks', object: 'es-teh-plastik' },
  'shop=bakery': { label: 'kindBakery', object: 'roti-sobek' },
  'shop=pastry': { label: 'kindBakery', object: 'roti-sobek' },
  'leisure=park': { label: 'kindPark', object: 'taman' },
  'leisure=garden': { label: 'kindPark', object: 'taman' },
  'amenity=library': { label: 'kindBooks', object: 'buku' },
  'shop=books': { label: 'kindBooks', object: 'buku' },
  'tourism=museum': { label: 'kindArt', object: 'galeri' },
  'tourism=gallery': { label: 'kindArt', object: 'galeri' },
  'amenity=arts_centre': { label: 'kindArt', object: 'galeri' },
  'amenity=cinema': { label: 'kindCinema', object: 'popcorn' },
}
const LANDMARK: Kind = { label: 'kindLandmark', object: 'monas' }
const PLACE: Kind = { label: 'kindPlace', object: 'pin-peta' }

export function kindOf(tag?: string): Kind {
  if (!tag) return PLACE
  if (KINDS[tag]) return KINDS[tag]
  const key = tag.split('=')[0]
  if (key === 'historic' || tag === 'tourism=attraction' || tag === 'amenity=place_of_worship') return LANDMARK
  return PLACE
}
