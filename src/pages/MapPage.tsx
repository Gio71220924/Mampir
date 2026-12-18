import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { AttributionControl, Map, Marker, type MapRef } from '@vis.gl/react-maplibre'
import * as maplibre from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { MapPin } from '../components/MapPin'
import { useDark } from '../components/Obj3D'
import { PlaceSearch } from '../components/PlaceSearch'
import { SpotSheet } from '../components/SpotSheet'
import { TabBar } from '../components/TabBar'
import { JAKARTA_CENTER, rememberPendingSave, type Spot } from '../lib/spots'

// MapLibre draws in a worker file it can't find by itself once Vite has bundled the app.
maplibre.setWorkerUrl(workerUrl)

// OpenFreeMap: free OpenStreetMap tiles, no key and no sign-up (https://openfreemap.org).
const STYLE = 'https://tiles.openfreemap.org/styles/liberty'
const STYLE_DARK = 'https://tiles.openfreemap.org/styles/dark'

// Boards v4 #4 (Map) and More #10 (Search), guest version.
export function MapPage() {
  const navigate = useNavigate()
  const dark = useDark()
  const map = useRef<MapRef>(null)
  const [spot, setSpot] = useState<Spot | null>(null)

  function select(picked: Spot) {
    setSpot(picked)
    map.current?.easeTo({ center: [picked.lng, picked.lat], zoom: 16, duration: 300 })
  }

  return (
    <>
      <main className="map-screen">
        <Map
          ref={map}
          mapLib={maplibre}
          initialViewState={{ latitude: JAKARTA_CENTER.lat, longitude: JAKARTA_CENTER.lng, zoom: 11 }}
          mapStyle={dark ? STYLE_DARK : STYLE}
          attributionControl={false}
          style={{ width: '100%', height: '100%' }}
        >
          {/* OpenStreetMap's licence and Geoapify's free plan ask for these credits on the map. Don't remove them. */}
          <AttributionControl compact position="top-right" customAttribution='Powered by <a href="https://www.geoapify.com/" target="_blank">Geoapify</a>' />
          {spot && (
            <Marker latitude={spot.lat} longitude={spot.lng} anchor="bottom">
              <MapPin picked />
            </Marker>
          )}
        </Map>
        <div className="map-search">
          <PlaceSearch onSelect={select} />
        </div>
        {spot && (
          <SpotSheet
            spot={spot}
            onClose={() => setSpot(null)}
            onSave={() => {
              rememberPendingSave(spot)
              navigate('/signin')
            }}
          />
        )}
      </main>
      <TabBar />
    </>
  )
}
