import { useT } from '../i18n'
import { directionsUrl, type Spot } from '../lib/spots'

// The card that slides up when a place is picked (board v4 #6, Spot, in its v1 form):
// in-app routes come after v1, so Go hands over to Google Maps.
export function SpotSheet({ spot, onClose, onSave }: { spot: Spot; onClose: () => void; onSave: () => void }) {
  const { t } = useT()
  return (
    <section className="sheet" aria-label={spot.name}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 className="heading">{spot.name}</h2>
          <p className="caption muted" style={{ marginTop: 'var(--space-1)' }}>{spot.address}</p>
        </div>
        <button className="btn btn-quiet" type="button" style={{ width: 'auto', minHeight: 44, padding: '0 var(--space-2)' }} onClick={onClose}>
          {t('close')}
        </button>
      </div>
      <div className="sheet-actions">
        <button className="btn btn-secondary" type="button" onClick={onSave}>{t('save')}</button>
        <a className="btn btn-primary" href={directionsUrl(spot)} target="_blank" rel="noreferrer">{t('go')}</a>
      </div>
      <p className="caption muted">{t('goHint')}</p>
    </section>
  )
}
