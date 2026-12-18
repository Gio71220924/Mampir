import { createContext, useContext, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'id'

// Every word the app shows, in English and Bahasa Indonesia.
// Add a key to `en` first; TypeScript then asks for the same key in `id`.
const en = {
  welcomeTitleA: 'Save it.',
  welcomeTitleB: 'Go there.',
  welcomeLead: 'Your Jakarta wishlist, with the nearest MRT, LRT, KRL or TJ stop for every spot.',
  lookTitle: 'Look around, no sign-up',
  lookBody: 'Search spots and see the nearest stop right away. Sign in only to save spots.',
  start: 'Start exploring',
  haveAccount: 'Already have an account? Sign in',
  slogan: "Don't just save it.",
  welcomeWindow: 'my_spots.jpg',
  free: 'free!',
  installTitle: 'Put Mampir on your Home Screen',
  installLead: 'It opens full screen, one tap from your Home Screen, like any other app.',
  installMock: 'Mampir on an iPhone Home Screen',
  installStep1: 'Tap ··· next to the address bar',
  installStep2: 'Tap Share',
  installStep3: 'Scroll down, tap Add to Home Screen',
  installStep4: 'Keep Open as Web App on, then tap Add',
  installNote: 'Then sign in once more inside the Home Screen app: iPhone keeps it apart from Safari.',
  installDone: "Done, it's on my Home Screen",
  installLater: 'Later',
  updateTitle: 'New version ready',
  updateBody: 'Reload to get it. Your spots stay.',
  updateGo: 'Reload',
  tabs: 'Sections',
  kindCoffee: 'Coffee',
  kindFood: 'Food',
  kindDrinks: 'Drinks',
  kindBakery: 'Bakery',
  kindPark: 'Park',
  kindBooks: 'Books',
  kindArt: 'Art',
  kindCinema: 'Cinema',
  kindLandmark: 'Landmark',
  kindPlace: 'Place',
  nearestLoading: 'Finding the nearest stop',
  nearestWalk: ', about {min} min walk',
  nearestFar: 'No station or stop within a walk',
  photoBy: 'Photo: {artist}, {license}',
  placeInfo: 'Place info from',
  share: 'Share',
  linkCopied: 'Link copied',
  aiSearch: 'Search with AI',
  aiBusy: 'Reading what you typed',
  aiRead: 'AI read it as: {read}',
  aiUnsure: "AI couldn't tell which place you mean. Try its full name.",
  aiLimit: "You've used today's AI searches. Try again tomorrow.",
  aiError: "AI search isn't working right now.",
  aiKind: 'places like that',
  outsideTitle: 'Outside Jabodetabek',
  outsideBody: 'Mampir saves spots in Jakarta and around, where it knows the MRT, LRT, KRL and TJ.',
  outsideFound: 'Found farther away',
  kmFromJakarta: '{km} km from Jakarta',
  openInMaps: 'Open in Google Maps:',
  emptyTitle: 'Nothing called “{q}”',
  emptyBody: 'Mampir looks for places in Jakarta and around (Jabodetabek).',
  tryThis: 'Try this',
  tipSpelling: 'Check the spelling',
  tipArea: 'Add the area, like “kopi Blok M”',
  tipStation: 'Find the nearest station, then look around on the map',
  locate: 'Show where I am',
  finding: 'Finding you…',
  you: 'You',
  askKicker: 'Location',
  askTitle: 'Show where you are?',
  askLead: 'Mampir puts you on the map and shows the stops near you. Mampir never stores it.',
  askR1: 'See yourself on the map',
  askR2: 'See the nearest stop to you',
  askR3: 'Your spots work without it too',
  askNote: 'Next, your phone asks too. Tap Allow there.',
  askGo: 'Continue',
  notNow: 'Not now',
  nearTitle: 'Near you',
  nearStraight: 'Straight-line distance',
  nearStop: 'Nearest stop',
  roughTitle: 'Location is rough.',
  roughBody: 'About {m} m out: indoors, or Precise Location is off.',
  offTitle: 'Location is off.',
  offBody: "The map can't show you. Tap to see how to fix it.",
  locError: "Couldn't find you right now. Try again in the open.",
  locOffTitle: 'Location is off',
  locOffLead: "Without it, Mampir can't show where you are on the map. Your spots and their nearest stops still work.",
  locOffStill: 'You can still',
  locOffSearch: 'Search a place',
  locOffSearchSub: 'Find any spot and its nearest stop',
  locOffLists: 'Browse your lists',
  locOffListsSub: 'Everything you saved is still here',
  locOffNote: "Tapped Don't Allow before? Turn location back on in your iPhone Settings, then come back.",
  tryAgain: 'Try again',
  tabSearch: 'Search',
  offlineChip: "You're offline",
  offlineTitle: 'No signal right now',
  offlineNeeds: 'Needs signal',
  offlineNeed1: 'Finding new spots',
  offlineNeed2: 'The map',
  searchLabel: 'Search places',
  searchPlaceholder: 'Search a cafe, park or spot',
  searchError: "Search isn't working right now. Check your connection.",
  go: 'Go',
  goHint: 'Go opens Google Maps with public transport directions.',
  save: 'Save',
  close: 'Close',
  tabSaved: 'Saved',
  tabMap: 'Map',
  savedTitle: 'Save spots for later',
  savedBody: 'Sign in to keep spots from the map, a TikTok link or your Google Sheet. They follow you to any phone.',
  signIn: 'Sign in',
  findFirst: 'Find a place first',
  notSignedIn: 'Not signed in',
  profile: 'Profile',
  settingsLocal: 'Settings stay on this phone only',
  general: 'General',
  language: 'Language',
  about: 'About',
  aboutBody: "Mampir isn't an official app of any transit operator. Fares and times come from the operators' published information.",
  back: 'Back',
  signInTitle: 'Sign in to save',
  signInSoon: 'Sign-in is built in week 3 of the plan.',
  pendingSave: '{name} will be saved once you sign in.',
}

const id: Record<keyof typeof en, string> = {
  welcomeTitleA: 'Simpan.',
  welcomeTitleB: 'Lalu mampir.',
  welcomeLead: 'Wishlist tempat di Jakarta, lengkap dengan stasiun atau halte MRT, LRT, KRL dan TJ terdekat dari tiap spot.',
  lookTitle: 'Langsung cari, tanpa daftar',
  lookBody: 'Cari tempat dan lihat stasiun terdekatnya langsung. Masuk cuma buat nyimpen spot.',
  start: 'Mulai cari tempat',
  haveAccount: 'Udah punya akun? Masuk',
  slogan: 'Jangan cuma di-save.',
  welcomeWindow: 'spot_incaran.jpg',
  free: 'gratis!',
  installTitle: 'Pasang Mampir di Layar Utama',
  installLead: 'Kebuka full screen, tinggal satu ketuk dari Layar Utama, kayak app lain.',
  installMock: 'Mampir di Layar Utama iPhone',
  installStep1: 'Ketuk ··· dekat address bar',
  installStep2: 'Ketuk Bagikan',
  installStep3: 'Gulir, ketuk Tambah ke Layar Utama',
  installStep4: 'Biarkan opsi web app nyala, ketuk Tambah',
  installNote: 'Habis itu masuk sekali lagi di app Layar Utama: iPhone misahin datanya dari Safari.',
  installDone: 'Udah, ada di Layar Utama',
  installLater: 'Nanti aja',
  updateTitle: 'Ada versi baru',
  updateBody: 'Muat ulang, spot kamu tetap aman.',
  updateGo: 'Muat ulang',
  tabs: 'Bagian',
  kindCoffee: 'Kopi',
  kindFood: 'Makan',
  kindDrinks: 'Minum',
  kindBakery: 'Roti',
  kindPark: 'Taman',
  kindBooks: 'Buku',
  kindArt: 'Seni',
  kindCinema: 'Bioskop',
  kindLandmark: 'Ikon kota',
  kindPlace: 'Tempat',
  nearestLoading: 'Cari stasiun terdekat',
  nearestWalk: ', sekitar {min} mnt jalan',
  nearestFar: 'Nggak ada stasiun atau halte yang dekat',
  photoBy: 'Foto: {artist}, {license}',
  placeInfo: 'Info tempat dari',
  share: 'Bagikan',
  linkCopied: 'Link disalin',
  aiSearch: 'Cari pakai AI',
  aiBusy: 'Lagi dibaca',
  aiRead: 'AI membacanya: {read}',
  aiUnsure: 'AI nggak yakin tempat mana yang kamu maksud. Coba nama lengkapnya.',
  aiLimit: 'Jatah cari pakai AI hari ini udah habis. Coba lagi besok.',
  aiError: 'Cari pakai AI lagi nggak jalan.',
  aiKind: 'tempat sejenis',
  outsideTitle: 'Di luar Jabodetabek',
  outsideBody: 'Mampir nyimpen spot di Jakarta dan sekitarnya, tempat yang MRT, LRT, KRL dan TJ-nya dia kenal.',
  outsideFound: 'Ketemu, tapi jauh',
  kmFromJakarta: '{km} km dari Jakarta',
  openInMaps: 'Buka di Google Maps:',
  emptyTitle: 'Nggak ada yang namanya “{q}”',
  emptyBody: 'Mampir nyari tempat di Jakarta dan sekitarnya (Jabodetabek).',
  tryThis: 'Coba ini',
  tipSpelling: 'Cek ejaannya',
  tipArea: 'Tambahin area-nya, misal “kopi Blok M”',
  tipStation: 'Cari stasiun terdekat, terus lihat-lihat di peta',
  locate: 'Tunjukkan lokasiku',
  finding: 'Lagi nyari posisimu…',
  you: 'Kamu',
  askKicker: 'Lokasi',
  askTitle: 'Tunjukin posisi kamu?',
  askLead: 'Mampir naruh kamu di peta dan nunjukin halte atau stasiun di dekatmu. Mampir nggak pernah menyimpannya.',
  askR1: 'Lihat posisimu di peta',
  askR2: 'Lihat stasiun terdekat dari posisimu',
  askR3: 'Tanpa lokasi, spot kamu tetap jalan',
  askNote: 'Habis ini, HP kamu ikut nanya. Pilih Izinkan di situ.',
  askGo: 'Lanjut',
  notNow: 'Nanti aja',
  nearTitle: 'Dekat kamu',
  nearStraight: 'Jarak garis lurus',
  nearStop: 'Halte atau stasiun terdekat',
  roughTitle: 'Lokasi kurang akurat.',
  roughBody: 'Meleset sekitar {m} m: di dalam gedung, atau lokasi akurat mati.',
  offTitle: 'Lokasi mati.',
  offBody: 'Peta nggak bisa nunjukin kamu. Ketuk buat cara nyalainnya.',
  locError: 'Posisimu belum ketemu. Coba lagi di tempat terbuka.',
  locOffTitle: 'Lokasi lagi mati',
  locOffLead: 'Tanpa lokasi, Mampir nggak bisa nunjukin posisi kamu di peta. Spot kamu dan halte terdekatnya tetap jalan.',
  locOffStill: 'Yang masih bisa',
  locOffSearch: 'Cari tempat',
  locOffSearchSub: 'Temukan spot mana aja dan halte terdekatnya',
  locOffLists: 'Buka list kamu',
  locOffListsSub: 'Semua yang kamu simpan masih ada',
  locOffNote: 'Tadi pilih Jangan Izinkan? Nyalakan lagi lokasi di Pengaturan iPhone, lalu balik ke sini.',
  tryAgain: 'Coba lagi',
  tabSearch: 'Cari',
  offlineChip: 'Kamu lagi offline',
  offlineTitle: 'Lagi nggak ada sinyal',
  offlineNeeds: 'Butuh sinyal',
  offlineNeed1: 'Cari spot baru',
  offlineNeed2: 'Peta',
  searchLabel: 'Cari tempat',
  searchPlaceholder: 'Cari kafe, taman, atau spot',
  searchError: 'Pencarian lagi nggak jalan. Cek koneksi kamu.',
  go: 'Berangkat',
  goHint: 'Berangkat membuka Google Maps dengan rute transportasi umum.',
  save: 'Simpan',
  close: 'Tutup',
  tabSaved: 'Tersimpan',
  tabMap: 'Peta',
  savedTitle: 'Simpan spot buat nanti',
  savedBody: 'Masuk dulu buat nyimpen spot dari peta, link TikTok, atau Google Sheets kamu. Ikut ke HP mana pun.',
  signIn: 'Masuk',
  findFirst: 'Cari tempat dulu',
  notSignedIn: 'Belum masuk',
  profile: 'Profil',
  settingsLocal: 'Pengaturan cuma tersimpan di HP ini',
  general: 'Umum',
  language: 'Bahasa',
  about: 'Tentang',
  aboutBody: 'Mampir bukan app resmi operator transportasi mana pun. Tarif dan jadwal diambil dari info resmi operator.',
  back: 'Kembali',
  signInTitle: 'Masuk buat menyimpan',
  signInSoon: 'Fitur masuk dibangun di minggu ke-3.',
  pendingSave: '{name} bakal tersimpan setelah kamu masuk.',
}

const STRINGS = { en, id }
export type TextKey = keyof typeof en

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TextKey, vars?: Record<string, string>) => string
}

const LangContext = createContext<LangContextValue | null>(null)
const STORAGE_KEY = 'mampir.lang'

function readSavedLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'id') return saved
  } catch {
    // Storage can be blocked (private mode); fall back to the phone's language.
  }
  return navigator.language.toLowerCase().startsWith('id') ? 'id' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const first = readSavedLang()
    document.documentElement.lang = first // before the first paint; index.html can't know it
    return first
  })

  function setLang(next: Lang) {
    setLangState(next)
    document.documentElement.lang = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Not saved; the choice still holds until the app is closed.
    }
  }

  function t(key: TextKey, vars?: Record<string, string>) {
    let text = STRINGS[lang][key]
    for (const [name, value] of Object.entries(vars ?? {})) text = text.replace(`{${name}}`, value)
    return text
  }

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export function useT() {
  const value = useContext(LangContext)
  if (!value) throw new Error('useT must be used inside <LangProvider>')
  return value
}
