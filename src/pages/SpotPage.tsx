import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router'
import { Icon } from '../components/Icon'
import { NearestStop } from '../components/NearestStop'
import { Obj3D } from '../components/Obj3D'
import { useT } from '../i18n'
import { kindOf } from '../lib/kinds'
import { findPhoto, type Photo } from '../lib/photo'
import { directionsUrl, rememberPendingSave, spotFromParams, spotPath, type Spot } from '../lib/spots'

// Board More #44, Spot in its v1 form (v4-PlaceV1): Go hands over to Google Maps.
// Save, the note and I've been here arrive with sign-in.
export function SpotPage() {
  const [params] = useSearchParams()
  const spot = spotFromParams(params)
  if (!spot) return <Navigate to="/map" replace />
  return <SpotView key={spot.placeId} spot={spot} />
}

function SpotView({ spot }: { spot: Spot }) {
  const { t } = useT()
  const navigate = useNavigate()
  const kind = kindOf(spot.kind)
  const [photo, setPhoto] = useState<Photo | null>()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let live = true
    findPhoto(spot.placeId).then((p) => live && setPhoto(p))
    return () => {
      live = false
    }
  }, [spot.placeId])

  async function share() {
    const url = new URL(spotPath(spot), location.origin).href
    if (navigator.share) {
      await navigator.share({ title: spot.name, url }).catch(() => {}) // closing the share sheet isn't an error
    } else {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    }
  }

  const meta = [t(kind.label), spot.area].filter(Boolean).join(' · ')
  return (
    <main className="screen spot-page">
      <div className="spot-top">
        <button type="button" className="icon-link" aria-label={t('back')} onClick={() => (history.length > 1 ? navigate(-1) : navigate('/map'))}>
          <Icon name="back" />
        </button>
        <button type="button" className="icon-link" aria-label={t('share')} onClick={share}>
          <Icon name="share" />
        </button>
      </div>
      {copied && <p className="caption muted" role="status">{t('linkCopied')}</p>}

      <figure className="window spot-window paper-object">
        <div className="window-bar" aria-hidden="true">
          <span className="window-title">{fileName(spot.name)}</span>
          <span className="window-keys"><span>_</span><span>□</span><span>x</span></span>
        </div>
        <div className="window-body">
          {photo ? (
            <>
              <img className="spot-photo" src={photo.src} alt="" />
              <a className="window-credit" href={photo.page} target="_blank" rel="noreferrer">
                {t('photoBy', { artist: photo.artist, license: photo.license })}
              </a>
            </>
          ) : (
            photo === null && <Obj3D name={kind.object} size={150} sticker={false} className="spot-object" />
          )}
        </div>
      </figure>

      <p className="caption muted" style={{ marginTop: 'var(--space-4)' }}>{meta}</p>
      <h1 className="title">{spot.name}</h1>
      {spot.address && <p className="caption muted">{spot.address}</p>}
      <div style={{ marginTop: 'var(--space-3)' }}><NearestStop spot={spot} /></div>

      <div className="sheet-actions" style={{ marginTop: 'var(--space-4)' }}>
        <button className="btn btn-secondary" type="button" onClick={() => { rememberPendingSave(spot); navigate('/signin') }}>{t('save')}</button>
        <a className="btn btn-primary" href={directionsUrl(spot)} target="_blank" rel="noreferrer">{t('go')}<Icon name="openNew" size={20} /></a>
      </div>
      <p className="caption muted" style={{ marginTop: 'var(--space-2)' }}>{t('goHint')}</p>

      <p className="caption muted spot-credit">
        {t('placeInfo')} <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>
        {' · '}Powered by <a href="https://www.geoapify.com/" target="_blank" rel="noreferrer">Geoapify</a>
      </p>
    </main>
  )
}

// The window's title is a lowercase file name, like kopi_sore.jpg.
function fileName(name: string) {
  const slug = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')
  return `${slug || 'spot'}.jpg`
}
