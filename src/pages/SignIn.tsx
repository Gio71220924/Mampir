import { useNavigate } from 'react-router'
import { useT } from '../i18n'
import { readPendingSave } from '../lib/spots'

// Placeholder for boards More #34, #35 and #40. Built in week 3:
// 1. supabase.auth.signInWithOtp({ email })            -> sends the 6-digit code
// 2. supabase.auth.verifyOtp({ email, token, type: 'email' })
// 3. Google: Sign in with Google button + supabase.auth.signInWithIdToken({ provider: 'google', token })
// 4. After sign-in: insert readPendingSave() into the spots table, then show the "saved" toast (More #36).
export function SignIn() {
  const { t } = useT()
  const navigate = useNavigate()
  const pending = readPendingSave()
  return (
    <main className="screen">
      <button className="btn btn-quiet" type="button" onClick={() => navigate(-1)} style={{ width: 'auto', alignSelf: 'flex-start', minHeight: 44, padding: 0 }}>
        {t('back')}
      </button>
      <h1 className="title" style={{ marginTop: 'var(--space-2)' }}>{t('signInTitle')}</h1>
      {pending && <p className="body" style={{ marginTop: 'var(--space-2)' }}>{t('pendingSave', { name: pending.name })}</p>}
      <p className="body muted" style={{ marginTop: 'var(--space-2)' }}>{t('signInSoon')}</p>
    </main>
  )
}
