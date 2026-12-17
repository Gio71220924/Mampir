import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { Obj3D } from '../components/Obj3D'
import { useT } from '../i18n'

const STEPS = [
  ['installStep1', 'more'],
  ['installStep2', 'share'],
  ['installStep3', 'addBox'],
  ['installStep4', 'toggleOn'],
] as const

// Board v4 #2, Add to Home Screen. Shown once, after Welcome, on an iPhone (see src/lib/install.ts).
export function Install() {
  const { t } = useT()
  return (
    <main className="screen ground-dots on-bright">
      <Link to="/welcome" aria-label={t('back')} className="icon-link"><Icon name="back" /></Link>
      <h1 className="title" style={{ marginTop: 'var(--space-2)' }}>{t('installTitle')}</h1>
      <p className="body muted" style={{ marginTop: 'var(--space-2)' }}>{t('installLead')}</p>

      <div className="home-mock" role="img" aria-label={t('installMock')}>
        <span className="home-mock-app" />
        <span className="home-mock-app" />
        <span className="home-mock-mampir">
          <img src="/icons/apple-touch-icon.png" alt="" width={60} height={60} />
          <span className="caption">Mampir</span>
        </span>
        <span className="home-mock-app" />
        <Obj3D name="pin-peta" size={64} sticker className="home-mock-pin" />
      </div>

      <ol className="steps">
        {STEPS.map(([key, icon], i) => (
          <li key={key}>
            <span className="step-number label" aria-hidden="true">{i + 1}</span>
            <span className="body" style={{ flex: 1, minWidth: 0 }}>{t(key)}</span>
            <span className="muted" style={{ display: 'flex' }}><Icon name={icon} /></span>
          </li>
        ))}
      </ol>
      <p className="caption muted" style={{ marginTop: 'var(--space-2)' }}>{t('installNote')}</p>

      <div style={{ marginTop: 'auto', paddingTop: 'var(--space-4)' }}>
        <Link className="btn btn-secondary" to="/map">{t('installDone')}</Link>
        <Link className="btn btn-quiet" to="/map" style={{ marginTop: 'var(--space-1)', minHeight: 44 }}>{t('installLater')}</Link>
      </div>
    </main>
  )
}
