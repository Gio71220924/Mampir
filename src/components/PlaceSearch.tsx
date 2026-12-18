import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { useT } from '../i18n'
import { AiLimitError, aiSearch, aiSearchAvailable } from '../lib/aiSearch'
import { searchOutside, searchPlaces, spotFromSuggestion, type FarPlace, type Suggestion } from '../lib/search'
import { Icon } from './Icon'
import { Obj3D } from './Obj3D'
import type { Spot } from '../lib/spots'

// Search box with suggestions from OpenStreetMap (see src/lib/search.ts).
export function PlaceSearch({ onSelect }: { onSelect: (spot: Spot) => void }) {
  const { t, lang } = useT()
  const field = useRef<HTMLInputElement>(null)
  const { hash } = useLocation()
  // The Search tab (/map#search) lands here with the keyboard up.
  useEffect(() => {
    if (hash === '#search') field.current?.focus()
  }, [hash])
  const [input, setInput] = useState('')
  const [results, setResults] = useState<Suggestion[]>([])
  const [status, setStatus] = useState<'idle' | 'empty' | 'error'>('idle')
  const [far, setFar] = useState<FarPlace[]>([])
  // Search with AI: what it read the words as, or why it couldn't run.
  const [ai, setAi] = useState<{ q: string; state: 'busy' | 'done' | 'limit' | 'error'; read?: string }>()

  const query = input.trim()
  const searching = query.length >= 3

  useEffect(() => {
    if (!searching) return
    const abort = new AbortController()
    // Wait for a pause in typing: every request counts against the free daily allowance.
    const timer = window.setTimeout(async () => {
      try {
        const list = await searchPlaces(query, lang, abort.signal)
        // Nothing inside Jabodetabek: one more look farther away (v4-SearchOutside).
        const outside = list.length ? [] : await searchOutside(query, lang, abort.signal)
        setResults(list)
        setFar(outside)
        setStatus(list.length ? 'idle' : 'empty')
      } catch {
        if (abort.signal.aborted) return
        setResults([])
        setStatus('error')
      }
    }, 450)
    return () => {
      abort.abort()
      window.clearTimeout(timer)
    }
  }, [query, searching, lang])

  async function askAi() {
    setAi({ q: query, state: 'busy' })
    try {
      const { reading, results: found } = await aiSearch(query, lang)
      const read = [reading.query, reading.category && t('aiKind'), reading.area].filter(Boolean).join(' · ')
      setResults(found)
      setFar([])
      setStatus(found.length ? 'idle' : 'empty')
      setAi({ q: query, state: 'done', read })
    } catch (e) {
      setAi({ q: query, state: e instanceof AiLimitError ? 'limit' : 'error' })
    }
  }

  async function pick(s: Suggestion) {
    try {
      onSelect(await spotFromSuggestion(s))
      setInput('')
      setResults([])
    } catch {
      setStatus('error')
    }
  }

  return (
    <div>
      <input
        ref={field}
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
            <li key={s.id}>
              <button className="suggestion" type="button" onClick={() => pick(s)}>
                <span className="body-strong" style={{ display: 'block' }}>{s.name}</span>
                {s.address && <span className="caption muted">{s.address}</span>}
              </button>
            </li>
          ))}
          <li className="caption muted search-credit">
            Powered by <a href="https://www.geoapify.com/" target="_blank" rel="noreferrer">Geoapify</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>
          </li>
        </ul>
      )}
      {searching && status === 'error' && (
        <p className="search-note caption" role="status">{t('searchError')}</p>
      )}
      {searching && status === 'empty' && far.length > 0 && (
        <div className="search-panel" role="status">
          <div className="notice on-bright">
            <Icon name="travel" />
            <span>
              <span className="body-strong" style={{ display: 'block' }}>{t('outsideTitle')}</span>
              <span className="caption">{t('outsideBody')}</span>
            </span>
          </div>
          <h2 className="kicker">{t('outsideFound')}</h2>
          <ul className="far-list">
            {far.map((f) => (
              <li key={f.mapsUrl}>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span className="body-strong" style={{ display: 'block' }}>{f.name}</span>
                  <span className="caption muted">{[f.where, t('kmFromJakarta', { km: f.km.toLocaleString(lang) })].filter(Boolean).join(' · ')}</span>
                </span>
                <a className="maps-chip label" href={f.mapsUrl} target="_blank" rel="noreferrer" aria-label={`${t('openInMaps')} ${f.name}`}>
                  <Icon name="openNew" size={18} />Maps
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {searching && status === 'empty' && far.length === 0 && (
        <div className="search-panel" role="status">
          <div style={{ textAlign: 'center' }}>
            <Obj3D name="halte-tj" size={84} sticker={false} />
            <h2 className="heading">{t('emptyTitle', { q: query })}</h2>
            <p className="body muted">{t('emptyBody')}</p>
          </div>
          <h3 className="kicker">{t('tryThis')}</h3>
          <ul className="tips">
            <li><Icon name="spellcheck" /><span className="body">{t('tipSpelling')}</span></li>
            <li><Icon name="place" /><span className="body">{t('tipArea')}</span></li>
            <li><Icon name="mapFill" /><span className="body">{t('tipStation')}</span></li>
          </ul>
        </div>
      )}
      {searching && aiSearchAvailable && (
        <div className="ai-row">
          {ai?.q === query && ai.state !== 'busy' ? (
            <p className="caption" role="status">
              {ai.state === 'done' && (ai.read ? t('aiRead', { read: ai.read }) : t('aiUnsure'))}
              {ai.state === 'limit' && t('aiLimit')}
              {ai.state === 'error' && t('aiError')}
            </p>
          ) : (
            <button type="button" className="btn btn-quiet ai-button" disabled={ai?.state === 'busy'} onClick={askAi}>
              {ai?.state === 'busy' ? t('aiBusy') : t('aiSearch')}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
