// Downloads every MRT, LRT and KRL station and TransJakarta stop in Jabodetabek from
// OpenStreetMap (Overpass API) into src/data/stations.json. Run it by hand when stations change:
//   node scripts/fetch-stations.mjs
// Data © OpenStreetMap contributors, ODbL.
import { writeFileSync } from 'node:fs'

const BOX = '-6.75,106.38,-5.95,107.2' // south,west,north,east: JABODETABEK in src/lib/spots.ts
const QUERY = `[out:json][timeout:120];(
  nwr["railway"="station"](${BOX});
  nwr["highway"="bus_stop"]["network"~"TransJakarta",i](${BOX});
  nwr["public_transport"~"platform|station"]["network"~"TransJakarta",i](${BOX});
);out tags center;`
// KAI stations that KRL Commuterline serves; KAI's other stations here are long-distance,
// freight or the Bogor-Sukabumi line.
const KAI_KRL = new Set(['Bekasi', 'Jatinegara', 'Pasar Senen', 'Jakarta Kota', 'Cikarang'])

function modeOf(t) {
  const op = `${t.operator ?? ''} ${t.network ?? ''}`
  if (/transjakarta/i.test(op)) return 'TJ'
  if (t.station === 'subway' && /MRT/i.test(op)) return 'MRT'
  if (t.station === 'light_rail' && /LRT|Kereta Api/i.test(op)) return 'LRT'
  if (/Commuter/i.test(op) || (t.operator === 'KAI' && KAI_KRL.has(t.name))) return 'KRL'
  return null
}

const res = await fetch('https://overpass-api.de/api/interpreter', {
  method: 'POST',
  headers: { 'User-Agent': 'mampir-stations-script' },
  body: new URLSearchParams({ data: QUERY }),
})
if (!res.ok) throw new Error(`Overpass answered ${res.status}; it is often busy, try again in a minute`)
const { elements } = await res.json()

const rows = []
for (const e of elements) {
  const t = e.tags ?? {}
  const mode = modeOf(t)
  const lat = e.lat ?? e.center?.lat
  const lng = e.lon ?? e.center?.lon
  if (!mode || !t.name || lat == null) continue
  // A halte often has a stop per direction with the same name: keep one within 150 m.
  if (rows.some((r) => r[0] === t.name && r[1] === mode && Math.abs(r[2] - lat) < 0.0014 && Math.abs(r[3] - lng) < 0.0014)) continue
  rows.push([t.name, mode, +lat.toFixed(5), +lng.toFixed(5)])
}
rows.sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]))
writeFileSync(new URL('../src/data/stations.json', import.meta.url), JSON.stringify(rows))
const count = (m) => rows.filter((r) => r[1] === m).length
console.log(`${rows.length} stops: MRT ${count('MRT')}, LRT ${count('LRT')}, KRL ${count('KRL')}, TJ ${count('TJ')}`)
