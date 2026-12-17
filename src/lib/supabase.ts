import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// One shared Supabase client for the whole app.
// It is null until both values are in .env.local, so the guest screens still run without it.
// Week 3 uses it for sign-in (signInWithOtp, verifyOtp, signInWithIdToken).
export const supabase = url && key ? createClient(url, key) : null
