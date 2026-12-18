# Mampir design system

The brand guide from the Mampir design system page in Claude, copied on 18 Dec 2026. The logo, app icon and sticker files named below live on that page and aren't in this repo yet. In this repo the tokens are `tokens.css`, the components `bundle.js` and `bundle.css` (props in `components.d.ts`), and the app's own copy of the tokens is `src/styles/tokens.css`.

Mampir is a personal place-discovery and wishlist app for Jakarta. You save the places you want to go, and it shows how to get there by public transport: MRT, LRT, KRL and TransJakarta. It is made for young adults who go out by transit. The brand is quick, friendly and a little playful: a letter on the move, one bright stop ahead.

This guide covers the logo, colour, type, shape, voice, the app icons and the first interface components. The Logo and App icon cards hold the visual rules for the brand marks; the Logos and App icons asset groups hold every file.

## The logo

### What it is

The mark is a lowercase m leaning forward 8°, cut through its feet by a horizontal platform line. The line carries on past the m to a small pink dot that sits on it like a station on a transit map. The wordmark is mampir. in Space Grotesk Bold, ending in the same pink full stop. Both are drawn as outlines; never retype them.

### What it means

Mampir means to drop by. The m stands at the edge of the platform, already leaning toward the next stop. The line through its feet is the platform and the track. The pink dot is the stop: the place you are heading to, and the full stop at the end of the sentence. Stop, drop by, go on.

### Files

| File | Use it for |
| --- | --- |
| `mampir-lockup-horizontal-light-bg.svg` | The default. Headers, documents, the web app on light grounds. |
| `mampir-lockup-horizontal-dark-bg.svg` | The same on ink or other dark grounds: lime m and wordmark, pink stop. |
| `mampir-lockup-horizontal-mono-ink.svg`, `-mono-white.svg` | One-colour printing, photos, pink or lime grounds. |
| `mampir-mark.svg`, `-dark-bg.svg` | Where the name is already visible: avatars, app headers, stickers. |
| `mampir-mark-mono-ink.svg`, `-mono-white.svg` | One-colour versions of the mark. |
| `mampir-wordmark.svg` | Rare: when the mark already appears nearby. |
| App icons group | iOS icons, PWA maskable icons, favicons. Never rebuild them from the mark. |

### Using it, in short

- **Clear space:** keep one leg of the m (about a third of the mark's height) free on every side.
- **Minimum size:** 24 px tall for the mark or the lockup on screen. Below that the platform line fades: use the favicon files, which are drawn for 16 and 32 px.
- **Grounds:** colour versions on paper, white, ink and lime. On pink use one-colour ink, or the stop disappears into the ground.
- **Don't** stretch, rotate, recolour, outline, add shadows, glows or glass, move the stop, remove the platform line, or set the name in another typeface.

## Colour

Three brand colours, plus a warm paper and white for light grounds.

| Token | Hex | Role |
| --- | --- | --- |
| `lime` | #C6F24E | Brand ground: the app icon, hero panels, big fills behind ink. |
| `ink` | #141216 | Brand ink: the logo, text, the dark theme ground. |
| `pink` | #FF5FA8 | The stop. The dot, and small signals that mean a stop. |
| `paper` | #F7F6F2 | Light theme ground. |
| `white` | #FFFFFF | Raised cards in the light theme. |

**Y2 colours.** The Y2 look adds a few colours with one job each. None of them is a ground for a whole screen or a text colour.

| Token | Hex | Role |
| --- | --- | --- |
| `sky` | #BFE2FF | The window's title bar (with `sky-light` #E3F2FF above and `sky-deep` #8EC8FF below) and the blue route notice. Ink on it 13.8:1. |
| `card-paper` | #FBFAF6 | Paper of a ride stamp and a share card. |
| `notice-changed` | #FFE36E | Yellow route notice: the ride runs, but not as its page says. Ink on it 14.6:1. |
| `notice-stopped` | #FFC9C2 | Red route notice: the ride is not running. Ink on it 12.8:1. |
| `stamp-tj`, `stamp-mrt`, `stamp-lrt`, `stamp-krl` | #1F4FBF, #141216, #4338A0, #B8362C | Ride stamp inks by mode: TJ blue, MRT black, LRT indigo, KRL red. Stamps only. |

**Proportion.** Lime and ink lead. Pink stays small: a dot, a saved marker, the next station. If pink covers more than a few percent of a screen, it no longer reads as the stop.

**Text pairs that pass (WCAG 4.5:1).** Ink on paper 17.2:1, on white 18.6:1, on lime 14.4:1, on pink 6.6:1. Pink on ink 6.6:1. Lime on ink 14.4:1.

**Pairs that fail, never for text.** Pink on white 2.8:1, pink on paper 2.6:1, pink on lime 2.2:1, white on pink 2.8:1, lime on white 1.3:1. The pink stop on the lime app icon is a logo detail, not text, and is exempt; don't copy that pairing into the interface.

The semantic tokens (`surface`, `surface-raised`, `text`, `text-muted`, `line`, `on-lime`, `on-pink`) map these colours to a light and a dark theme. Build interfaces with the semantic tokens, not the raw hex.

**Dark theme.** Settings offers System (follows the phone), Light and Dark. In dark, the grounds swap and the brand colours stay:

| Token | Light | Dark | Role in dark |
| --- | --- | --- | --- |
| `paper` | #F7F6F2 | #141216 | Screen ground |
| `white` | #FFFFFF | #221F26 | Raised cards, fields, sheets |
| `ink` | #141216 | #F4F2EC | Text, outlines, icons |
| `text-muted` | #5C5A52 | #BDB9AE | Secondary text (9.5:1 on the ground) |
| `line` | #E7E4DC | #38353D | Dividers |
| `ink-card` | #141216 | #2B2831 | Ink panels, so they still read as a card (cream text 12.9:1) |

Lime, pink, the notice colours, sky and the paper of stamps and share cards are bright grounds: they keep the light tokens and ink text in both themes (`.on-bright`, `.paper-object`). A pressed or selected ink control turns cream in dark. Map pins, stamps and stickers never change. Lime on the dark ground is 14.4:1 and pink 6.6:1, so both can carry text there.

## Typography

One family: Space Grotesk, the typeface the wordmark is drawn from, at 400, 500 and 700. It is open source (SIL Open Font License), and the files are in `public/fonts/`.

- `display`, `title`, `heading` are Bold with slightly tight tracking, like the wordmark.
- `body` and `body-strong` carry running text; `label` and `caption` the small stuff.
- **Numbers.** A number in a card or a row (minutes, fares, counts) is `metric`, 28 px Bold, with its unit in `metric-unit` beside or under it, never at the number's size. `display` holds a number only at the one moment a flow builds to, like the stop to get off at. A number inside a sentence stays in the sentence's style.
- **Sample data.** Mock screens carry realistic samples (34 min, Rp15.500, 23.07), marked as samples once on the canvas. Brackets like [EXIT] only in small text.
- **Kicker.** Section labels ("Your lists", "Near a stop") and window titles are `kicker`: 12 px Bold monospace in capitals with 0.06em tracking. The monospace is the system's own (`--font-mono`), so it costs no download.

Write the name as Mampir in sentences. The lowercase mampir. with the pink full stop is the wordmark only.

## Shape and space

- **Round, not soft.** Corners come from `radius-sm`, `radius-md` and `radius-lg`; buttons and line chips use `radius-pill`, an echo of the stop dot.
- **A 4 px rhythm.** Spacing runs `space-1` (4) to `space-8` (32). Phone screens use `space-4` side margins.
- **Lines and dots.** The logo's language is a line with a stop on it. Use it for route steps and progress: a pill-capped line in `ink` or `text-muted`, with the current stop in `pink`.
- **Fewer boxes.** Lists sit on the page: a 2 px ink rule opens a section and `line` hairlines separate rows. Type carries the hierarchy: one big headline per screen, big numerals for minutes and fares, small uppercase labels for sections.
- **Neo-brutal accents.** A 2 px ink outline with a hard offset shadow (`shadow-hard`: 4 px right, 4 px down, no blur) marks what matters most: the window, the one hero card on a screen, the selected option, a sticker. An ink card takes a lime shadow. Never on list rows, and no longer on buttons (see Y2 look).
- **Lime as a highlighter.** Lime marks one thing per screen: a stroke behind a key phrase, or the selected card.
- **Flat otherwise.** Gradients and soft shadows only where the Y2 look puts them: the button's shine and `shadow-soft`, the window's sky title bar. Glass only on floating iOS controls (see Platform).

| Token | Value |
| --- | --- |
| `space-1` to `space-8` | 4, 8, 12, 16, 24, 32 px |
| `radius-sm`, `radius-md`, `radius-lg`, `radius-pill` | 8, 16, 28, 999 px |
| `radius-icon` | 22.37 % |
| `shadow-hard` | 4 px, 4 px, no blur |
| `shadow-hard-sm` | 2 px, 2 px, no blur |
| `shadow-soft` | 0, 6 px, 16 px blur, 18 % |

## Y2 look

Mampir dresses like an early-2000s flip phone screen: windows with a title bar, a dotted lime ground, starbursts and a pixel sparkle, on top of the same paper, lime, ink and pink. The pieces are small and each has one place. Working screens (Saved, Search, a spot, Profile) stay on paper and get one window and kicker labels; the extra pieces wait for the moments.

- **Buttons are soft.** Lime and ink pills keep their 2 px ink outline but lift off the page with `shadow-soft` and a shine on the top half, instead of the hard offset shadow. This is the one place the brand is soft; everything else stays crisp.
- **Window** frames the one picture that leads a screen: a spot's photo, a ride's hero, the Welcome illustration. Its title is a lowercase file name (`kopi_sore.jpg`). One per screen, plus a fleet photo further down on a ride page.
- **Dotted lime ground** (`mp-ground-dots`) is for moments only: Welcome, Add to Home Screen, the empty wishlist, the Paspor's first page, a new stamp. A moment has one big headline, one window or stamp, and one button. On lime the main button is ink (`secondary`), since lime on lime disappears, and muted text darkens to #3F3D37 so it keeps 7:1 over the dots.
- **Burst** (free!, new!) marks one moment on a screen and never carries the only copy of a fact.
- **Tag** holds the slogan on Welcome and a stamp's date on a share card. Moment screens only.
- **Sparkle** goes in front of an ink button's label when the button earns something (a stamp, a sticker), in front of a Tag, and around the Welcome illustration.
- **Kicker** labels every section and window title in monospace capitals.
- **Ride stamps** are eki-style rubber stamps: a round frame with a local pattern, a scene drawn from photos of the ride, a name plate and a date, in the mode's stamp ink on `card-paper`, pressed a little unevenly. A ride not taken yet shows the frame as a dashed outline.
- **What stays out.** No glitter, chrome text, rainbow gradients or pixel fonts for words: they were tried (the Y1 and Y3 directions) and dropped. No glass on the window; glass stays on floating iOS controls.

## Interface

Build screens from the components in `bundle.js` (`window.Mampir`, React 18) and `bundle.css`.

- **Button** for actions. Lime (`primary`) marks the one action that moves a plan or a trip forward: Go, Use this route, Start trip, Leave now, I'm on the MRT, Add to wishlist, Save to a list, Add a spot. Permissions, fixes and everything else are `secondary` (ink) or `quiet`. One lime button per screen at most. Main actions are `md`, 52 px tall, Y2 soft: the 2 px outline, `shadow-soft` and a shine; pressing sinks them 1 px. An ink button that earns a stamp or a sticker leads with a Sparkle. `quiet` is an underlined text action.
- **SaveToggle** saves a place. Its pink dot on an ink pill is the logo's stop: the saved state.
- **LineChip** for every mention of a mode or line. An operator's line colour enters only through its `lineColor`; its official logo, when you have it, through `logo` (it then replaces the dot and the mode name). The same chip appears in route steps and place cards, so a mode looks the same everywhere.
- **RouteSteps** for routes: dotted legs walk, solid legs ride, the current stop is pink.
- **PlaceCard** for places in lists and search results: name, nearest stop, walk time, save.
- **NavBar** tops every pushed screen: a thin back arrow with no circle and the screen's name beside it on the left (20 px), one line, one optional action. Large titles stay on the tab screens, Add to Home Screen and Delete account; status screens show the arrow alone because their headline is the message. Round glass buttons are only for controls floating over a photo or the map, and for a sheet's close.
- **CodeInput** for the 6-digit sign-in code, which lasts 1 minute: one countdown under the boxes, submit on the sixth digit, and an expired state whose main button is Send a new code.
- **ErrorNote** under whatever failed: one sentence with the problem and the fix, marked by the pink dot with an ink ring. The field it belongs to gets the pink edge.
- **Sticker** and **StickerTray** make the Paspor: one die-cut sticker per spot marked I've been here, art by spot kind from the Stickers assets, tilted a little, holo on every 10th spot in an area. Stickers move by drag and by keyboard (Enter picks, arrows move, Escape lets go); the tray holds the ones not stuck yet.
- **Toast** confirms a change that already happened and offers the way back: Undo in `paper`, at most one lime forward action such as Open.
- **Switch** for anything on or off that takes effect at once. The row is plain text, the switch is the control, and its caption can confirm the new state.
- **EtaCompare** shows a delay: the planned time struck through, the new one beside it, the difference in the pink pill.
- **StepStrip** fills an empty state with how it works, in three 3D pictures inside a dashed frame.
- **InfoCard** answers the question a screen raises ("Why only 1 minute?") in one title and a caption.
- **Window**, **Burst**, **Tag** and **Sparkle** are the Y2 pieces: see Y2 look for where each one goes.
- **SettingMock** pictures the one setting to change in another app (Google Sheets' General access), always beside numbered steps that say it in words.
- **Deleting for good** uses the danger button on its own screen, under a large question, with a quiet way out.

**Pink means a stop, or a stop for you.** In the interface pink marks the saved state, the current stop and the "Been there" sticker, and, always with an ink outline and words beside it, something that needs you: an error (ErrorNote, the pink edge on a failed field) or a delete-for-good button. Pink is never text and never a fill behind text.

**Undo, not confirm.** A change you can reverse (saved, removed, trip ended) happens at once and shows an ink toast (Toast) with Undo above the tab bar, or beside the close button at the top of a full-screen result. No confirm dialogs for these.

**Controls.** Pick one of these by what the choice does, and never mix them for the same job:

- One of a few views or sorts (Closest, Cheapest, Newest; Leave now, Set a time): text tabs, 16 px bold, the active one in ink with a 2 px underline, the rest muted. No pill, no fill.
- Filters you can stack (list filters on the map, categories when adding a spot): chips, 44 px tall, white with a 1.5 px ink outline; on means an ink fill with paper text.
- On or off (I've been here, reminders, notifications): the iOS switch (Switch).
- The language toggle (EN / ID) lives only on Welcome and Profile, as the round two-button toggle. Other screens follow the language picked there.

**Focus** is a solid 2 px ring in `text` with a 2 px gap in `surface`: at least 17:1 on every ground, in both themes.

## Iconography

Material Symbols Rounded from Google Fonts, whose round terminals match the m's round feet. Single colour (`text` or `text-muted`); filled (FILL 1) for the active tab, a selected state or a transit mode in a chip, outlined elsewhere. 24 px in lists and bars, 20 px inside chips. Pink only for the stop or saved state.

## Voice

A starting point, not yet tested with users. Mampir talks like a friend who knows the routes: short, concrete, casual.

- **Do:** lead with the place and how to get there. "Saved. 6 min walk from the station."
- **Do:** numbers over adjectives. "Next train in 4 min", not "Arriving soon!"
- **Don't:** hype, exclamation marks, more than one emoji, or transit jargon a first-timer won't know.

**Slogan:** "Don't just save it." in English, "Jangan cuma di-save." in Bahasa Indonesia. It sits in a Tag on Welcome (phone and laptop) and nowhere it would repeat the headline. Bursts (free!, new!) are the one place an exclamation mark is fine.

### Bahasa Indonesia

Mampir ships in English and Bahasa Indonesia, with an EN/ID switch. The Indonesian is casual Jakarta, said to "kamu", never "Anda". Headlines can play; instructions stay plain.

- Headlines: "Simpan. Lalu mampir.", "Mau mampir ke mana?"
- Instructions: "Naik di Dukuh Atas", "Turun di Blok M", "Jalan 5 mnt · 400 m". Same order and numbers as the English.
- Keep station, line and operator names as the operators write them; translate only the words around them ("arah Lebak Bulus", "Koridor 1").
- Components that write their own words (SaveToggle, PlaceCard, RouteSteps) take `lang`: `en` or `id`.

## Platform: iOS web app

Mampir is a PWA that people run from the iPhone Home Screen. It follows Apple's Human Interface Guidelines, within what Safari lets a web app do.

- **Home Screen first.** In a Safari tab, ask once to add Mampir to the Home Screen (the Add to Home Screen screen). From iOS 26, anything added there opens as a web app by default. Push notifications only work for the Home Screen app.
- **Safe areas.** Use `viewport-fit=cover` and `env(safe-area-inset-*)`. Nothing sits under the Dynamic Island or the home indicator: 59 px at the top and 34 px at the bottom of a 390 × 844 frame.
- **Navigation.** A Home Screen web app has no browser toolbar, so every pushed screen shows its own back button. The tab bar is for navigation only (Saved, Map, Search); actions such as Add sit in the top bar.
- **Glass.** Liquid Glass is a native material. On the web it is approximated with `backdrop-filter: blur() saturate()` over translucent white. Text on glass still needs 4.5:1.
- **No vibration.** Safari on iOS has no Vibration API. Reminders are web push notifications; never promise a buzz.
- **Touch and type.** Targets are at least 44 × 44 px; sizes are in rem so text scales with the reader's setting.
- **Icons.** SF Symbols aren't available to a web app, so the interface uses Material Symbols Rounded.

## Transit operators

Mampir is independent of MRT Jakarta, KAI Commuter, LRT and TransJakarta. Their line colours belong only to route information (a line chip or a route step), never to Mampir's own brand surfaces.

- **Official logos.** An operator's logo may appear only to name that operator's service: on the Fares screen, on a station screen, and in a connection row. Use the official file the operator publishes, unchanged: no redrawing, recolouring, cropping or effects. It sits on its own plain tile, never beside Mampir's logo as if the two were partners.
- **In the screens.** Mode chips show the operator's logo on a white pill with a 1.5 px ink outline (MRT Jakarta uses its official symbol-only version). Fares and station screens show the full logo on a white tile. JakLingko marks the integrated fare. Files: MRT Jakarta, TransJakarta, KAI Commuter, LRT Jakarta and LRT Jabodebek from Wikimedia Commons; JakLingko from the Jakarta Lingko Indonesia website.
- **Before a public launch.** Check each operator's terms for using its logo in a third-party app, and keep the line that Mampir isn't an official app of any operator (Profile, About).
