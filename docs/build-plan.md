# Mampir: MVP build plan (snapshot, 16 Dec 2026)

The live version is the Claude Doc "Mampir: MVP build plan". This file is a copy for coding sessions; when they differ, the Claude Doc wins.

**Changed 17 Dec 2026, newer than the Claude Doc:** the map and place search use OpenStreetMap (MapLibre, OpenFreeMap, Photon) instead of Google Maps Platform, so there is no Maps key, card or bill. Go still opens Google Maps through a plain link. The trade: some Jakarta cafes are missing from search.


Dec 14, 2026 · @gi

## v1 scope

v1 covers what a guest needs to find a spot and what an account needs to keep it. In-app routes, fares and the trip guide come after v1, because they are the hardest part to build and depend on paid or self-hosted routing.

| Area | In v1 | After v1 |
| --- | --- | --- |
| Find | Welcome, map, place search, spot page, nearest station with walking time | Line names on station chips |
| Get there | "Go" opens Google Maps with transit directions | In-app routes, fares, trip guide, last-train and delay alerts |
| Account | Sign in with Google or a 6-digit email code, sign out, delete account |  |
| Wishlist | Save, lists, notes, remove, import from a Google Sheets link, a CSV file or a batch of links, export as CSV | Share a list, add from a TikTok link |
| Paspor | A sticker for each spot marked I've been here, one page per area, drag, rotate and peel | Vehicle stickers from trips, sharing the page as an image |
| Rides | Rides to try: eight chosen rides, each with what's special, what you'll see, the fleet and its sources; Ridden it puts a stamp on the Paspor's Rides page, with undo; a stamp can be removed or shared, and a ride page warns when its route changes | More rides, ride photos from users, checking a ride against live location |
| Station stamps | A list of the stations with real rubber stamps (4 MRT Jakarta, 6 LRT Jakarta, KAI's Jatinegara); each row opens the station's spot page, and I've been here marks it collected | Stamp on a photo, secret stamps during events, checking a ride against live location |
| App | EN/ID, Add to Home Screen prompt | Web push notifications, offline mode |

The test for v1: a friend opens the link, finds Kopi Sore, saves it, and finds it again on another phone.

## Stack and setup

Build v1 with React, Vite and TypeScript on Vercel, Supabase for accounts and data, and OpenStreetMap for the map and place search. Each has a free allowance that covers a personal-scale v1.

| Layer | Choice | Free allowance | Why |
| --- | --- | --- | --- |
| App | React + Vite + TypeScript, with vite-plugin-pwa | Free | The plugin builds the web app manifest and service worker ([vite-plugin-pwa](https://github.com/vite-pwa/vite-plugin-pwa)) |
| Hosting | Vercel | Free plan | Same setup as Sahamath |
| Accounts and data | Supabase: Postgres, Auth, Edge Functions | 50,000 monthly active users, 500 MB database; paused after 1 week without activity ([pricing](https://supabase.com/pricing)) | Sign-in, database and access rules in one place |
| Sign-in email | Resend or Brevo as custom SMTP | Free tiers | Required for the 6-digit code (see Sign-in) |
| Map and search | MapLibre with [OpenFreeMap](https://openfreemap.org) tiles, [Photon](https://photon.komoot.io) for search | Free, no key or card; shared servers with no uptime promise | No bill to watch; weaker on small and new cafes than Google |

Google's terms forbid showing Places API results on a non-Google map ([service terms](https://cloud.google.com/maps-platform/terms/maps-service-terms), section 14.2), so the map and the search both come from OpenStreetMap. Its licence asks for a visible credit on the map.

Nearest station, to decide in week 2: the Google calls this relied on are gone. Proposal: keep Mampir's own list of MRT, LRT and KRL stations and TJ stops, exported once from OpenStreetMap, pick the closest, and estimate the walking time from the straight-line distance (shown as "about").

Setup order:

1. Create the project with `npm create vite@latest mampir -- --template react-ts`, push it to GitHub, connect it to Vercel.
2. Create a Supabase project in the region closest to Jakarta and copy its URL and anon key into `.env`.
3. Nothing to set up for the map and search: they need no key.
4. Register the Mampir domain and add it to Resend or Brevo as the sending domain, set SPF, DKIM and DMARC, then paste its SMTP details into Supabase.
5. Add vite-plugin-pwa with the app name, 192 and 512 px icons and `display: standalone`.

## Data model

Seven tables owned by one user, each locked with Row Level Security so a person can only read and change their own rows, plus two shared lists, rides and stamp\_spots, that everyone can read and only you can write. Guests have no rows of their own.

| Table | Holds | Main columns | Who can read and write |
| --- | --- | --- | --- |
| profiles | One row per account | id (same as the auth user), display\_name, lang | The owner |
| spots | Each saved spot | id, user\_id, place\_id, label, note, lat, lng, coords\_at, visited\_at, station\_place\_id, station\_name, station\_mode, walk\_min | The owner |
| lists | Lists such as Weekend or Kuliah things | id, user\_id, name, position | The owner |
| list\_spots | Which spot sits in which list | list\_id, spot\_id, position | The owner of the list |
| imports | One import run: a sheet link, a CSV file or a batch of links | id, user\_id, source, sheet\_url, status, rows\_total, rows\_matched | The owner |
| stickers | Each sticker in the Paspor | id, user\_id, spot\_id, area\_place\_id, kind, x, y, rot, holo, placed, created\_at | The owner |
| rides | The rides to try, written by you | id, slug, mode, line, name\_en, name\_id, content (EN and ID text for what's special, what you'll see and the fleet), fare\_text, photo\_url, photo\_credit, photo\_license, photo\_link, sources, checked\_on, position, stamp\_shape, notice\_level, notice\_en, notice\_id, notice\_source, notice\_until | Everyone reads; only you write, from the Supabase dashboard |
| ride\_stamps | Each ride someone marked Ridden it | id, user\_id, ride\_id, ridden\_at, x, y, rot | The owner |
| stamp\_spots | Stations with real rubber stamps, written by you | id, place\_id, operator, motif\_en, motif\_id, how\_en, how\_id, sources, checked\_on, position | Everyone reads; only you write, from the Supabase dashboard |

Every `user_id` points at `auth.users` with `on delete cascade`, so deleting an account removes all its rows in one step.

The same policy pattern covers each owned table:

```sql
alter table spots enable row level security;

create policy "owner only" on spots
  for all
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
```

OpenStreetMap data may be stored, so `spots` keeps the coordinates for good. `place_id` is `osm:` plus the OSM type and number, such as `osm:N123`. The `coords_at` column stays but needs no 30-day refresh. The spot's name is the user's own editable `label`.

rides and stamp\_spots are the exceptions to that pattern: one policy each lets anyone, guests included, select from them, and neither has an insert, update or delete policy, so only the dashboard can change them. A collected station stamp is the user's own spot for that station with visited\_at set, so it needs no table of its own.

## Sign-in

Signing in and signing up are the same step: Google, or a 6-digit code sent by email. Both create the account the first time, so there is no password and nothing to reset.

Email code with Supabase Auth ([guide](https://supabase.com/docs/guides/auth/auth-email-passwordless)):

1. Call `supabase.auth.signInWithOtp({ email })`. It creates the user if the email is new.
2. The user types the code; call `supabase.auth.verifyOtp({ email, token, type: 'email' })`.
3. Put `{{ .Token }}` in both the "Magic link or OTP" and "Confirm sign up" templates and remove the link, or people can still sign in by tapping it.
4. By default a code can be requested once every 60 seconds and lasts 1 hour; set Email OTP expiration to 60 seconds, the same as the wait before a new code.
5. Give the code field `autocomplete="one-time-code"` and `inputmode="numeric"` so the keyboard can offer the code.

Custom SMTP is required, not optional. Since 3 June 2026, new free projects on Supabase's built-in email cannot edit their templates ([changelog](https://supabase.com/changelog/46599-changes-to-email-template-customisation-on-free-tier)), and the built-in email only reaches your own team's addresses at 2 messages an hour ([SMTP guide](https://supabase.com/docs/guides/auth/auth-smtp)). With custom SMTP the dashboard limit rises to 30 emails an hour, adjustable under Authentication > Rate Limits.

Google: render Google's own Sign in with Google button and pass the token it returns to `supabase.auth.signInWithIdToken({ provider: 'google', token })` ([guide](https://supabase.com/docs/guides/auth/social-login/auth-google)). This avoids a full-page redirect. On iPhone Home Screen apps, Google sign-in has a long record of opening in Safari and not returning ([Apple forum report](https://developer.apple.com/forums/thread/100407)), so test it on a real iPhone; if it fails there, show only the email code when the app runs from the Home Screen.

Guest-first rules:

- Map, search, spot pages and "Go" need no session.
- A guest who taps Save: keep the `place_id` in `sessionStorage`, open the sign-in sheet, and after sign-in insert the spot and show the "saved" toast.
- On iPhone, Safari and the Home Screen app keep separate storage, so a person signs in once in each.
- Sign out calls `supabase.auth.signOut()`.
- Delete account runs in a Supabase Edge Function that calls `auth.admin.deleteUser` with the service role key; the cascade removes every row. The service role key never goes into the app.
- The code screen's button reads "Sign in and save" only while a save is waiting; when sign-in starts from Profile, it reads "Sign in".

## Business flow, end to end

Mampir v1 is a free web app for a portfolio and for friends (about 100 people), so it runs on free plans and earns nothing. It is one website with two layouts: the phone layout under 1024 px, which people can add to their Home Screen, and the laptop layout from 1024 px up (Laptop L1 to L4).

**The loop**

1. **Arrive** from a spot link a friend shared (More #61, #62), or by opening Mampir.
2. **Look as a guest:** search, the map and spot pages work with no account (v4 #1, #4, More #10, #44).
3. **Go** opens Google Maps with public transport directions.
4. **Save** asks to sign in once, with Google or a 6-digit email code that lasts 1 minute; the spot is saved right after (More #34 to #36).
5. **Bring the old list** from a Google Sheets link, a CSV or a batch of links, up to 200 rows a day (More #6, #46, #47, #58).
6. **Been there:** the switch on a spot adds a sticker, and the Paspor holds the pages (More #54, #51 to #53, #55).
7. Ride one of the rides to try and tap Ridden it to get its stamp (Rides R1 to R4).
8. **Share** the spot link, which brings the next person in at step 1.

**When things go sideways**

| Situation | What Mampir does | Boards |
| --- | --- | --- |
| A guest taps Save | The sign-in sheet opens; the spot saves right after sign-in | More #34, #36 |
| Google and an email code use the same address | Supabase links them to one account by itself ([identity linking](https://supabase.com/docs/guides/auth/auth-identity-linking)) | None |
| More than 200 import rows in a day | The first 200 come in, the rest wait; importing again skips spots already saved | More #58 |
| The search server is busy or down | Search says it isn't working right now; saved spots and Go still work | More #59, reworded: there is no daily quota |
| A saved spot closes for good | OpenStreetMap has no reliable "closed" signal, so this state waits until there is a source for it | More #60, parked |
| Someone wants their data out or gone | Export as CSV, or Delete account, which removes every row | More #45, #41 |
| A wrong stop or a bug | Send feedback in Profile opens an email to halo@\[DOMAIN\] with the app version | More #45, #39 |

**Data and law**

- Privacy Policy and Terms (More #56, #57) open from both Profiles and the sign-in sheet. Indonesia's Personal Data Protection Law (UU No. 27 of 2022) has applied in full since 17 October 2024; have someone who knows the law read both pages before launch.
- The Terms and Privacy pages name OpenStreetMap, OpenFreeMap and Photon as the sources of the map and search, and say that typed searches go to Photon.
- Place data shown without a map (Spot, Saved, a list, Search) carries an OpenStreetMap credit instead of the Google one on the boards. There are no place photos from Google.
- Supabase Free has no automatic backups ([backups](https://supabase.com/docs/guides/platform/backups)): run `supabase db dump` once a week and keep the file off-site, for example in a private repository.
- Ride photos: only Wikimedia Commons photos with a CC licence, photos the owner allowed in writing, or your own, each with the photographer, licence and link under it. Indonesia's Copyright Law (UU No. 28 of 2014) needs the owner's permission to copy or publish a photo; a credit alone is not permission.

**Running it without an admin panel**

- Supabase dashboard: Table Editor, the Authentication user list (to help with deletes) and Logs.
- A saved SQL snippet with weekly counts only: new accounts, spots saved, imports and failed rows, stickers placed. Nobody's lists are read.
- Resend logs for sign-in emails, Vercel for deploys and errors.
- Two-step verification on GitHub, Google, Supabase and Vercel.
- The rides list and the station stamps live in the rides and stamp\_spots tables: edit them in the Table Editor, and every three months re-check each row and update its checked month.

## Screens in v1

v1 builds 61 phone boards and 4 laptop boards; the route, fare and trip-guide screens wait. Spot and Profile have their own v1 boards (More #44 and #45), already cut down to what v1 needs. Board numbers keep their names ("v4" for the first hi-fi page, "More" for the More screens, "Rides" for rides and stamps, "L" for laptop); since 16 December the canvas has one page, V4, with every board grouped by part of the app and the earlier versions and notes at the bottom, and the clickable prototype (Mampir prototype artifact) runs the same screens on a phone.

| Part | Screens and boards | v1 change from the design |
| --- | --- | --- |
| Start | Welcome (v4 #1), Add to Home Screen (v4 #2), New version ready (More #70) | None |
| Find | Map (v4 #4), Search (More #10) with nothing found (More #68) and only far-away places (More #69), Spot v1 (More #44), Location off (More #18, without its Set your start row until routes ship), the map's location states and list filter (Map and your location section), Offline (More #16) | Build Spot from its v1 board: the nearest stop with its walking time, and a "Go" button that opens Google Maps transit directions in place of the route card, plus an I've been here switch that adds the spot's sticker to the Paspor; it flips in place and a toast offers Open and Undo (More #54) |
| Sign in | Sign in sheet (More #34), Email with a typo (More #43), Sending (More #48), Code (More #35), Wrong code (More #40), Expired code (More #42), Saved after sign-in (More #36) | None |
| Wishlist | Saved for guests (More #37), Saved (v4 #3), Empty (More #8), Add to wishlist (v4 #5), List (More #9), Saved with Undo (More #25), Removed with Undo (More #26), Edit spot (More #63), Edit list (More #64), Delete list (More #65) | The + on Saved opens Search, since adding by link comes after v1; lists sort by Closest or Newest |
| Import | Bring your list (More #6), a CSV file (More #46), a batch of links (More #47), Importing (More #24), Check the import (More #7), Import failed (More #20), Export your spots (More #66), the file is ready (More #67) | Bring your list starts with the sheet link; a CSV file and a batch of links run through the same Importing and Check screens, and Importing's title names the source: the sheet, the file or the number of links |
| Account | Profile v1 (More #45), Profile for guests (More #39), Delete account (More #41) | Build Profile from its v1 board: language and account settings only, plus the Paspor card; trip and notification settings wait |
| Paspor | Paspor (More #51), new sticker in hand (More #52), sticker picked (More #53), first visit (More #55) | Opens from Open in the toast after I've been here (More #54) and from the Paspor card on Profile v1, which shows a new account the empty first page; stickers come from spot kinds only, since vehicle stickers need the trip guide |
| Rides | Rides to try (Rides R1), a ride (R2), new stamp (R3), the Paspor's Rides page (R4) | Saved and Paspor each get a Spots \| Rides switch; v1 lists all eight rides (KRL Jalur Pelangi and LRT Jakarta added on 15 December), so a ride needs no separate save; Ridden it works on trust, like I've been here; since 16 December every v1 board uses the Y2 look (soft buttons, the spot photo in a window, monospace section labels, the dotted lime ground on Welcome, Add to Home Screen, the empty wishlist and the Paspor's first page), and its pieces live in the Mampir design system: Window, Burst, Tag, Sparkle, the kicker style and the shadow tokens |
| Stamps | The stamp sheet (Rides R5, a spec, not a screen), real stamps at stations (R6) | Eki-style stamps built like real station stamps: a round frame with a local pattern, a detailed scene drawn from photos of the ride, a name plate and the first ride's date, in the mode's ink (TJ blue, MRT black, LRT indigo, KRL red); R6 opens from the Paspor's Rides page |
| Legal and help | Privacy Policy (More #56), Terms (More #57) | Plain-language pages linked from both Profiles and the sign-in sheet; Profile also gets Send feedback |
| Limits and edge cases | Import limit (More #58), Search limit (More #59), Spot closed for good (More #60) | 200 import rows a day; Search says when it is not working; OpenStreetMap credit on Spot, Saved, lists and Search |
| Sharing | Spot from a shared link (More #61), link preview (More #62) | \[DOMAIN\]/s/\<slug> opens for guests; a 1200 x 630 preview image per spot |
| Laptop | Welcome, Saved with the map, a spot open, Paspor (Laptop L1 to L4) | From 1024 px: top bar, a 420 px panel beside the map, sheets as centred dialogs, full pages in a 560 px column |

The "Go" button uses a Google Maps URL, which needs no API key: `https://www.google.com/maps/dir/?api=1&destination=<lat>,<lng>&travelmode=transit` ([Maps URLs](https://developers.google.com/maps/documentation/urls/get-started)).

Pushed screens put a thin back arrow on the same line as the screen name, with no circle; swiping from the left edge goes back too, which iPhone supports in Home Screen apps. Only controls over a photo or the map, and a sheet's close, keep round buttons. The design system's NavBar draws this.

After v1: the full Spot (v4 #6) and Profile (More #15), Add a spot by link (More #1, #31), routes (More #2, #22, #23, #32, #33), directions (v4 #7, #7b), fares (v4 #8), the trip and its guide (v4 #9, More #27 to #30, #38), and the alert screens.

## Week-by-week plan

v1 takes about eleven weeks: four two-week phases, a week for the Paspor, a week for rides and stamps, and a week for the laptop layout and the edge cases, and each phase ends at a check you can do on a real phone.

*Diagram: Eight weeks to v1, with a phone test every two weeks (v1 plan · 4 phases, 4 gates)*

The weeks assume part-time work alongside the internship. If a gate fails, fix it before starting the next phase: sign-in on the iPhone (week 4) is the one most likely to need extra time.

Nearest station and walking time joined v1 after the round 7 critique. Build them together with saving, since both run when a spot is saved.

### Before week 1: what only you can do

Accounts, billing and keys are yours to create: Claude Code cannot sign up or pay for you. Plan about two hours, plus a few hours for DNS to spread.

- [ ] **GitHub:** create the private repository `mampir`; Vercel deploys from it.
- [ ] **Domain:** register the Mampir domain (for example mampir.id) at a PANDI registrar. PANDI dropped the ID-upload rule for .id in 2017, but some registrars still ask for a KTP, so keep one ready. Point its DNS at Vercel.
- [ ] **Vercel:** sign in with GitHub on the free Hobby plan. Hobby is for personal, non-commercial use only ([fair use](https://vercel.com/docs/limits/fair-use-guidelines)), so move to Pro before Mampir earns money.
- [ ] **Supabase:** create the project in Southeast Asia (Singapore), the nearest region to Jakarta ([regions](https://supabase.com/docs/guides/platform/regions)); a region can't be changed later. Keep the database password in a password manager. Free projects pause after a week of low activity and the free plan allows two active projects ([pausing](https://supabase.com/docs/guides/platform/free-project-pausing)).
- [ ] **Google Cloud:** create a project for Google sign-in only. No billing account and no Maps APIs.
- [ ] **Google sign-in:** in Google Auth Platform pick External. While it is in Testing, only listed test users (up to 100) can sign in and their sign-in lasts 7 days ([audience](https://support.google.com/cloud/answer/15549945)). With only openid, email and profile, publish it to In production; the app name and logo show on the consent screen only after Google verifies the brand.
- [ ] **Email:** create a Resend account (free: 100 emails a day, 3,000 a month, one domain; [limits](https://resend.com/docs/knowledge-base/resend-sending-limits)), add the domain, publish its SPF, DKIM and DMARC records, then paste the SMTP details into Supabase Auth. Brevo's free plan allows 300 a day if you outgrow that ([Brevo](https://help.brevo.com/hc/en-us/articles/208580669)).
- [ ] **Secrets:** put `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local` (never committed) and in Vercel's environment variables. The Supabase service role key never goes into a `VITE_` variable or the app.

Week 1 can start when the domain opens the Vercel placeholder over https, the Supabase project answers from Singapore, and the map loads on localhost.

### Week by week

Each week ends with one check on your own phone. When you hand a week to Claude Code, give it that row and its boards; the next week starts only when the check passes. Board numbers keep their old names and all live on the canvas's one page, V4.

| Week | Build | Boards | Done when |
| --- | --- | --- | --- |
| 1 | Run the week-1 scaffold, deploy it to Vercel on the Mampir domain, fonts and tokens (light and dark, following the phone until Settings exists), tab bar, EN/ID switch, Welcome and Add to Home Screen, the New version ready banner (vite-plugin-pwa in prompt mode) | v4 #1, #2; More #70 | The link opens on your iPhone, installs to the Home Screen and opens full screen in both languages |
| 2 | Map, place search, Spot page with the nearest stop and walk time, the Go link, the location ask (Mampir's sheet before the phone's box) with Finding you, You are here, the off and rough banners and the Weekend filter, Location off and Offline, and search that finds nothing or only places outside Jabodetabek | v4 #4; More #10, #44, #18, #16, #68, #69; Map and your location (all but Set your start and Routes from your pin) | Gate 1: as a guest you find Kopi Sore, see its nearest stop and walk time, and Go opens Google Maps with transit |
| 3 | Sending domain in Resend or Brevo (SPF, DKIM, DMARC), Supabase email code with a 60-second expiry and code-only templates, the sign-in sheet and the code screens | More #34, #43, #48, #35, #40, #42 | A code reaches your Gmail inbox, not spam, and a wrong code and an expired code each show their own screen |
| 4 | Google sign-in, the five tables with RLS, a guest's save kept through sign-in, station and walk time stored on save | More #36, #37 | Gate 2: on a Home Screen iPhone you sign in, save Kopi Sore, close the app, and it is still saved |
| 5 | Saved, the empty state, the add-to-wishlist sheet, lists, notes, edit a spot, edit and delete a list, remove with Undo, sort by Closest or Newest | v4 #3, #5; More #8, #9, #25, #26, #63 to #65 | You make Weekend, add three spots, remove one, undo it, and the order is right |
| 6 | Bring your list from a sheet link, a CSV file or a batch of links (the sheet is fetched in an Edge Function), matching rows with Photon (a Google Maps link is matched by the name or coordinates inside it), the check screen, the failure screen, export as CSV through the phone's share sheet | More #6, #46, #47, #24, #7, #20, #66, #67 | Gate 3: Kuliah things (the Place To Go tab) is in, rows that need a tap get fixed, and the CSV export opens in Sheets |
| 7 | Profile and Settings (appearance, language, your data, about and account; the other switches arrive with their features), the signed-out profile, sign out, Delete account as an Edge Function, then an EN/ID and error-state pass over every v1 screen with 44 px tap targets | More #45, #39, #41 | A deleted test account leaves no rows, and every screen reads right in Indonesian |
| 8 | Paspor: the stickers table, a sticker on I've been here, one page per nearest station, drag, rotate and peel with pointer events, saved positions, holo every 10th spot | More #51 to #55 | You mark three spots as been there, place their stickers, close the app, and they stay where you put them |
| 9 | Rides to try: the rides table seeded with eight rides (text, sources, checked month, credited photos), the Spots \| Rides switch on Saved, one ride page template filled for all eight rides (Open Top Tour still needs a photo), Ridden it with its stamp (undo, remove, the sign-in sheet for guests), the Paspor's Rides page, route notices, the stamp share card, the stamp\_spots table and its list (R6) | Rides R1 to R4 | You mark Jalur Langit as ridden, its stamp lands on the Rides page and stays after you close the app, and every ride page shows its sources and photo credit |
| 10 | Laptop layout (top bar, the panel beside the map, dialogs, centred pages), then Privacy and Terms, OpenStreetMap credit, the import and search limits, closed spots, Send feedback and shared-spot links with their preview image | Laptop L1 to L4, More #56 to #62 | Mampir works in a laptop browser at 1280 px, a shared link opens as a guest on a friend's phone, and Privacy and Terms open from Profile |
| 11 | Test with friends, fix what they trip on, check the budget alerts and the Supabase pause, launch | All 51 | Gate 4: a friend saves a spot and finds it again on another phone; count how often testers hit the expired code |

## After v1: routes and the trip guide

**Needs a rethink after the move to OpenStreetMap:** Routes API results must sit on a Google map, so the self-hosted OpenTripPlanner option below is now the likely one. The earlier plan was: start in-app routes with Google's Routes API in transit mode, because Google Maps already carries TransJakarta ([since 2016](https://blog.google/topics/google-asia/all-aboard-now-jakarta-commuters-wi)), MRT Jakarta ([since opening day, 2019](https://coconuts.co/jakarta/news/google-maps-adds-support-jakartas-mrt-first-day-commercial-operations)) and real-time KRL ([2025](https://www.goodnewsfromindonesia.id/2025/03/07/sambut-arus-mudik-google-maps-bisa-lacak-krl-dan-kereta-jarak-jauh-secara-real-time)). Make one test call from Jakarta before building on it, since the app and the API do not always carry the same transit data.

| Need | Option | Cost or effort | Watch out for |
| --- | --- | --- | --- |
| Routes and times | Routes API, `travelMode: "TRANSIT"` ([guide](https://developers.google.com/maps/documentation/routes/transit-route)) | Compute Routes Essentials: 10,000 free a month, then $5 per 1,000; Pro: 5,000 free, then $10 per 1,000 ([pricing](https://developers.google.com/maps/billing-and-pricing/pricing)) | The pricing page does not say which tier a transit route bills as; results must sit on a Google map (service terms, section 19.2) |
| Routes, self-hosted | OpenTripPlanner on GTFS data | A server of its own; TransJakarta publishes a schedule-only GTFS feed with 241 bus routes, last updated 21 Nov 2026 ([Mobility Database](https://mobilitydatabase.org/feeds/gtfs/mdb-1909)) | No licence is stated, and no live (GTFS-Realtime) feed is listed for TransJakarta, MRT, LRT or KRL; a project in itself |
| Fares | Mampir's own fare table for the JakLingko integrated fare | Free | Kept current by hand from operator pages |
| Trip guide | The chosen route's steps, plus live position while the app is open | Free | Location in a web app is unreliable once the phone is locked; test on an iPhone Home Screen app early |
| Trip saved on the phone | At Start, the chosen route goes into IndexedDB as one snapshot (steps, stations, exits, fares); I'm off, next moves the step, with Undo (More #71 to #73) | Free | Only for routes Mampir works out itself: the Routes API policy allows storing place IDs, and coordinates for up to 30 days, not the directions ([policy](https://developers.google.com/maps/documentation/routes/policies)) |
| Offline mode | Service worker for the app shell; Saved, lists, notes and the Paspor read from IndexedDB first | Free | The Offline screen (More #16) lists only what really opens offline, so v1 shows the Needs signal list and Try again |
| Enough on your card? | Works out the start balance from the route's fares and each gate's minimum (More #74) | Free | Mampir can't read the card; keep the minimums dated (MRT Rp14.000, LRT Jabodebek Rp10.000, KRL Rp5.000 as of Dec 2026) |
| "One stop before" alert | Web push sent by a Supabase Edge Function at the planned time, not from live position | Free tier | On iPhone, push works only from the Home Screen app (board More #38) |
| Add from a caption or screenshot (AI) | Claude Haiku 5.5 in a Supabase Edge Function reads the name, area and type; Photon finds the place; the person picks it (AI section on the canvas) | Haiku 5.5: $0.10 in and $0.50 out per million tokens, roughly $0.3 per 1,000 reads | The AI never gives addresses, hours, fares or routes; 20 reads a day per person. Captions without a name fail; keep the "link not readable" screen (More #31) |

Live vehicle positions are not on offer: no public API or GTFS-Realtime feed turned up for TransJakarta, MRT, LRT or KRL ([Mobility Database](https://mobilitydatabase.org/feeds/gtfs/mdb-1909)). The trip guide therefore follows the phone's own location and the route's schedule. TransJakarta's live bus positions do show in Google Maps (since July 2024) and in the TJ: Transjakarta app, so the route guide links to Google Maps transit directions for the wait at the halte.

## Risks and open questions

The two risks most likely to hurt v1 are Google sign-in inside the iPhone Home Screen app and auth emails landing in spam; both are cheap to test in the first three weeks.

| Risk | What happens | What to do |
| --- | --- | --- |
| Google sign-in on the iPhone Home Screen app | Sign-in opens in Safari and never comes back | Test on a real iPhone in week 3; fall back to the email code there |
| Auth email in spam or not sent | People never get the code | Custom SMTP with SPF, DKIM and DMARC; keep the spam hint on the code screen |
| Places missing from OpenStreetMap | People search a cafe and don't find it | Test with 20 spots from your own sheet in week 2; add a way to drop a pin by hand if too many are missing |
| Location in iPhone Home Screen apps | A developer reported iOS 26 denying location to a Home Screen app ([Apple forum](https://developer.apple.com/forums/thread/804381)) | Test early; the Location off screen (More #18) covers the failure |
| Supabase free project pauses | The app stops after 1 week without activity; it can be restored within 90 days ([guide](https://supabase.com/docs/guides/platform/free-project-pausing)) | Fine while building; move to Pro ($25 a month) once real users depend on it |
| Photon or OpenFreeMap slow or down | Search or the map stops | Both can be self-hosted; saved spots keep working because their data is in Supabase |
| Nearest station | Straight-line distance ignores rivers, rails and toll roads, so a spot can get a stop that is close on the map but not a sensible walk | Run 20 spots from your own sheet early and fix the type-to-chip mapping before building the lists on it |
| Dragging stickers on iPhone | A drag scrolls the page instead, or the sticker stops following the finger in the Home Screen app | Pointer events with touch-action: none on the page and pointer capture on the sticker; test on the iPhone in week 8 |
| Ride facts and photos | Routes, fares and bus tours change; a photo used without permission can be taken down or bring a claim | Each ride page shows its sources and the month it was checked; re-check every three months; use Commons CC photos, photos allowed in writing, or your own |

Decisions:

- Domain: Mampir's own domain, for the app and for sign-in emails.
- Google Sheets import: from a link shared as "anyone with the link".
- Code expiry: 1 minute. Slow email and switching to the Mail app can use most of that minute, so count how often testers reach the expired-code screen in week 8 and raise the expiry if it is often.
- Nearest station and walking time: in v1.
- Import: a Google Sheets link, a CSV file or a batch of links, all in v1.
- Export as CSV: in v1, so the copy offered before deleting an account works.
- Paspor: in v1, with stickers from I've been here; vehicle stickers and sharing the page come after v1.
- Web first, two layouts in v1: the phone layout with Add to Home Screen, and a laptop layout from 1024 px.
- Goal for v1: a portfolio piece used by friends, on free plans; no admin panel, the Supabase dashboard and weekly counts instead.
- Rides to try: in v1, six chosen rides with a stamp each; photos only from Wikimedia Commons (CC), with the owner's written permission, or your own, credited under the photo.
- Look: the Y2 direction (early-2000s windows, pixel sparkles, starbursts, soft ink buttons) on top of lime and ink. Every board uses it since 16 December, and its pieces (Window, Burst, Tag, Sparkle, the kicker style, soft buttons, the dotted ground) are in the Mampir design system. The slogan is "Don't just save it." / "Jangan cuma di-save."
- Stamps: eki style, built the way the station stamps at MRT Jakarta and in Japan are (round frame with a local pattern, a detailed scene, a name plate), one scene per ride, ink by mode; plus a v1 list of stations with real rubber stamps, checked every three months.
