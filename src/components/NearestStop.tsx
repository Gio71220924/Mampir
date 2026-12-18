import { useT } from '../i18n'
import type { Spot } from '../lib/spots'
import { useNearestStop, WALKABLE_MINUTES } from '../lib/stations'

// "MRT Blok M BCA, about 3 min walk". The stop list loads the first time a spot needs it.
export function NearestStop({ spot }: { spot: Spot }) {
  const { t } = useT()
  const stop = useNearestStop(spot.lat, spot.lng)
  if (stop === undefined) return <p className="body muted">{t('nearestLoading')}</p>
  if (!stop || stop.walkMinutes > WALKABLE_MINUTES) return <p className="body muted">{t('nearestFar')}</p>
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
