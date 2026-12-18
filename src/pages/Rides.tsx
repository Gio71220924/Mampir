import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { Obj3D } from '../components/Obj3D'
import { SavedTabs } from '../components/SavedTabs'
import { TabBar } from '../components/TabBar'
import { RIDES } from '../data/rides'
import { useT } from '../i18n'

// Board R1, Rides to try. Ridden it, its stamps and the count arrive with sign-in.
export function Rides() {
  const { t, lang } = useT()
  return (
    <main className="screen" style={{ paddingBottom: 'calc(var(--tabbar-bottom) + 80px)' }}>
      <h1 className="title">{t('tabSaved')}</h1>
      <SavedTabs />
      <p className="label muted" style={{ marginTop: 'var(--space-4)' }}>{t('ridesCount', { n: String(RIDES.length) })}</p>
      <ul className="ride-list">
        {RIDES.map((r) => (
          <li key={r.slug}>
            <Link to={`/rides/${r.slug}`} className="ride-row">
              <span className="ride-thumb" aria-hidden="true"><Obj3D name={r.object} size={56} /></span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span className="mode-chip label">{r.chip}</span>
                <span className="body-strong" style={{ display: 'block', marginTop: 4 }}>{r.name[lang]}</span>
                <span className="caption muted">{r.line[lang]}</span>
              </span>
              {r.tag === 'new' && <span className="tag-new label">{t('newTag')}</span>}
              {r.tag === 'price' && <span className="label">{r.stats[0].value[lang]}</span>}
              {!r.tag && <span className="caption muted">{t('notYet')}</span>}
              <Icon name="chevron" />
            </Link>
          </li>
        ))}
      </ul>
      <TabBar />
    </main>
  )
}
