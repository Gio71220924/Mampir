// True in a browser on an iPhone, where Mampir can still be added to the Home Screen.
// Opened from the Home Screen it is already installed, so there is nothing to show.
export function canInstallOnIPhone() {
  const installed = window.matchMedia('(display-mode: standalone)').matches
  return /iPhone/.test(navigator.userAgent) && !installed
}
