import { NavLink } from 'react-router'
import { useT } from '../i18n'
import { Icon } from './Icon'

export function TabBar() {
  const { t } = useT()
  const cls = ({ isActive }: { isActive: boolean }) => (isActive ? 'tab active' : 'tab')
  return (
    <nav className="tabbar" aria-label={t('tabs')}>
      <NavLink to="/saved" className={cls}>{({ isActive }) => <><Icon name={isActive ? 'savedFill' : 'saved'} />{t('tabSaved')}</>}</NavLink>
      <NavLink to="/map" className={cls}>{({ isActive }) => <><Icon name={isActive ? 'mapFill' : 'map'} />{t('tabMap')}</>}</NavLink>
    </nav>
  )
}
