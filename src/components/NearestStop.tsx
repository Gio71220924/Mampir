import { useEffect, useState } from 'react'
import { useT } from '../i18n'
import type { Spot } from '../lib/spots'
import { loadStations, nearestStop, type Nearest } from '../lib/stations'

// Beyond this the nearest stop isn't a walk any more, so it isn't offered.
const MAX_WALK_MINUTES = 30

// "MRT Blok M BCA, about 3 min walk". The stop list loads the first time a spot needs it.
export function NearestStop({ spot }: { spot: Spot }) {
  const { t } = useT()
  const [found, setFound] = useState<{ id: string; stop: Nearest | null }>()

  useEffect(() => {
    let live = true
    loadStations()
      .then((rows) => live && setFound({ id: spot.placeId, stop: nearestStop(rows, spot.lat, spot.lng) }))
      .catch(() => live && setFound({ id: spot.placeId, stop: null }))
    return () => {
      live = false
    }
  }, [spot.placeId, spot.lat, spot.lng])

  if (found?.id !== spot.placeId) return <p className="body muted">{t('nearestLoading')}</p>
  const stop = found.stop
  if (!stop || stop.walkMinutes > MAX_WALK_MINUTES) return <p className="body muted">{t('nearestFar')}</p>
  return (
    <p className="body nearest">
      <span className="mode-chip label">{stop.mode}</span>
      <span>
        <b>{stop.name}</b>
        {t('nearestWalk', { min: String(stop.walkMinutes) })}
      </span>
    </p>
  )
}
