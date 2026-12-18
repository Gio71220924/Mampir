import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { Icon } from '../components/Icon'
import { useT, type Lang } from '../i18n'
import { applyTheme, readTheme, type Theme } from '../lib/theme'

type LocState = 'on' | 'off' | 'ask'

// Board v4-Settings. Appearance and language stay on this phone and work for guests. The
// notification, AI and account rows arrive with those features and with sign-in (CLAUDE.md).
export function Settings() {
  const { t, lang, setLang } = useT()
  const navigate = useNavigate()
  const [theme, setTheme] = useState<Theme>(readTheme)
  const [loc, setLoc] = useState<LocState>()

  // Location is the phone's to decide; Settings only says what it is.
  useEffect(() => {
    navigator.permissions
      ?.query({ name: 'geolocation' })
      .then((p) => setLoc(p.state === 'granted' ? 'on' : p.state === 'denied' ? 'off' : 'ask'))
      .catch(() => {})
  }, [])

  function pick(next: Theme) {
    setTheme(next)
    applyTheme(next)
  }

  const themes: { id: Theme; label: 'lookSystem' | 'lookLight' | 'lookDark' }[] = [
    { id: 'system', label: 'lookSystem' },
    { id: 'light', label: 'lookLight' },
    { id: 'dark', label: 'lookDark' },
  ]
  const langs: { id: Lang; label: string }[] = [
    { id: 'en', label: 'English' },
    { id: 'id', label: 'Bahasa Indonesia' },
  ]

  return (
    <main className="screen">
      <div className="nav-bar">
        <button type="button" className="icon-link" aria-label={t('back')} onClick={() => navigate(-1)}><Icon name="back" /></button>
        <h1 className="heading">{t('settings')}</h1>
      </div>

      <h2 className="section-label kicker">{t('appearance')}</h2>
      <div className="choice-row" role="radiogroup" aria-label={t('appearance')}>
        {themes.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={theme === o.id} className="choice" onClick={() => pick(o.id)}>
            <span className={`theme-preview theme-preview-${o.id}`} aria-hidden="true"><span /><span /></span>
            <span className="label">{t(o.label)}</span>
          </button>
        ))}
      </div>
      <p className="caption muted" style={{ marginTop: 'var(--space-2)' }}>{t('lookNote')}</p>

      <h2 className="section-label kicker">{t('language')}</h2>
      <div className="choice-row" role="radiogroup" aria-label={t('language')}>
        {langs.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={lang === o.id} className="choice body-strong" onClick={() => setLang(o.id)}>
            {o.label}
          </button>
        ))}
      </div>

      <h2 className="section-label kicker">{t('locKicker')}</h2>
      <div className="group">
        <div className="row">
          <span className="body" style={{ flex: 1 }}>{t('locKicker')}</span>
          {loc && <span className="body muted">{t(loc === 'on' ? 'locOn' : loc === 'off' ? 'locOffValue' : 'locNotAsked')}</span>}
        </div>
      </div>
      <p className="caption muted" style={{ marginTop: 'var(--space-2)' }}>{t('locSettingsNote')}</p>

      <h2 className="section-label kicker">{t('about')}</h2>
      <p className="caption muted" style={{ paddingTop: 'var(--space-3)', borderTop: '2px solid var(--ink)' }}>{t('aboutBody')}</p>
    </main>
  )
}
