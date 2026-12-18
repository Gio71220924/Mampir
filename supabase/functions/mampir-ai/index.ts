// Search with AI: turns what someone typed ("monas", "kopi enak deket blok m") into a search
// Geoapify understands. Claude only reads the words; Geoapify finds the real place. Claude never
// writes addresses, hours, fares, routes or reviews. Nothing typed is kept after the call.
// Deploy: npx supabase functions deploy mampir-ai (verify_jwt is off in supabase/config.toml),
// or paste this file into the dashboard's editor with JWT verification turned off.
// Secret: ANTHROPIC_API_KEY under Edge Functions > Secrets. Never in the app or a VITE_ variable.
import Anthropic from 'npm:@anthropic-ai/sdk'
import { createClient } from 'npm:@supabase/supabase-js@2'

const ORIGINS = new Set(['https://mampir-zeta.vercel.app', 'http://localhost:5173', 'http://localhost:4173'])
const PER_CONNECTION_PER_DAY = 20
// ponytail: one shared daily ceiling so a flood can't run up the bill; raise it as Mampir grows.
const ALL_PER_DAY = 1000

// The place types Mampir can search by, as Geoapify Places categories.
const CATEGORIES = [
  'catering.cafe', 'catering.restaurant', 'catering.fast_food', 'catering.food_court', 'catering.ice_cream', 'catering.bar',
  'commercial.food_and_drink.bakery', 'leisure.park', 'entertainment.museum', 'entertainment.culture.gallery',
  'entertainment.cinema', 'education.library', 'commercial.books', 'tourism.sights',
]

const SYSTEM = `You read a place search typed by a young person in Greater Jakarta, in Indonesian, English or slang.
Return only the JSON asked for:
- query: the full or official name of one specific place when the text names one, such as "monas" -> "Monumen Nasional", "gbk" -> "Gelora Bung Karno", "mbloc" -> "M Bloc Space". Otherwise null.
- category: the kind of place when the text asks for a kind rather than one place ("kopi enak", "taman", "tempat baca"). Otherwise null.
- area: the neighbourhood, street or station named ("deket blok m" -> "Blok M"). Otherwise null.
Use null whenever you are unsure. Never invent a place, an address, opening hours or reviews.`

const SCHEMA = {
  type: 'object',
  properties: {
    query: { type: ['string', 'null'] },
    category: { anyOf: [{ type: 'string', enum: CATEGORIES }, { type: 'null' }] },
    area: { type: ['string', 'null'] },
  },
  required: ['query', 'category', 'area'],
  additionalProperties: false,
}

const anthropic = new Anthropic() // reads ANTHROPIC_API_KEY
const secret = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}').default as string
const db = createClient(Deno.env.get('SUPABASE_URL')!, secret, { auth: { persistSession: false } })

function reply(origin: string | null, status: number, body: unknown) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', Vary: 'Origin' }
  if (origin && ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
    headers['Access-Control-Allow-Headers'] = 'authorization, apikey, content-type, x-client-info'
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers })
}

async function connectionKey(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  const bytes = new TextEncoder().encode(`${secret}:${ip}`)
  const hash = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(hash)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function bump(key: string) {
  const { data, error } = await db.rpc('bump_ai_search', { p_key: key })
  if (error) throw error
  return data as number
}

Deno.serve(async (req) => {
  const origin = req.headers.get('Origin')
  if (req.method === 'OPTIONS') return reply(origin, 204, null)
  if (req.method !== 'POST' || !origin || !ORIGINS.has(origin)) return reply(origin, 403, { error: 'forbidden' })

  const { q } = await req.json().catch(() => ({}))
  const text = typeof q === 'string' ? q.trim().slice(0, 120) : ''
  if (text.length < 3) return reply(origin, 400, { error: 'too_short' })

  if ((await bump(await connectionKey(req))) > PER_CONNECTION_PER_DAY || (await bump('all')) > ALL_PER_DAY) {
    return reply(origin, 429, { error: 'daily_limit' })
  }

  try {
    const message = await anthropic.messages.create({
      model: 'claude-haiku-5-5',
      max_tokens: 1024,
      system: SYSTEM,
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      messages: [{ role: 'user', content: text }],
    })
    if (message.stop_reason === 'refusal') return reply(origin, 200, { query: null, category: null, area: null })
    const out = message.content.find((b) => b.type === 'text')
    const reading = out && out.type === 'text' ? JSON.parse(out.text) : null
    return reply(origin, 200, {
      query: typeof reading?.query === 'string' ? reading.query : null,
      category: CATEGORIES.includes(reading?.category) ? reading.category : null,
      area: typeof reading?.area === 'string' ? reading.area : null,
    })
  } catch (e) {
    console.error('mampir-ai', e instanceof Error ? e.message : e)
    return reply(origin, 502, { error: 'ai_unavailable' })
  }
})
