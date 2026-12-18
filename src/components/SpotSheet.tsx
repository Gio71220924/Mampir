import { Link } from 'react-router'
import { useT } from '../i18n'
import { kindOf } from '../lib/kinds'
import { directionsUrl, spotPath, type Spot } from '../lib/spots'
import { Icon } from './Icon'
import { NearestStop } from './NearestStop'

// The card that slides up when a place is picked (board v4 #6, Spot, in its v1 form):
// in-app routes come after v1, so Go hands over to Google Maps.
export function SpotSheet({ spot, onClose, onSave }: { spot: Spot; onClose: () => void; onSave: () => void }) {
  const { t } = useT()
  return (
    <section className="sheet" aria-label={spot.name}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p className="caption muted">{[t(kindOf(spot.kind).label), spot.area].filter(Boolean).join(' · ')}</p>
          <h2 className="heading"><Link to={spotPath(spot)}>{spot.name}</Link></h2>
        </div>
        <button className="btn btn-quiet" type="button" style={{ width: 'auto', minHeight: 44, padding: '0 var(--space-2)' }} onClick={onClose}>
          {t('close')}
        </button>
      </div>
      <NearestStop spot={spot} />
      <div className="sheet-actions">
        <button className="btn btn-secondary" type="button" onClick={onSave}>{t('save')}</button>
        <a className="btn btn-primary" href={directionsUrl(spot)} target="_blank" rel="noreferrer">{t('go')}<Icon name="openNew" size={20} /></a>
      </div>
      <p className="caption muted">{t('goHint')}</p>
    </section>
  )
}
