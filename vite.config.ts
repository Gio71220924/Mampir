import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Builds the web app manifest and a service worker, so Mampir can be
    // added to the Home Screen and opens full screen from there.
    VitePWA({
      registerType: 'prompt', // UpdateBanner asks first; Mampir never reloads by itself
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/mampir-favicon-32.svg', 'fonts/*.woff2'],
      manifest: {
        name: 'Mampir',
        short_name: 'Mampir',
        description: 'Your Jakarta wishlist, with the MRT, LRT, KRL or TJ ride to every spot.',
        lang: 'id',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#f7f6f2',
        theme_color: '#c6f24e',
        icons: [
          { src: '/icons/pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/pwa-512.png', sizes: '512x512', type: 'image/png' },
          // Android crops this one to its own shape; the m sits inside the safe middle 80%.
          { src: '/icons/pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
