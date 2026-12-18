import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import './index.css'
import { UpdateBanner } from './components/UpdateBanner'
import { LangProvider } from './i18n'
import { Install } from './pages/Install'
import { LocationOff } from './pages/LocationOff'
import { Profile } from './pages/Profile'
import { RidePage } from './pages/RidePage'
import { Rides } from './pages/Rides'
import { Saved } from './pages/Saved'
import { Settings } from './pages/Settings'
import { SignIn } from './pages/SignIn'
import { SpotPage } from './pages/SpotPage'
import { Start } from './pages/Start'
import { Welcome } from './pages/Welcome'

const router = createBrowserRouter([
  { path: '/', element: <Start /> },
  { path: '/welcome', element: <Welcome /> },
  { path: '/install', element: <Install /> },
  // The map is by far the biggest part of the app, so it loads on its own.
  { path: '/map', lazy: async () => ({ Component: (await import('./pages/MapPage')).MapPage }), hydrateFallbackElement: <></> },
  { path: '/spot', element: <SpotPage /> },
  { path: '/location-off', element: <LocationOff /> },
  { path: '/saved', element: <Saved /> },
  { path: '/rides', element: <Rides /> },
  { path: '/rides/:slug', element: <RidePage /> },
  { path: '/profile', element: <Profile /> },
  { path: '/settings', element: <Settings /> },
  { path: '/signin', element: <SignIn /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <RouterProvider router={router} />
      <UpdateBanner />
    </LangProvider>
  </StrictMode>,
)
