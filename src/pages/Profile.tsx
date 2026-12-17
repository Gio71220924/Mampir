import { Link, useNavigate } from 'react-router'
import { useT, type Lang } from '../i18n'

// Board More #39, Profile when signed out. The Account section (More #15) comes with sign-in.
export function Profile() {
  const { t, lang, setLang } = useT()
  const navigate = useNavigate()
  return (
    <main className="screen">
      <button className="btn btn-quiet" type="button" onClick={() => navigate(-1)} style={{ width: 'auto', alignSelf: 'flex-start', minHeight: 44, padding: 0 }}>
        {t('back')}
      </button>

      <h1 className="title" style={{ marginTop: 'var(--space-2)' }}>{t('notSignedIn')}</h1>
      <p className="caption muted">{t('settingsLocal')}</p>
      <Link className="btn btn-secondary" to="/signin" style={{ marginTop: 'var(--space-4)' }}>{t('signIn')}</Link>

      <h2 className="section-label">{t('general')}</h2>
      <div className="group">
        <div className="row">
          <span className="body" style={{ flex: 1 }}>{t('language')}</span>
          <div className="seg" role="group" aria-label={t('language')}>
            {(['en', 'id'] as Lang[]).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <h2 className="section-label">{t('about')}</h2>
      <p className="caption muted" style={{ paddingTop: 'var(--space-3)', borderTop: '2px solid var(--ink)' }}>{t('aboutBody')}</p>
    </main>
  )
}
