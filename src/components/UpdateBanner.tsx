import { useEffect, useState } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { useT } from '../i18n'
import { Icon } from './Icon'

// Board More #70, New version ready. Mampir never reloads by itself, so a trip isn't cut off.
// index.css shows it only above the tab bar, and not while a spot's sheet is open.
export function UpdateBanner() {
  const { t } = useT()
  const [registration, setRegistration] = useState<ServiceWorkerRegistration>()
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({ onRegisteredSW: (_url, r) => setRegistration(r) })

  // A Home Screen app is often woken up instead of opened again, so look for a new version then too.
  useEffect(() => {
    if (!registration) return
    const check = () => {
      if (document.visibilityState === 'visible') registration.update().catch(() => {}) // offline: next time
    }
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [registration])

  return (
    <div role="status">
      {needRefresh && (
        <div className="update-banner">
          <span className="update-icon"><Icon name="upgrade" size={22} /></span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span className="body-strong" style={{ display: 'block' }}>{t('updateTitle')}</span>
            <span className="caption" style={{ display: 'block', opacity: 0.8 }}>{t('updateBody')}</span>
          </span>
          <button type="button" className="body-strong" onClick={() => updateServiceWorker(true)}>{t('updateGo')}</button>
        </div>
      )}
    </div>
  )
}
