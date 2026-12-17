import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { Sparkle } from '../components/Icon'
import { Obj3D } from '../components/Obj3D'
import { useT, type Lang } from '../i18n'
import { canInstallOnIPhone } from '../lib/install'

export const SEEN_WELCOME_KEY = 'mampir.seenWelcome'

function markSeen() {
  try {
    localStorage.setItem(SEEN_WELCOME_KEY, '1')
  } catch {
    // Not remembered: Welcome shows again next time, which is harmless.
  }
}

// Board v4 #1, Welcome: no sign-up to look around.
export function Welcome() {
  const { t, lang, setLang } = useT()
  const navigate = useNavigate()

  // The map is a big download of its own; fetch it while the person reads this screen.
  useEffect(() => {
    import('./MapPage').catch(() => {}) // offline now: the map is asked for again when it opens
  }, [])

  return (
    <main className="screen ground-dots on-bright">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <img src="/icons/icon.svg" alt="Mampir" width={44} height={44} style={{ borderRadius: 12, border: '2px solid var(--ink)' }} />
        <div className="seg seg-glass" role="group" aria-label={t('language')}>
          {(['en', 'id'] as Lang[]).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} aria-label={l === 'en' ? 'English' : 'Bahasa Indonesia'} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="window welcome-window" aria-hidden="true">
        <div className="window-bar">
          {t('welcomeWindow')}
          <span className="window-keys"><span>_</span><span>□</span><span>x</span></span>
        </div>
        <div className="window-body">
          <Obj3D name="es-kopi-susu" size={74} sticker={false} className="w-kopi" />
          <Obj3D name="monas" size={108} sticker={false} className="w-monas" />
          <Obj3D name="transjakarta-bus" size={160} sticker={false} className="w-bus" />
          <Obj3D name="bajaj-biru" size={90} sticker={false} className="w-bajaj" />
          <Twinkle fill="#ffffff" size={21} left={132} top={18} />
          <Twinkle fill="var(--sky)" size={21} left={206} top={126} />
          <Twinkle fill="#ffffff" size={14} left={96} top={22} />
          <Cursor />
        </div>
      </div>

      <p className="slogan"><Sparkle size={14} />{t('slogan')}</p>
      <div style={{ position: 'relative' }}>
        <h1 className="display" style={{ marginTop: 'var(--space-2)' }}>
          {t('welcomeTitleA')}
          <br />
          {t('welcomeTitleB')}
        </h1>
        <span className="burst">
          <svg aria-hidden="true" viewBox="0 0 100 100">
            <polygon points="50,2 58.5,13 70.8,6.8 73.7,20.3 87.5,20.1 84.2,33.5 96.8,39.3 88,50 96.8,60.7 84.2,66.5 87.5,79.9 73.7,79.7 70.8,93.2 58.5,87 50,98 41.5,87 29.2,93.2 26.3,79.7 12.5,79.9 15.8,66.5 3.2,60.7 12,50 3.2,39.3 15.8,33.5 12.5,20.1 26.3,20.3 29.2,6.8 41.5,13" fill="#ffffff" stroke="#141216" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <span>{t('free')}</span>
        </span>
      </div>
      <p className="body" style={{ marginTop: 'var(--space-2)' }}>{t('welcomeLead')}</p>

      <div className="welcome-card">
        <p className="body-strong">{t('lookTitle')}</p>
        <p className="caption muted">{t('lookBody')}</p>
      </div>

      <button
        className="btn btn-secondary"
        type="button"
        style={{ marginTop: 'auto' }}
        onClick={() => {
          markSeen()
          navigate(canInstallOnIPhone() ? '/install' : '/map')
        }}
      >
        <Sparkle />
        {t('start')}
      </button>
      <Link className="btn btn-quiet" to="/signin" onClick={markSeen} style={{ marginTop: 'var(--space-1)', minHeight: 44 }}>
        {t('haveAccount')}
      </Link>
    </main>
  )
}

function Twinkle({ fill, size, left, top }: { fill: string; size: number; left: number; top: number }) {
  return (
    <svg className="twinkle" viewBox="0 0 7 7" shapeRendering="crispEdges" style={{ left, top, width: size, height: size }}>
      <path d="M3 0h1v7h-1zM0 3h7v1h-7zM2 2h3v3h-3z" fill="#141216" />
      <path d="M3 2h1v3h-1zM2 3h3v1h-3z" style={{ fill }} />
    </svg>
  )
}

function Cursor() {
  return (
    <svg viewBox="0 0 10 15" style={{ position: 'absolute', left: 172, top: 60, width: 20, height: 30 }}>
      <path d="M.5.8v12l3-3 2 4.5 2-1-2-4.3h4z" fill="#ffffff" stroke="#141216" strokeLinejoin="round" />
    </svg>
  )
}
