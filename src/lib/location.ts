// The phone's position, asked for only when the person taps Show where I am, and never stored.
export type Here = { lat: number; lng: number; accuracy: number }
export type LocateFailure = 'denied' | 'unavailable'

// Past this, the dot could be on the wrong street: show the rough banner (v4-MapLocRough).
export const ROUGH_METERS = 200

const ASKED_KEY = 'mampir.locationAsked'

// Mampir's own sheet (v4-MapLocAsk) comes before the browser's box, once per phone. If the browser
// already has an answer, the sheet is skipped.
export async function needsAskSheet() {
  try {
    const state = await navigator.permissions?.query({ name: 'geolocation' })
    if (state && state.state !== 'prompt') return false
  } catch {
    // Older Safari can't tell: fall back to whether Mampir asked before.
  }
  try {
    return localStorage.getItem(ASKED_KEY) !== '1'
  } catch {
    return true
  }
}

export function locate(): Promise<Here> {
  try {
    localStorage.setItem(ASKED_KEY, '1')
  } catch {
    // Not remembered: the sheet shows again next time, which is harmless.
  }
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject('unavailable' satisfies LocateFailure)
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy }),
      (e) => reject((e.code === e.PERMISSION_DENIED ? 'denied' : 'unavailable') satisfies LocateFailure),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 },
    )
  })
}
