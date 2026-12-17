import { Navigate } from 'react-router'
import { SEEN_WELCOME_KEY } from './Welcome'

// First visit goes to Welcome; after that the app opens on the map.
export function Start() {
  let seen = false
  try {
    seen = localStorage.getItem(SEEN_WELCOME_KEY) === '1'
  } catch {
    // Storage blocked: show Welcome.
  }
  return <Navigate to={seen ? '/map' : '/welcome'} replace />
}
