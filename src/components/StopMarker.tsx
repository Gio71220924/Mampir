import type { Nearest } from '../lib/stations'

// The nearest stop on the map: an ink dot with the mode and the stop's name beside it.
// Ink, not pink: pink is for you and your saved spots. Operator line colours wait for LineChip.
export function StopMarker({ stop }: { stop: Nearest }) {
  return (
    <span className="stop-marker">
      <span className="stop-dot" aria-hidden="true" />
      <span className="stop-label label"><b>{stop.mode}</b> {stop.name}</span>
    </span>
  )
}
