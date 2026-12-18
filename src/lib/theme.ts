// Appearance (Settings): System follows the phone; Light and Dark set <html data-theme>.
// Kept on this phone only. index.html applies it before the first paint, so dark doesn't flash.
export type Theme = 'system' | 'light' | 'dark'
const KEY = 'mampir.theme'

export function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Storage blocked: follow the phone.
  }
  return 'system'
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (theme === 'system') delete root.dataset.theme
  else root.dataset.theme = theme
  try {
    if (theme === 'system') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, theme)
  } catch {
    // Not saved: the choice holds until the app closes.
  }
}
