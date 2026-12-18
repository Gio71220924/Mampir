<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/mampir-lockup-horizontal-dark-bg.svg">
    <img src="public/brand/mampir-lockup-horizontal-light-bg.svg" width="280" alt="Mampir">
  </picture>
</p>

# Mampir

A Jakarta places wishlist with the MRT, LRT, KRL or TJ ride to every spot. Installable web app (PWA).

Live: https://mampir-zeta.vercel.app (the Mampir domain comes later).

This is week 1 of the v1 plan: guests can open the map, search places in Greater Jakarta, open a spot and tap **Go** for Google Maps transit directions. Saving needs an account, which week 3 adds.

## What is here

| Path | What it is |
| --- | --- |
| `src/pages/` | Screens: Welcome, Map, Saved (guest), Profile (guest), Sign in (placeholder) |
| `src/components/PlaceSearch.tsx` | Search box with OpenStreetMap suggestions |
| `src/lib/search.ts` | The search request to Geoapify |
| `src/components/SpotSheet.tsx` | The spot card with Save and Go |
| `src/lib/spots.ts` | The `Spot` type, Jakarta bounds, the Google Maps directions link |
| `src/lib/supabase.ts` | The Supabase client (used from week 3) |
| `src/i18n.tsx` | Every word in English and Bahasa Indonesia |
| `src/styles/tokens.css` | Colours, spacing and type from the Mampir design system |
| `supabase/migrations/0001_init.sql` | Tables and Row Level Security for v1 |
| `vite.config.ts` | Vite + the PWA plugin (manifest, icons, service worker) |
| `vercel.json` | Sends every path to the app, so refreshing `/map` works |
| `CLAUDE.md` | Instructions Claude Code reads at the start of every session |
| `.claude/settings.json` | Claude Code project settings: commits and pull requests without Claude attribution |
| `docs/build-plan.md` | The v1 plan: scope, decisions, weeks and gates |
| `design/` | Every screen of the final design as HTML (English and Indonesian copy), and the Mampir design system in `design/ds/` |
| `design/ds/README.md` | The brand guide: logo, colour, type, the Y2 look, components, voice and the iOS web app rules |

## Run it on your laptop

1. Install Node.js 22 or newer.
2. In this folder: `npm install`
3. Copy `.env.example` to `.env.local` and fill in the keys (next section).
4. `npm run dev`, then open the address it prints.
5. To try it on your phone on the same Wi-Fi: `npm run dev -- --host` and open the Network address.

The map works without any key; search needs `VITE_GEOAPIFY_KEY`.

## Commits

Run `npm run commit` instead of `git commit`. Commitizen asks for the type (feat, fix, docs and so on), the part of the app, and a short line, then writes the message in the conventional format, such as `feat(map): show where I am`. Claude Code writes the same format itself and adds no Co-Authored-By line.

## Accounts and keys (do these once)

### Map and search
No card needed. The map is MapLibre with OpenFreeMap tiles, and the search is Geoapify's free plan, both on OpenStreetMap data. Put the Geoapify key in `VITE_GEOAPIFY_KEY` and lock it to Mampir's domains in the Geoapify dashboard. Keep the OpenStreetMap credit on the map: its licence asks for it. **Go** opens Google Maps through a plain link.

Both are free shared services with no uptime promise. A missing place can be added at [openstreetmap.org](https://www.openstreetmap.org).

### Supabase
1. Create a project in the region closest to Jakarta.
2. Copy the Project URL and the publishable (anon) key into `.env.local`.
3. Open **SQL Editor**, paste `supabase/migrations/0001_init.sql`, run it once.
4. Never put the service role (secret) key in this app or in `.env.local`.

Free projects pause after a week without activity; open the dashboard and resume it if that happens.

### Domain and email (needed in week 3)
1. Buy the Mampir domain.
2. In Resend or Brevo, add it as a sending domain and set the SPF, DKIM and DMARC records they give you.
3. In Supabase > Authentication > SMTP Settings, turn on custom SMTP with those details.
4. In Supabase > Authentication > Email Templates, put `{{ .Token }}` in **Magic link or OTP** and **Confirm sign up**, and remove the link.
5. Set **Email OTP expiration** to `60` seconds.

## Deploy to Vercel

1. Push this folder to a GitHub repository (`.env.local` is ignored by git; keep it that way).
2. In Vercel, import the repository. Framework: Vite. Build command `npm run build`, output `dist`.
3. Add the same `VITE_...` variables under Project Settings > Environment Variables, for Production and Preview. Skip the Supabase integration Vercel offers: it adds secret keys the app must not have.
4. Add the Mampir domain under Project Settings > Domains.

Every push to `main` deploys by itself. `VITE_` variables are baked in when the app is built, so after changing one, redeploy (or push) before it takes effect.

## Check on an iPhone

1. Open the Vercel address in Safari.
2. Share > Add to Home Screen.
3. Open Mampir from the Home Screen: it should open full screen with the lime icon.

Week 1 is done when a guest can find Kopi Sore (or any spot) on the phone and tap Go.

## See the design working

Open the **Mampir prototype** (https://claude.ai/artifact/26Ke87iN8mkK3d2eEJWVBq, private to you until you share it): every screen of the final version, linked like the real app, in English and Bahasa Indonesia. On a laptop it sits beside a list of all screens and can switch to the laptop layout.

## Next weeks

See the build plan doc: week 2 polishes map and search, weeks 3 and 4 add sign-in and saving (`src/pages/SignIn.tsx` lists the calls), weeks 5 and 6 lists and the Google Sheets import, then the Paspor, rides and stamps, and the laptop layout with the edge cases, as the build plan lays out week by week.
