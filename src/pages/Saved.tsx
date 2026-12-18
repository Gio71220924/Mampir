import { Link } from 'react-router'
import { SavedTabs } from '../components/SavedTabs'
import { TabBar } from '../components/TabBar'
import { useT } from '../i18n'

// Board More #37, Saved before signing in. The signed-in list (v4 #3) comes in week 4.
export function Saved() {
  const { t } = useT()
  return (
    <main className="screen" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 96px)' }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 }}>
        <span className="label muted">{t('notSignedIn')}</span>
        <Link to="/profile" className="label" style={{ fontWeight: 700, minHeight: 44, display: 'flex', alignItems: 'center' }}>
          {t('profile')}
        </Link>
      </header>
      <SavedTabs />

      <div style={{ marginTop: 'auto', marginBottom: 'auto', textAlign: 'center' }}>
        <h1 className="title">{t('savedTitle')}</h1>
        <p className="body muted" style={{ marginTop: 'var(--space-2)' }}>{t('savedBody')}</p>
        <Link className="btn btn-secondary" to="/signin" style={{ marginTop: 'var(--space-6)' }}>{t('signIn')}</Link>
        <Link className="btn btn-quiet" to="/map" style={{ marginTop: 'var(--space-2)' }}>{t('findFirst')}</Link>
      </div>
      <TabBar />
    </main>
  )
}
