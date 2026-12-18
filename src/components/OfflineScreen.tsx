import { useT } from '../i18n'
import { Icon } from './Icon'
import { Obj3D } from './Obj3D'

// Board More #16, Offline. v1 keeps nothing on the phone yet, so it lists only what needs signal
// (CLAUDE.md, Offline); the Still works list arrives with offline mode after v1.
export function OfflineScreen() {
  const { t } = useT()
  return (
    <main className="screen" style={{ paddingBottom: 'calc(var(--tabbar-bottom) + 80px)' }}>
      <p className="label offline-chip" role="status"><Icon name="wifiOff" size={18} />{t('offlineChip')}</p>
      <div style={{ marginTop: 'var(--space-6)' }}>
        <Obj3D name="transjakarta-bus" size={120} />
        <h1 className="title" style={{ marginTop: 'var(--space-2)' }}>{t('offlineTitle')}</h1>
      </div>
      {/* Reloading is the person's own choice here, so nothing in progress is cut off. */}
      <button type="button" className="btn btn-secondary" style={{ marginTop: 'var(--space-4)' }} onClick={() => location.reload()}>{t('tryAgain')}</button>
      <h2 className="kicker" style={{ marginTop: 'var(--space-6)' }}>{t('offlineNeeds')}</h2>
      <ul className="tips" style={{ borderTop: '2px solid var(--ink)' }}>
        <li><Icon name="travel" /><span className="body">{t('offlineNeed1')}</span></li>
        <li><Icon name="map" /><span className="body">{t('offlineNeed2')}</span></li>
      </ul>
    </main>
  )
}
