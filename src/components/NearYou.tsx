import { useEffect, useState } from 'react'
import { useT } from '../i18n'
import type { Here } from '../lib/location'
import { loadStations, nearestStop, type Nearest } from '../lib/stations'

// Board v4-MapHere: the nearest stop to where you stand. A guest has no saved spots to list yet.
export function NearYou({ here }: { here: Here }) {
  const { t } = useT()
  const [stop, setStop] = useState<Nearest | null>()
  useEffect(() => {
    let live = true
    loadStations().then((rows) => live && setStop(nearestStop(rows, here.lat, here.lng)))
    return () => {
      live = false
    }
  }, [here.lat, here.lng])
  if (!stop) return null
  const distance = stop.meters < 1000 ? `${stop.meters} m` : `${(stop.meters / 1000).toFixed(1)} km`
  return (
    <section className="near-you" aria-label={t('nearTitle')}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h2 className="kicker">{t('nearTitle')}</h2>
        <span className="caption muted">{t('nearStraight')}</span>
      </div>
      <p className="caption muted" style={{ marginTop: 'var(--space-2)' }}>{t('nearStop')}</p>
      <p className="body nearest">
        <span className="mode-chip label">{stop.mode}</span>
        <b style={{ flex: 1 }}>{stop.name}</b>
        <span className="label">{distance}</span>
      </p>
    </section>
  )
}
