// Quick check for src/lib/stations.ts: node --experimental-strip-types scripts/check-stations.ts
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { distanceMeters, nearestStop, type StationRow } from '../src/lib/stations.ts'

// Monas to Bundaran HI is about 2.1 km in a straight line.
const d = distanceMeters(-6.1754, 106.8272, -6.1950, 106.8230)
assert.ok(d > 2000 && d < 2300, `Monas to Bundaran HI: ${d}`)

const rows = JSON.parse(readFileSync(new URL('../src/data/stations.json', import.meta.url), 'utf8')) as StationRow[]
// M Bloc Space sits beside MRT Blok M and the TJ Blok M terminal.
const mbloc = nearestStop(rows, -6.2442, 106.7993)
assert.ok(mbloc && mbloc.meters < 500 && mbloc.walkMinutes <= 9, JSON.stringify(mbloc))
// Museum MACAN: a TJ stop on Jalan Panjang should be close.
const macan = nearestStop(rows, -6.1911, 106.7676)
assert.ok(macan && macan.meters < 800, JSON.stringify(macan))
assert.equal(nearestStop([], 0, 0), null)
console.log('ok', mbloc, macan)
