# Design reference

The Mampir screens from the design canvas's **V4** page (the canvas's one page; earlier versions and notes sit at its bottom), exported as HTML so you can read layout, copy and states. They are **reference, not production code**.

- See them working first: the **Mampir prototype** artifact runs every screen below on a phone (EN and ID, real links, the Paspor drags). The canvas's V4 page has the same boards with notes. In the prototype you start as a guest; saving asks you to sign in.
- Dark mode: the `Dark` boards show the same screens in the dark theme. In the prototype, the theme switch in its panel (or Settings) turns every screen dark.
- The map boards move (drag, pinch or scroll to zoom, tap a pin) to show how the map should feel; in the app this is Google Maps' own gestures plus Mampir's pins, card and list chips.
- `{{t.key}}` placeholders are filled from the `T` object near the bottom of each file. `T.en` and `T.id` hold the English and Indonesian copy.
- `{{go.Screen}}` links point to other screens in this folder.
- `<x-import component-from-global-scope="Mampir....">` tags are design-system components (route steps, line chips, save toggle). Rebuild them as React components in `src/components/`.
- Images (`/_blob/...`) and Material Symbols icons do not load outside the canvas.
- `ds/tokens.css`, `ds/bundle.css` and `ds/bundle.js` are the Mampir design system: tokens, component styles and the reference components (`ds/components.d.ts` lists their props). The app's own copy of the tokens is `src/styles/tokens.css`.

## The Y2 look, in one breath

Soft pill buttons (2 px ink outline, soft shadow, a shine), one window with a sky-blue title bar around the picture that leads a screen, monospace capitals for section labels (`kicker`), and the dotted lime ground with an ink button on moment screens (Welcome, Add to Home Screen, empty wishlist, the Paspor's first page, a new stamp). Ride stamps are eki-style rubber stamps in the mode's ink. The design system's README explains each piece.

## v1 first

v1 builds the cut-down Spot and Profile first (`v4-PlaceV1`, `v4-ProfileV1`, in the last section); the final Spot and Profile add the route card and trip settings after v1. The build plan (`docs/build-plan.md`) says which boards each week builds. Board numbers keep their names: "v4 #n", "More #n", "R#" for rides and stamps, "L#" for laptop.

| Part | Board | File |
| --- | --- | --- |
| Start and sign in | 1 · Welcome | `screens/v4-Welcome.dc.html` |
| Start and sign in | 2 · Add to Home Screen | `screens/v4-Install.dc.html` |
| Start and sign in | 34 · Sign in to save | `screens/v4-SignInSheet.dc.html` |
| Start and sign in | 43 · Sign in, email not complete | `screens/v4-SignInEmailBad.dc.html` |
| Start and sign in | 48 · Sign in, sending the code | `screens/v4-SignInSending.dc.html` |
| Start and sign in | 35 · Sign in: enter the code | `screens/v4-SignInCode.dc.html` |
| Start and sign in | 40 · Code doesn't match | `screens/v4-SignInCodeWrong.dc.html` |
| Start and sign in | 42 · Code expired | `screens/v4-SignInCodeExpired.dc.html` |
| Start and sign in | 36 · Spot, saved right after sign-in | `screens/v4-PlaceSaved.dc.html` |
| Saved | 37 · Saved, before signing in | `screens/v4-HomeGuest.dc.html` |
| Saved | 3 · Saved | `screens/v4-Home.dc.html` |
| Saved | 8 · Empty wishlist | `screens/v4-Empty.dc.html` |
| Saved | 1 · Add a spot | `screens/v4-AddSpot.dc.html` |
| Saved | 31 · Add a spot, link not readable | `screens/v4-AddSpotBadLink.dc.html` |
| Saved | 5 · Add to wishlist | `screens/v4-AddSheet.dc.html` |
| Saved | 25 · Saved, with Undo | `screens/v4-HomeSaved.dc.html` |
| Saved | 9 · List: Weekend | `screens/v4-ListDetail.dc.html` |
| Saved | 26 · Spot removed, with Undo | `screens/v4-ListUndo.dc.html` |
| Edit a spot and your lists | 63 · Edit spot | `screens/v4-EditSpot.dc.html` |
| Edit a spot and your lists | 64 · Edit list | `screens/v4-ListEdit.dc.html` |
| Edit a spot and your lists | 65 · Delete list | `screens/v4-ListDelete.dc.html` |
| Saved | 17 · Home, during a trip | `screens/v4-HomeTrip.dc.html` |
| Find | 10 · Search | `screens/v4-Search.dc.html` |
| Find | 59 · Search: daily limit reached | `screens/v4-SearchBusy.dc.html` |
| Find | 68 · Search: nothing found | `screens/v4-SearchEmpty.dc.html` |
| Find | 69 · Search: outside Jabodetabek | `screens/v4-SearchOutside.dc.html` |
| Find | 12 · Station | `screens/v4-Station.dc.html` |
| Find | 16 · Offline | `screens/v4-Offline.dc.html` |
| Find | 70 · New version ready | `screens/v4-UpdateReady.dc.html` |
| Find | 14 · Notifications | `screens/v4-NotifPerm.dc.html` |
| Find | 21 · Notifications off | `screens/v4-NotifOff.dc.html` |
| Map and your location | 4 · Map | `screens/v4-Map.dc.html` |
| Map and your location | Map: Weekend list on | `screens/v4-MapWeekend.dc.html` |
| Map and your location | Map: Show where I am asks first | `screens/v4-MapLocAsk.dc.html` |
| Map and your location | Map: the phone's own box (iOS) | `screens/v4-MapLocSystem.dc.html` |
| Map and your location | Map: finding you | `screens/v4-MapLocating.dc.html` |
| Map and your location | Map: you are here, what's near | `screens/v4-MapHere.dc.html` |
| Map and your location | Map: rough location | `screens/v4-MapLocRough.dc.html` |
| Map and your location | Map: location off, map still works | `screens/v4-MapLocDenied.dc.html` |
| Map and your location | 18 · Location off | `screens/v4-LocOff.dc.html` |
| Map and your location | Map: set your start by hand | `screens/v4-MapPickStart.dc.html` |
| Map and your location | Pick a route: from your pin | `screens/v4-RoutesFrom.dc.html` |
| Spot (final) | 6 · Spot: route card and I've been here | `screens/v4-Place.dc.html` |
| Spot (final) | 54 · Spot, been there | `screens/v4-PlaceBeen.dc.html` |
| Spot (final) | 60 · Spot closed for good | `screens/v4-PlaceClosed.dc.html` |
| Spot (final) | 61 · Spot from a shared link (guest) | `screens/v4-PlaceShared.dc.html` |
| Spot (final) | 62 · Shared spot in a chat | `screens/v4-LinkPreview.dc.html` |
| Pick a route and directions | 2 · Pick a route | `screens/v4-Routes.dc.html` |
| Pick a route and directions | 22 · Pick a route, long names | `screens/v4-RoutesLong.dc.html` |
| Pick a route and directions | 23 · Pick a route, loading | `screens/v4-RoutesLoading.dc.html` |
| Pick a route and directions | 32 · Pick a route, set a time | `screens/v4-RoutesTime.dc.html` |
| Pick a route and directions | 33 · Pick a route, leaving 18.30 | `screens/v4-RoutesAt.dc.html` |
| Pick a route and directions | 19 · No transit route | `screens/v4-NoRoute.dc.html` |
| Pick a route and directions | 7 · Directions with a transfer | `screens/v4-Directions.dc.html` |
| Pick a route and directions | 7b · Directions, scrolled to the end | `screens/v4-DirectionsEnd.dc.html` |
| Pick a route and directions | 74 · Enough on your card? | `screens/v4-DirectionsBalance.dc.html` |
| Pick a route and directions | 8 · Fares | `screens/v4-Fares.dc.html` |
| Pick a route and directions | 3 · Change trains | `screens/v4-Change.dc.html` |
| On the way | 9 · On the way | `screens/v4-Trip.dc.html` |
| On the way | 72 · All steps | `screens/v4-TripSteps.dc.html` |
| On the way | 71 · Walk to the spot | `screens/v4-TripWalk.dc.html` |
| On the way | 73 · On the way, offline | `screens/v4-TripOffline.dc.html` |
| On the way | 38 · On the way, in Safari | `screens/v4-TripSafari.dc.html` |
| On the way | 27 · Route guide | `screens/v4-GuideOverview.dc.html` |
| On the way | 28 · Guide: on the TJ | `screens/v4-GuideTJ.dc.html` |
| On the way | 29 · Guide: change to MRT | `screens/v4-GuideTransfer.dc.html` |
| On the way | 30 · Guide: on the MRT | `screens/v4-GuideMRT.dc.html` |
| On the way | 4 · Last train soon | `screens/v4-LastTrain.dc.html` |
| On the way | 5 · Delay on the way | `screens/v4-Delay.dc.html` |
| On the way | 11 · Made it | `screens/v4-Arrived.dc.html` |
| Share cards | 13 · Share card: ticket | `screens/v4-Share.dc.html` |
| Share cards | 49 · Share card: receipt | `screens/v4-ShareReceipt.dc.html` |
| Share cards | 50 · Share card: passport | `screens/v4-SharePassport.dc.html` |
| Share cards | R8 · Share card: stamp | `screens/v4-ShareStamp.dc.html` |
| Paspor | 51 · Passport (playable) | `screens/v4-Paspor.dc.html` |
| Paspor | 52 · Passport: new sticker in hand | `screens/v4-PasporNew.dc.html` |
| Paspor | 53 · Passport: sticker picked | `screens/v4-PasporPick.dc.html` |
| Paspor | 55 · Passport, first visit | `screens/v4-PasporEmpty.dc.html` |
| Rides and stamps | R1 · Rides to try | `screens/v4-RideList.dc.html` |
| Rides and stamps | R2 · Jalur Langit | `screens/v4-RideDetail.dc.html` |
| Rides and stamps | R2b · Ridden it as a guest | `screens/v4-RideSignIn.dc.html` |
| Rides and stamps | R3 · New stamp | `screens/v4-RideStamp.dc.html` |
| Rides and stamps | R3b · Stamped, with undo | `screens/v4-RideStampUndo.dc.html` |
| Rides and stamps | R4 · Paspor: rides | `screens/v4-PasporRides.dc.html` |
| Rides and stamps | R4b · Paspor: a stamp opened | `screens/v4-PasporStampSheet.dc.html` |
| Rides and stamps | R4c · Paspor: stamp removed | `screens/v4-PasporRidesUndo.dc.html` |
| Rides and stamps | R6 · Real stamps at stations | `screens/v4-StampSpots.dc.html` |
| The ride pages | R2 · Bus Wisata | `screens/v4-RideBW.dc.html` |
| The ride pages | R2 · Open Top Tour | `screens/v4-RideOT.dc.html` |
| The ride pages | R2 · MRT skyway | `screens/v4-RideMRT.dc.html` |
| The ride pages | R2 · TJ 9 Pinang Ranti to Pluit | `screens/v4-Ride9.dc.html` |
| The ride pages | R2 · LRT Kuningan curve | `screens/v4-RideLRT.dc.html` |
| The ride pages | R2 · KRL Jalur Pelangi | `screens/v4-RideKRL.dc.html` |
| The ride pages | R2 · LRT Jakarta | `screens/v4-RideLRTJ.dc.html` |
| Import | 6 · Bring your list | `screens/v4-Import.dc.html` |
| Import | 46 · Bring your list: a CSV file | `screens/v4-ImportCSV.dc.html` |
| Import | 47 · Bring your list: a batch of links | `screens/v4-ImportLinks.dc.html` |
| Import | 24 · Importing | `screens/v4-ImportProgress.dc.html` |
| Import | 7 · Check the import | `screens/v4-Review.dc.html` |
| Import | 20 · Import failed | `screens/v4-ImportFail.dc.html` |
| Import | 58 · Import: daily limit reached | `screens/v4-ImportLimit.dc.html` |
| Import | 66 · Export your spots | `screens/v4-ExportCSV.dc.html` |
| Import | 67 · Export: the file is ready | `screens/v4-ExportDone.dc.html` |
| Account | 15 · Profile and the Paspor card | `screens/v4-Profile.dc.html` |
| Account | 39 · Profile, signed out | `screens/v4-ProfileGuest.dc.html` |
| Account | 41 · Delete account | `screens/v4-DeleteAccount.dc.html` |
| Account | 56 · Privacy Policy | `screens/v4-Privacy.dc.html` |
| Account | 57 · Terms | `screens/v4-Terms.dc.html` |
| Settings and dark mode | Settings | `screens/v4-Settings.dc.html` |
| Settings and dark mode | Settings, dark | `screens/v4-SettingsDark.dc.html` |
| Settings and dark mode | Saved, dark | `screens/v4-HomeDark.dc.html` |
| Settings and dark mode | Map, dark | `screens/v4-MapDark.dc.html` |
| Settings and dark mode | Spot, dark | `screens/v4-PlaceDark.dc.html` |
| Settings and dark mode | Guide: on the TJ, dark | `screens/v4-GuideTJDark.dc.html` |
| Settings and dark mode | Paspor, dark | `screens/v4-PasporDark.dc.html` |
| Settings and dark mode | 34 · Sign in to save, dark | `screens/v4-SignInSheetDark.dc.html` |
| Settings and dark mode | 35 · Sign in: the code, dark | `screens/v4-SignInCodeDark.dc.html` |
| Settings and dark mode | AI: is this the place?, dark | `screens/v4-AddSpotAIFoundDark.dc.html` |
| Settings and dark mode | 2 · Pick a route, dark | `screens/v4-RoutesDark.dc.html` |
| Settings and dark mode | 7 · Directions, dark | `screens/v4-DirectionsDark.dc.html` |
| Settings and dark mode | R1 · Rides to try, dark | `screens/v4-RideListDark.dc.html` |
| Settings and dark mode | R2 · Jalur Langit, dark | `screens/v4-RideDetailDark.dc.html` |
| AI (after v1) | Paste a caption or screenshot | `screens/v4-AddSpotAI.dc.html` |
| AI (after v1) | Reading it | `screens/v4-AddSpotAIReading.dc.html` |
| AI (after v1) | Is this the place? | `screens/v4-AddSpotAIFound.dc.html` |
| AI (after v1) | Which place is it? | `screens/v4-AddSpotAIUnsure.dc.html` |
| Laptop (1024 px and wider) | L1 · Welcome | `screens/v4-DWelcome.dc.html` |
| Laptop (1024 px and wider) | L2 · Saved with the map | `screens/v4-DSaved.dc.html` |
| Laptop (1024 px and wider) | L3 · A spot open | `screens/v4-DSpot.dc.html` |
| Laptop (1024 px and wider) | L4 · Paspor | `screens/v4-DPaspor.dc.html` |
| Laptop (1024 px and wider) | L5 · Saved: rides to try | `screens/v4-DRides.dc.html` |
| Laptop (1024 px and wider) | L6 · Paspor: rides | `screens/v4-DPasporRides.dc.html` |
| Specs and the v1 cut | R5 · Ride stamps | `screens/v4-StampSheet.dc.html` |
| Specs and the v1 cut | R7 · Route notices (spec) | `screens/v4-RideNotices.dc.html` |
| Specs and the v1 cut | 3D set: Barang Jakarta (21 objects, see `3d/README.md`) | `screens/v4-3D.dc.html` |
| Specs and the v1 cut | 44 · v1 build: Spot, Go opens Google Maps | `screens/v4-PlaceV1.dc.html` |
| Specs and the v1 cut | 45 · v1 build: Profile | `screens/v4-ProfileV1.dc.html` |
