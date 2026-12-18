/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />

// The settings read from .env.local (see .env.example).
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string
  readonly VITE_GEOAPIFY_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
