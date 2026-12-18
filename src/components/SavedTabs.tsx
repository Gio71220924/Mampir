import { NavLink } from 'react-router'
import { useT } from '../i18n'

// The Spots | Rides switch at the top of Saved (board R1).
export function SavedTabs() {
  const { t } = useT()
  return (
    <div className="seg-tabs" role="tablist" aria-label={t('savedShow')}>
      <NavLink to="/saved" role="tab" end className={({ isActive }) => (isActive ? 'on' : '')}>{t('segSpots')}</NavLink>
      <NavLink to="/rides" role="tab" className={({ isActive }) => (isActive ? 'on' : '')}>{t('segRides')}</NavLink>
    </div>
  )
}
