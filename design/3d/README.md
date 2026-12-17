# Barang Jakarta, the 3D set

21 objects, each in two versions. The app's copies are in `public/3d/` as WebP at 96, 192 and 288 px; use them through `src/components/Obj3D.tsx`.

| Version | Folder | Where it goes |
| --- | --- | --- |
| Ink (thin black outline, soft contact shadow) | `public/3d/ink/<name>-<size>.webp` | Light grounds: list pictures, empty and error screens, cards |
| Sticker (white die-cut edge, drop shadow) | `public/3d/stiker/<name>-stiker-<size>.webp` | The Paspor, the new-sticker tray, and every object on a dark ground |

Objects: transjakarta-bus, mrt, krl, lrt, bajaj-biru, halte-tj, kartu-tap (getting around); es-kopi-susu, es-teh-plastik, bakso, gerobak, sate, mie-ayam, roti-sobek (food and drink); taman, buku, galeri, popcorn, komik, monas, pin-peta (places).

Map marker: `pin-peta-marker` is the same pin cut for the map, with a bolder outline, a bigger pink spot and no ground shadow, so it reads at 40 px. Use it through `src/components/MapPin.tsx`, anchored at the pink spot (50%, 91%). The full `pin-peta` is for big moments such as Location off.

Paspor stickers in v1 come from the spot kind: Coffee (es-kopi-susu), Drinks (es-teh-plastik), Food (bakso), Street food (gerobak), Satay (sate), Noodles (mie-ayam), Bakery (roti-sobek), Park (taman), Books (buku), Art (galeri), Cinema (popcorn), Comics (komik), Landmark (monas). Vehicles and the tap card wait for the trip guide.

Rules for any new object: same three-quarter view from the front left at about 25 degrees, key light top right, glossy toy plastic, colours from the real thing, no logos and no words (a sign plate stays, blank). The 1024 px PNG masters live with the design files, not in the app.

Board: `screens/v4-3D.dc.html`.

Sate and mie ayam were simplified in December 2026 so they read at chip size: three skewers of big cubes on a leaf plate, and a deeper bowl seen from above with chopsticks standing up. Same file names.
