import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { AttributionControl, Map, Marker, type MapRef } from '@vis.gl/react-maplibre'
import * as maplibre from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { Icon } from '../components/Icon'
import { MapPin } from '../components/MapPin'
import { NearYou } from '../components/NearYou'
import { OfflineScreen } from '../components/OfflineScreen'
import { useDark } from '../components/Obj3D'
import { PlaceSearch } from '../components/PlaceSearch'
import { SpotSheet } from '../components/SpotSheet'
import { StopMarker } from '../components/StopMarker'
import { TabBar } from '../components/TabBar'
import { useT } from '../i18n'
import { useOnline } from '../lib/online'
import { useNearestStop, WALKABLE_MINUTES } from '../lib/stations'
import { locate, needsAskSheet, ROUGH_METERS, type Here, type LocateFailure } from '../lib/location'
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
  const { t } = useT()
  const online = useOnline()
  const routeState = useLocation().state as { locate?: boolean } | null
  const [spot, setSpot] = useState<Spot | null>(null)
  // Show where I am: Mampir's sheet first, then the browser's box (CLAUDE.md, Location).
  const [asking, setAsking] = useState(false)
  const [finding, setFinding] = useState(false)
  const [here, setHere] = useState<Here | null>(null)
  const [failed, setFailed] = useState<LocateFailure | null>(null)
  // The nearest stop to the picked spot, or to you when no spot is picked, drawn on the map too.
  const focus = spot ?? here
  const found = useNearestStop(focus?.lat, focus?.lng)
  const stop = found && found.walkMinutes <= WALKABLE_MINUTES ? found : null

  // Show the spot (or you) and its stop together, clear of the search box and the card below.
  useEffect(() => {
    if (!focus || !stop) return
    map.current?.fitBounds(
      [[Math.min(focus.lng, stop.lng), Math.min(focus.lat, stop.lat)], [Math.max(focus.lng, stop.lng), Math.max(focus.lat, stop.lat)]],
      { padding: { top: 150, bottom: 330, left: 60, right: 60 }, maxZoom: 17, duration: 300 },
    )
  }, [focus?.lat, focus?.lng, stop?.lat, stop?.lng]) // eslint-disable-line react-hooks/exhaustive-deps -- refit only when a point moves

  function select(picked: Spot) {
    setSpot(picked)
    map.current?.easeTo({ center: [picked.lng, picked.lat], zoom: 16, duration: 300 })
  }

  async function findMe() {
    setAsking(false)
    setFinding(true)
    setFailed(null)
    try {
      const pos = await locate()
      setHere(pos)
      setSpot(null)
      map.current?.easeTo({ center: [pos.lng, pos.lat], zoom: 15, duration: 300 })
    } catch (e) {
      setHere(null) // an old position would claim you're still there
      setFailed(e as LocateFailure)
    } finally {
      setFinding(false)
    }
  }

  async function showWhereIAm() {
    if (await needsAskSheet()) setAsking(true)
    else findMe()
  }

  // Try again on Location off brings the person back here to ask once more.
  useEffect(() => {
    if (!routeState?.locate) return
    history.replaceState(null, '')
    const id = window.setTimeout(findMe) // after this render, not inside it
    return () => window.clearTimeout(id)
  }, [routeState]) // eslint-disable-line react-hooks/exhaustive-deps -- findMe only reads setters and the map

  // The map and search both need signal (board More #16).
  if (!online) {
    return (
      <>
        <OfflineScreen />
        <TabBar />
      </>
    )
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
          {stop && (
            <Marker latitude={stop.lat} longitude={stop.lng} anchor="left" offset={[-7, 0]}>
              <StopMarker stop={stop} />
            </Marker>
          )}
          {here && (
            <Marker latitude={here.lat} longitude={here.lng} anchor="center">
              <span className="you-dot" role="img" aria-label={t('you')} />
            </Marker>
          )}
          {spot && (
            <Marker latitude={spot.lat} longitude={spot.lng} anchor="bottom">
              <MapPin picked />
            </Marker>
          )}
        </Map>
        <div className="map-search">
          <PlaceSearch onSelect={select} />
        </div>
        {!spot && (
          <div className="map-bottom">
            <button type="button" className="locate-button label" onClick={showWhereIAm} disabled={finding}>
              <Icon name="myLocation" size={22} />
              {finding ? t('finding') : t('locate')}
            </button>
            {failed === 'denied' && (
              <Link to="/location-off" className="map-banner">
                <span className="banner-dot" aria-hidden="true" />
                <span><b>{t('offTitle')}</b> <span className="caption">{t('offBody')}</span></span>
              </Link>
            )}
            {failed === 'unavailable' && (
              <p className="map-banner" role="status"><span className="banner-dot" aria-hidden="true" /><span>{t('locError')}</span></p>
            )}
            {here && here.accuracy > ROUGH_METERS && (
              <p className="map-banner" role="status">
                <span className="banner-dot" aria-hidden="true" />
                <span><b>{t('roughTitle')}</b> <span className="caption">{t('roughBody', { m: String(Math.round(here.accuracy / 50) * 50) })}</span></span>
              </p>
            )}
            {here && <NearYou here={here} />}
          </div>
        )}
        {asking && (
          <>
            <div className="scrim" aria-hidden="true" onClick={() => setAsking(false)} />
            <section className="sheet ask-sheet" role="dialog" aria-modal="true" aria-labelledby="ask-title">
              <p className="kicker">{t('askKicker')}</p>
              <h2 id="ask-title" className="title">{t('askTitle')}</h2>
              <p className="body">{t('askLead')}</p>
              <ul className="tips">
                <li><Icon name="myLocation" /><span className="body">{t('askR1')}</span></li>
                <li><Icon name="place" /><span className="body">{t('askR2')}</span></li>
                <li><Icon name="saved" /><span className="body">{t('askR3')}</span></li>
              </ul>
              <p className="caption muted">{t('askNote')}</p>
              <button type="button" className="btn btn-secondary" onClick={findMe}>{t('askGo')}</button>
              <button type="button" className="btn btn-quiet" style={{ minHeight: 44 }} onClick={() => setAsking(false)}>{t('notNow')}</button>
            </section>
          </>
        )}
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
