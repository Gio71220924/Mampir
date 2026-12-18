# Mampir

Jakarta places wishlist with the MRT, LRT, KRL or TJ ride to every spot. Installable web app (PWA) for Gen Z in Greater Jakarta. Guest-first: anyone can search and get directions; saving needs an account.

The developer is a beginner at full software engineering. Work in small steps, explain what you changed and why in plain words, and say how to check it on a phone.

## Plan and design

- Build plan, current week and gates: `docs/build-plan.md`. We are in **week 1 to 2** (set up and find). v1 takes eleven weeks: find, sign in and save, lists and import, the Paspor, rides and stamps, then the laptop layout and edge cases.
- Screens: `design/screens/` (HTML from the design canvas's V4 page, English and Indonesian copy); index and section notes in `design/README.md`. Match their layout and copy; they are reference, not code to paste. To see a flow working, open the **Mampir prototype** link the developer gives you and tap through it.
- v1 builds the cut-down Spot and Profile (`v4-PlaceV1`, `v4-ProfileV1`): Go opens Google Maps. The final Spot (`v4-Place`) with the in-app route card comes after v1.
- The design system is in `design/ds/` (tokens, component styles, reference components with their props in `components.d.ts`). `src/styles/tokens.css` and `src/index.css` already carry its tokens and the Y2 classes below.

## Commands

- `npm run dev` start locally (`npm run dev -- --host` to open on a phone on the same Wi-Fi)
- `npm run build` type-check and build; must pass before you finish a task
- `npx oxlint` lint
- `npm run preview` serve the production build
- `npm run commit` make a commit with Commitizen (interactive prompts; for people, see Commits)

## Stack

React 19 + Vite + TypeScript, react-router, vite-plugin-pwa, MapLibre (`maplibre-gl` with `@vis.gl/react-maplibre`) on OpenFreeMap tiles, Geoapify autocomplete for place search (OSM data, free plan, `VITE_GEOAPIFY_KEY`), Supabase JS v2. Hosted on Vercel (`vercel.json` rewrites every path to the app).

## Code map

- `src/pages/` one file per screen; `src/components/` shared pieces
- `src/i18n.tsx` every user-facing string, `en` and `id`. Never hard-code copy in components; add a key to `en` and `id`.
- `src/lib/spots.ts` the `Spot` type, Jabodetabek bounds, Google Maps directions link, pending save for guests
- `src/lib/search.ts` place search (Geoapify, OpenStreetMap data)
- `src/lib/supabase.ts` the Supabase client (null until `.env.local` has the keys)
- `src/styles/tokens.css` design tokens; `src/index.css` shared classes (`.btn`, `.sheet`, `.tabbar`, `.row`)
- `supabase/migrations/` SQL; add a new numbered file for every schema change, never edit an applied one

## Design rules (the Y2 look)

- Colours: lime `--lime` only for actions that move a plan or trip forward (Go, Send code). Ink `--ink` for the strong neutral action. Pink `--pink` marks "you are here", the saved state and errors (with an ink outline; never pink text on paper). Sky `--sky` only for window title bars and the blue route notice.
- Buttons are soft: `.btn` has the 2 px ink outline, `--shadow-soft` and a shine; no hard offset shadow on buttons. An ink button that earns something (a stamp, a sticker) puts the four-point sparkle before its label.
- Hard offset shadows (`--shadow-hard`) stay on windows, the one hero card on a screen, stickers and the selected option. Never on list rows.
- The picture that leads a screen (a spot's photo, a ride's hero, the Welcome illustration) sits in a `.window` whose title is a lowercase file name, such as `kopi_sore.jpg`.
- Section labels use `.kicker` (monospace capitals). One big headline per screen.
- Moment screens (Welcome, Add to Home Screen, the empty wishlist, the Paspor's first page, a new stamp) use `.ground-dots`; on lime the main button is ink.
- Slogan: "Don't just save it." / "Jangan cuma di-save."
- Ride stamps are eki-style: a round frame with a local pattern, a scene drawn from photos of the ride, a name plate and the date, in the mode's ink (`--stamp-tj`, `--stamp-mrt`, `--stamp-lrt`, `--stamp-krl`). A ride not taken yet shows a dashed outline.
- Motion: transform and opacity only, 150 to 300 ms with `cubic-bezier(.23,1,.32,1)`; a new stamp lands in about 550 ms. Turn every animation off under `prefers-reduced-motion: reduce`.
- Space Grotesk; 16px minimum for inputs so iPhone does not zoom. Tap targets at least 44px. Keep clear of the notch and home indicator with `env(safe-area-inset-*)`.
- Dark mode: the raw tokens swap under `[data-theme="dark"]` (and under `prefers-color-scheme: dark` when the choice is System), so build with the tokens and add no per-component dark colours. Bright grounds keep light tokens: lime, pink, notices, sky, stamp and share-card paper carry `.on-bright` or `.paper-object`. Ink panels use `--ink-card`. A chip that holds an operator logo (JakLingko, TransJakarta) keeps a white ground and ink text; a card with a 3D picture stays a dark card. A pressed or selected ink control turns cream in dark. Map pins and 3D objects switch to their sticker version (white edge); stamps and stickers never change. Boards: the `Dark` copies in the Settings section (`v4-SettingsDark`, `v4-HomeDark`, `v4-MapDark`, `v4-PlaceDark`, `v4-GuideTJDark`, `v4-PasporDark`).
- 3D objects (Barang Jakarta): only through `Obj3D` (`src/components/Obj3D.tsx`), which picks the ink version on light grounds and the sticker version on dark ones and in the Paspor. Decorative by default (`alt=""`). Never add words or logos to an object; `design/3d/README.md` lists them and which spot kind earns which sticker.
- Copy: short, plain, friendly. Indonesian is casual (nggak, udah, kamu). No em dashes anywhere in copy or docs.

## Rules that must not break

- Settings (`v4-Settings`) opens from the gear on Profile. Appearance (System, Light, Dark) and language are kept on the device (`localStorage`), work for guests too and apply at once; set `<html data-theme>` and `lang` before the first paint to avoid a flash. Notification and AI switches belong to the account. Ship a switch only with the feature it controls.

- Secrets: never put the Supabase service role key or any secret in the app or in `VITE_` variables. `.env.local` is never committed.
- Row Level Security stays on for every table; every new table gets an owner-only policy in the same migration.
- Map data: the map, search and places come from OpenStreetMap, never from Google Maps Platform (no key, no billing). Google is only a plain link: Go and other "open in Google Maps" links. Keep the OpenStreetMap credit visible on the map. A spot's `place_id` is `osm:` plus the OSM type and number (`osm:N123`); its coordinates may be stored for good, so `coords_at` needs no 30-day refresh. The name is still the user's own `label`.
- Map pins are the 3D pin (style C: chunky lime pin with a hole through its head, floating over a pink spot). Draw them only with `MapPin` (`src/components/MapPin.tsx`), which uses the marker cut `pin-peta-marker` (bolder outline, bigger spot, made for 40 px). The pink spot is the place, so give every `Marker` `anchor="bottom"`; `.map-pin` in `src/index.css` does the rest. A pin is 40 px; the picked pin is 64 px with a pink ring around its spot (`<MapPin picked />`). The full `pin-peta` is for big moments such as Location off (`v4-LocOff`).
- Trip guide: on a ride, the bus dot is the phone's own position snapped to the route; count the stops left, show the pink "get off at the next stop" card one stop before, and move to the next step at the halte (`v4-GuideTJ`, and the same for the train in `v4-GuideMRT`). On the walk between them, tick each part off as the phone passes it (`v4-GuideTransfer`). Before boarding, link to Google Maps transit directions for live TJ buses; there is no public live feed to call.
- Active trip (`v4-Trip`, `v4-TripSteps`, `v4-TripWalk`, `v4-TripOffline`): when the person presses Start, write the chosen route to IndexedDB as one trip snapshot (steps, lines, stations, exits, walking directions, fares, the destination's `label` and `place_id`) and draw the trip screens from it, with no spinner. Store only Mampir's own data there: never Google map tiles, Places details, photos or reviews; the walk map is Mampir's own drawing (`v4-TripWalk`). Underground or without signal, the step moves on only when the person presses I'm off, next, which shows Undo for 5 seconds; above ground the guide may move it from the phone's position. With no signal show the Offline chip, the last known position with its age, and say that alerts need signal (`v4-TripOffline`). Delete the snapshot when the trip ends (Made it or End trip) or 24 hours after Start. Store a snapshot only for a route Mampir works out itself (OpenTripPlanner on GTFS, with Mampir's own fare and exit tables): Google's Routes API allows storing only place IDs, and coordinates for up to 30 days, so a Routes API trip keeps just those and needs signal.
- Balance check (after v1, `v4-DirectionsBalance`): work out the balance a route needs from its fares and a dated `gate_minimums` table in Mampir's own data (as of Dec 2026: MRT Rp14.000, LRT Jabodebek Rp10.000, KRL Rp5.000; TransJakarta and LRT Jakarta need the fare). The start balance is the largest of: the total fare, and for each gate, the fares paid before it plus that gate's minimum. Mampir can't read the card (Web NFC only reads NDEF tags), so the sheet says where to check instead. Fares carry an as-of date too: TransJakarta and LRT Jakarta change on 1 January 2027.
- Offline (after v1): the app shell comes from the service worker; Saved, lists, notes and the Paspor are read from IndexedDB first and refreshed when online. `v4-Offline` lists only what really opens offline in the build that ships it, so v1 shows the Needs signal list and Try again only.
- Location: never ask on page load. Only Show where I am (or Go) asks, and Mampir's own sheet (`v4-MapLocAsk`) comes before the browser's box. If the answer is no, the map keeps working and shows the Location off banner (`v4-MapLocDenied`); if `coords.accuracy` is over about 200 m, show the rough banner (`v4-MapLocRough`). Never store the position.
- Geoapify's free plan has a daily allowance and OpenFreeMap is a free shared server: wait for 3 letters and a pause before searching, cancel the request a new letter replaces, and show the search error line when one fails. Only the typed text and the map area go to them, never anything about the person.
- AI (after v1, the AI section: `v4-AddSpotAI` to `v4-AddSpotAIUnsure`): only a Supabase Edge Function `read-spot` calls the model, with the secret `ANTHROPIC_API_KEY` (never in the app or a `VITE_` variable). Model `claude-haiku-5-5`. Send only the caption or screenshot the person pasted. It returns JSON only: `name`, `area`, `category`, `confidence`, each null when unsure. The Geoapify search finds the real place; save only after the person picks a result. The AI never writes addresses, hours, fares, routes or reviews. 20 reads per person per day (count in a table, reset at 00:00 WIB), cache by link, and when the Settings AI switch is off hide the entry card and refuse in the function. Do not keep the pasted text or image after the read; say so in the Privacy Policy.
- Search: ask Geoapify inside Jabodetabek (`filter=rect:` from `JABODETABEK`), and show "Powered by Geoapify" with the results. When that finds nothing, make one more request without the filter: whatever it returns is outside, so show it greyed with its straight-line distance from Monas (worked out in the app) and a Google Maps link, never a save (`v4-SearchOutside`). If that finds nothing too, show `v4-SearchEmpty`.
- Editing: a spot's name is the user's own `label` (`v4-EditSpot`); editing it never changes `place_id`. Remove from Saved takes the spot out of every list, with Undo. Delete list (`v4-ListDelete`) asks first and keeps its spots in Saved.
- Export as CSV (`v4-ExportCSV`): UTF-8 with a byte order mark (so Excel shows emoji right), a header row and fields quoted per RFC 4180. Columns `name, lists, note, been_there, saved_on, google_maps`; `lists` joins names with `;`, and `google_maps` is `https://www.google.com/maps/search/?api=1&query=<lat>,<lng>`. Bring your list must read the same file back. Share it with `navigator.share({ files })` when `navigator.canShare({ files })` is true, else download it.
- Updates: set vite-plugin-pwa to `registerType: 'prompt'` and use `useRegisterSW` from `virtual:pwa-register/react`; when `needRefresh` is true show the banner (`v4-UpdateReady`), and Reload calls `updateServiceWorker(true)`. Never reload on its own, so a trip in progress isn't cut off.
- Sign-in: email 6-digit code (60-second expiry) or Google. No passwords. Signing in and signing up are the same step.
- A guest can use map, search, spot and Go without a session. Only saving, lists, import and account screens need one.

## Commits

- Commits follow Commitizen with the conventional changelog adapter (`cz-conventional-changelog`, set in `package.json`). People run `npm run commit` and answer its prompts.
- The prompts are interactive, so when you commit, write the same format straight into `git commit -m`: `type(scope): subject`, for example `feat(map): ask for location before the browser box` or `fix(trip): stop the guide when the screen closes`.
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Scope is the part of the app (`map`, `trip`, `saved`, `paspor`, `rides`, `auth`, `i18n`, `pwa`, `db`). Subject: imperative, starts lowercase, no full stop, whole header under 100 characters.
- Add a body after a blank line when the why isn't obvious. A breaking change gets a `BREAKING CHANGE:` footer.
- One logical change per commit. Commit only when I ask, and never commit `.env.local` or any key.
- Never add a `Co-Authored-By` trailer, a "Generated with Claude Code" line or any other attribution to commits or pull request descriptions. `.claude/settings.json` turns Claude Code's own attribution off too (`attribution` with empty `commit` and `pr`, and `sessionUrl` false); keep it that way.

## Before you finish a task

1. `npm run build` passes and `npx oxlint` shows no new warnings.
2. New strings exist in both `en` and `id`.
3. Tell me what to test on the phone, and anything I must set up by hand (keys, dashboard settings).
