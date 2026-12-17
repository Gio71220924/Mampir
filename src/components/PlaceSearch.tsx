import { useEffect, useState } from 'react'
import { useT } from '../i18n'
import { searchPlaces } from '../lib/photon'
import type { Spot } from '../lib/spots'

// Search box with suggestions from OpenStreetMap (see src/lib/photon.ts).
export function PlaceSearch({ onSelect }: { onSelect: (spot: Spot) => void }) {
  const { t, lang } = useT()
  const [input, setInput] = useState('')
  const [results, setResults] = useState<Spot[]>([])
  const [status, setStatus] = useState<'idle' | 'empty' | 'error'>('idle')

  const query = input.trim()
  const searching = query.length >= 2

  useEffect(() => {
    if (!searching) return
    const abort = new AbortController()
    // Wait for a short pause in typing, so every key press isn't a request to a shared free server.
    const timer = window.setTimeout(async () => {
      try {
        const list = await searchPlaces(query, lang, abort.signal)
        setResults(list)
        setStatus(list.length ? 'idle' : 'empty')
      } catch {
        if (abort.signal.aborted) return
        setResults([])
        setStatus('error')
      }
    }, 300)
    return () => {
      abort.abort()
      window.clearTimeout(timer)
    }
  }, [query, searching, lang])

  function pick(spot: Spot) {
    onSelect(spot)
    setInput('')
    setResults([])
  }

  return (
    <div>
      <input
        className="search-input"
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        aria-label={t('searchLabel')}
        placeholder={t('searchPlaceholder')}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      {searching && results.length > 0 && (
        <ul className="suggestions" aria-label={t('searchLabel')}>
          {results.map((s) => (
            <li key={s.placeId}>
              <button className="suggestion" type="button" onClick={() => pick(s)}>
                <span className="body-strong" style={{ display: 'block' }}>{s.name}</span>
                {s.address && <span className="caption muted">{s.address}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
      {searching && status !== 'idle' && (
        <p className="search-note caption" role="status">
          {status === 'empty' ? t('noResults') : t('searchError')}
        </p>
      )}
    </div>
  )
}
