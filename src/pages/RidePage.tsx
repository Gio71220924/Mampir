import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { Icon, Sparkle } from '../components/Icon'
import { Obj3D } from '../components/Obj3D'
import { RIDES } from '../data/rides'
import { useT } from '../i18n'

// Board R2 and the ride pages. The stamp asks to sign in until Ridden it is built.
export function RidePage() {
  const { slug } = useParams()
  const ride = RIDES.find((r) => r.slug === slug)
  const { t, lang } = useT()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)
  if (!ride) return <Navigate to="/rides" replace />

  const directions = `https://www.google.com/maps/dir/?${new URLSearchParams({ api: '1', destination: ride.destination, travelmode: 'transit' })}`
  async function share() {
    const url = location.href
    if (navigator.share) await navigator.share({ title: ride!.title[lang], url }).catch(() => {})
    else {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    }
  }

  return (
    <main className="screen ride-page">
      <div className="spot-top">
        <button type="button" className="icon-link" aria-label={t('back')} onClick={() => (history.length > 1 ? navigate(-1) : navigate('/rides'))}><Icon name="back" /></button>
        <button type="button" className="icon-link" aria-label={t('share')} onClick={share}><Icon name="share" /></button>
      </div>
      {copied && <p className="caption muted" role="status">{t('linkCopied')}</p>}

      <figure className="window spot-window paper-object" aria-hidden="true">
        <div className="window-bar"><span className="window-title">{ride.hero}</span><span className="window-keys"><span>_</span><span>□</span><span>x</span></span></div>
        <div className="window-body"><Obj3D name={ride.object} size={170} sticker={false} /></div>
      </figure>

      <p className="nearest" style={{ marginTop: 'var(--space-4)' }}>
        <span className="mode-chip label">{ride.chip}</span>
        <span className="label">{ride.via[lang]}</span>
      </p>
      <h1 className="title" style={{ marginTop: 'var(--space-2)' }}>{ride.title[lang]}</h1>
      <p className="body" style={{ marginTop: 'var(--space-2)' }}>{ride.lead[lang]}</p>

      <div className="ride-stats">
        {ride.stats.map((s) => (
          <div key={s.label.en}>
            <div className="metric">{s.value[lang]}</div>
            <div className="caption muted">{s.label[lang]}</div>
          </div>
        ))}
      </div>

      {ride.notice && (
        <div className="notice on-bright" style={{ marginTop: 'var(--space-4)' }}>
          <span>
            <span className="body-strong" style={{ display: 'block' }}>{ride.notice.title[lang]}</span>
            <span className="body">{ride.notice.body[lang]}</span>
            <span className="caption" style={{ display: 'block', marginTop: 4 }}>{ride.notice.source[lang]}</span>
          </span>
        </div>
      )}

      <h2 className="heading ride-h">{t('seeTitle')}</h2>
      <ul className="ride-points">{ride.see.map((p) => <li key={p.en} className="body">{p[lang]}</li>)}</ul>

      <h2 className="heading ride-h">{ride.fleetTitle[lang]}</h2>
      <figure className="window spot-window paper-object">
        <div className="window-bar" aria-hidden="true"><span className="window-title">{ride.fleetFile[lang]}</span><span className="window-keys"><span>_</span><span>□</span><span>x</span></span></div>
        <div className="window-body">
          {ride.photo ? (
            <img className="spot-photo" src={`https://commons.wikimedia.org/wiki/Special:FilePath/${ride.photo.file}?width=800`} alt={ride.photoAlt[lang]} loading="lazy" />
          ) : (
            <p className="caption muted" style={{ padding: 'var(--space-4)', textAlign: 'center' }}>{t('photoToCome')}</p>
          )}
        </div>
      </figure>
      <p className="caption muted" style={{ marginTop: 'var(--space-2)' }}>{ride.photoNote[lang]}</p>
      {ride.photo && (
        <p className="caption muted">
          {t('photoLabel')} {ride.photo.author} · <a href={ride.photo.licenseUrl} target="_blank" rel="noreferrer">{ride.photo.license}</a> · <a href={ride.photo.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>
        </p>
      )}
      <ul className="ride-points">{ride.facts.map((p) => <li key={p.en} className="body">{p[lang]}</li>)}</ul>
      <p className="caption muted" style={{ marginTop: 'var(--space-4)' }}>{ride.sources[lang]}</p>

      <div style={{ marginTop: 'var(--space-6)' }}>
        <Link className="btn btn-secondary" to="/signin"><Sparkle />{t('stampIt')}</Link>
        <a className="btn btn-quiet" href={directions} target="_blank" rel="noreferrer" style={{ marginTop: 'var(--space-1)', minHeight: 44 }}>{ride.start[lang]}</a>
      </div>
    </main>
  )
}
