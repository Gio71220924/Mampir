import { useDark } from './Obj3D'

// The Mampir map pin: the 3D pin's marker cut (design/3d, pin-peta-marker), with a bolder
// outline and a bigger pink spot so it reads at 40 px. The pink spot under the pin is the
// exact place, 9% above the picture's bottom edge: give every Marker anchor="bottom" and
// .map-pin in index.css moves the picture down by that 9%.
// On a dark map the sticker version (white edge) stands in, like every 3D object.
const WIDTHS = [96, 192, 288]

// The picked pin is 1.6 times bigger with a pink ring around its spot (v4-Map, Kopi Sore).
export function MapPin({ picked = false }: { picked?: boolean }) {
  const dark = useDark()
  const size = picked ? 64 : 40
  const base = dark ? '/3d/stiker/pin-peta-marker-stiker' : '/3d/ink/pin-peta-marker'
  return (
    <span className={picked ? 'map-pin map-pin-picked' : 'map-pin'} style={{ width: size, height: size }}>
      <img
        src={`${base}-192.webp`}
        srcSet={WIDTHS.map((w) => `${base}-${w}.webp ${w}w`).join(', ')}
        sizes={`${size}px`}
        width={size}
        height={size}
        alt=""
        draggable={false}
        decoding="async"
      />
    </span>
  )
}
