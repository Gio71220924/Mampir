import { useEffect, useState } from 'react'

// The Barang Jakarta 3D objects (public/3d). The ink version sits on light grounds; on a dark
// ground its black outline disappears, so the sticker version (white die-cut edge) stands in.
// Pass sticker={false} on a ground that stays light in dark mode, sticker on one that is always dark.
// Decorative by default: pass alt only when the picture carries meaning the text doesn't.
export type Obj3DName =
  | 'transjakarta-bus' | 'mrt' | 'krl' | 'lrt' | 'bajaj-biru' | 'halte-tj' | 'kartu-tap' | 'es-kopi-susu' | 'es-teh-plastik' | 'bakso' | 'gerobak' | 'monas' | 'pin-peta' | 'taman' | 'roti-sobek' | 'buku' | 'sate' | 'galeri' | 'popcorn' | 'mie-ayam' | 'komik'

const WIDTHS = [96, 192, 288]

function isDark() {
  const t = document.documentElement.dataset.theme
  return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
}

// True while the app shows dark: the Settings choice, or the system when the choice is System.
export function useDark() {
  const [dark, setDark] = useState(isDark)
  useEffect(() => {
    const update = () => setDark(isDark())
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', update)
    const mo = new MutationObserver(update)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => {
      mq.removeEventListener('change', update)
      mo.disconnect()
    }
  }, [])
  return dark
}

export function Obj3D({ name, size = 84, alt = '', sticker, className }: { name: Obj3DName; size?: number; alt?: string; sticker?: boolean; className?: string }) {
  const dark = useDark()
  const base = (sticker ?? dark) ? `/3d/stiker/${name}-stiker` : `/3d/ink/${name}`
  return (
    <img
      className={className}
      src={`${base}-192.webp`}
      srcSet={WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(', ')}
      sizes={`${size}px`}
      width={size}
      height={size}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  )
}
