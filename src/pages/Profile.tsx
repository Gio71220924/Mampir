import { Link, useNavigate } from 'react-router'
import { Icon, Sparkle } from '../components/Icon'
import { LangSwitch } from '../components/LangSwitch'
import { useT } from '../i18n'
import { readTheme } from '../lib/theme'

const THEME_LABEL = { system: 'lookSystem', light: 'lookLight', dark: 'lookDark' } as const

// Board More #39, Profile when signed out. Send feedback, Privacy and Terms arrive with the
// Mampir domain and those pages (week 10); the signed-in Profile (v4-ProfileV1) with sign-in.
export function Profile() {
  const { t } = useT()
  const navigate = useNavigate()
  return (
    <main className="screen">
      <div className="screen-top">
        <button type="button" className="icon-link" aria-label={t('back')} onClick={() => navigate(-1)}><Icon name="back" /></button>
        <Link to="/settings" className="icon-link gear" aria-label={t('settings')}><Icon name="settings" /></Link>
      </div>

      <div className="profile-head">
        <span className="avatar" aria-hidden="true"><Icon name="person" size={28} /></span>
        <div>
          <h1 className="title">{t('notSignedIn')}</h1>
          <p className="caption muted">{t('settingsLocal')}</p>
        </div>
      </div>
      <Link className="btn btn-secondary" to="/signin" style={{ marginTop: 'var(--space-4)' }}>{t('signInToSave')}</Link>

      <h2 className="section-label kicker">{t('withAccount')}</h2>
      <ul className="tips">
        <li><Icon name="bookmarkAdd" /><span><span className="body-strong" style={{ display: 'block' }}>{t('acc1')}</span><span className="caption muted">{t('acc1s')}</span></span></li>
        <li><Sparkle size={22} /><span><span className="body-strong" style={{ display: 'block' }}>{t('acc2')}</span><span className="caption muted">{t('acc2s')}</span></span></li>
        <li><Icon name="devices" /><span><span className="body-strong" style={{ display: 'block' }}>{t('acc3')}</span><span className="caption muted">{t('acc3s')}</span></span></li>
      </ul>

      <h2 className="section-label kicker">{t('general')}</h2>
      <div className="group">
        <div className="row">
          <span className="body" style={{ flex: 1 }}>{t('language')}</span>
          <LangSwitch />
        </div>
        <Link to="/settings" className="row link-row">
          <span className="body" style={{ flex: 1 }}>{t('appearance')}</span>
          <span className="body muted">{t(THEME_LABEL[readTheme()])}</span>
          <Icon name="chevron" />
        </Link>
      </div>

      <h2 className="section-label kicker">{t('about')}</h2>
      <p className="caption muted" style={{ paddingTop: 'var(--space-3)', borderTop: '2px solid var(--ink)' }}>{t('aboutBody')}</p>
    </main>
  )
}
