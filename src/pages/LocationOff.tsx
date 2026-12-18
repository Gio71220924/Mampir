import { Link, useNavigate } from 'react-router'
import { Icon } from '../components/Icon'
import { Obj3D } from '../components/Obj3D'
import { useT } from '../i18n'

// Board More #18, Location off, without its Set your start row until routes ship.
export function LocationOff() {
  const { t } = useT()
  const navigate = useNavigate()
  return (
    <main className="screen">
      <button type="button" className="icon-link" aria-label={t('back')} onClick={() => navigate('/map')}><Icon name="back" /></button>
      <div style={{ textAlign: 'center', marginTop: 'var(--space-4)' }}>
        <Obj3D name="pin-peta" size={120} />
        <h1 className="title" style={{ marginTop: 'var(--space-2)' }}>{t('locOffTitle')}</h1>
        <p className="body muted" style={{ marginTop: 'var(--space-2)' }}>{t('locOffLead')}</p>
      </div>
      <h2 className="kicker" style={{ marginTop: 'var(--space-6)' }}>{t('locOffStill')}</h2>
      <div className="group">
        <Link to="/map" className="row link-row">
          <Icon name="search" />
          <span style={{ flex: 1 }}><span className="body-strong" style={{ display: 'block' }}>{t('locOffSearch')}</span><span className="caption muted">{t('locOffSearchSub')}</span></span>
        </Link>
        <Link to="/saved" className="row link-row">
          <Icon name="saved" />
          <span style={{ flex: 1 }}><span className="body-strong" style={{ display: 'block' }}>{t('locOffLists')}</span><span className="caption muted">{t('locOffListsSub')}</span></span>
        </Link>
      </div>
      <p className="caption muted" style={{ marginTop: 'var(--space-3)' }}>{t('locOffNote')}</p>
      <div style={{ marginTop: 'auto', paddingTop: 'var(--space-6)' }}>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/map', { state: { locate: true } })}>{t('tryAgain')}</button>
        <Link to="/map" className="btn btn-quiet" style={{ marginTop: 'var(--space-1)', minHeight: 44 }}>{t('notNow')}</Link>
      </div>
    </main>
  )
}
