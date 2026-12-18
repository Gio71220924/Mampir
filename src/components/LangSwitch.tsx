import { useT, type Lang } from '../i18n'

// The round EN / ID toggle, on Welcome and Profile only (design system: Controls).
export function LangSwitch({ glass = false }: { glass?: boolean }) {
  const { t, lang, setLang } = useT()
  return (
    <div className={glass ? 'seg seg-glass' : 'seg'} role="group" aria-label={t('language')}>
      {(['en', 'id'] as Lang[]).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} aria-label={l === 'en' ? 'English' : 'Bahasa Indonesia'} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
