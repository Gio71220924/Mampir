import { placesNear, searchPlaces, type Suggestion } from './search'
import { supabase } from './supabase'

// Search with AI: the mampir-ai Edge Function reads what was typed with Claude (the key stays on
// Supabase), then Geoapify finds the real places. 20 a day per connection.
export type AiReading = { query: string | null; category: string | null; area: string | null }
export type AiResult = { reading: AiReading; results: Suggestion[] }

export class AiLimitError extends Error {}

export const aiSearchAvailable = supabase !== null

export async function aiSearch(text: string, lang: 'en' | 'id'): Promise<AiResult> {
  if (!supabase) throw new Error('Supabase is not set up in .env.local')
  const { data, error } = await supabase.functions.invoke<AiReading>('mampir-ai', { body: { q: text } })
  if (error) {
    const status = (error as { context?: Response }).context?.status
    if (status === 429) throw new AiLimitError()
    throw error
  }
  const reading = data ?? { query: null, category: null, area: null }
  const abort = new AbortController()
  let results: Suggestion[] = []
  if (reading.query) results = await searchPlaces(reading.query, lang, abort.signal)
  if (!results.length && reading.category) results = await placesNear(reading.category, reading.area, lang)
  return { reading, results }
}
