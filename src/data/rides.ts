// The rides to try (boards R1, R2 and the ride pages), copied from the design canvas: text in
// English and Indonesian, sources and the month it was checked. Fleet photos come from Wikimedia
// Commons with their credit. ponytail: kept in the app for now; it moves to the Supabase rides
// table with Ridden it and its stamps, so it can be edited from the dashboard.
type Text = { en: string; id: string }
export type Ride = {
  slug: string
  chip: string
  object: 'transjakarta-bus' | 'mrt' | 'krl' | 'lrt'
  tag: 'new' | 'price' | null
  hero: string
  name: Text
  line: Text
  title: Text
  via: Text
  lead: Text
  stats: { value: Text; label: Text }[]
  see: Text[]
  fleetTitle: Text
  fleetFile: Text
  photo: { file: string; author: string; license: string; licenseUrl: string; page: string } | null
  photoAlt: Text
  photoNote: Text
  facts: Text[]
  sources: Text
  start: Text
  destination: string
  notice?: { title: Text; body: Text; source: Text }
}

export const RIDES: Ride[] = [
  {
    "slug": "jalur-langit",
    "chip": "TJ 13",
    "object": "transjakarta-bus",
    "tag": null,
    "hero": "jalur_langit.jpg",
    "name": {
      "en": "Jalur Langit",
      "id": "Jalur Langit"
    },
    "line": {
      "en": "10 elevated stops, up to 23 m",
      "id": "10 halte layang, sampai 23 m"
    },
    "title": {
      "en": "Jalur Langit",
      "id": "Jalur Langit"
    },
    "via": {
      "en": "Ciledug to Tegal Mampang",
      "id": "Ciledug ke Tegal Mampang"
    },
    "lead": {
      "en": "The only Transjakarta corridor with its own elevated busway, so the bus rides above the traffic.",
      "id": "Satu-satunya koridor Transjakarta dengan jalur layang khusus, jadi busnya lewat di atas macet."
    },
    "stats": [
      {
        "value": {
          "en": "23 m",
          "id": "23 m"
        },
        "label": {
          "en": "highest point",
          "id": "titik tertinggi"
        }
      },
      {
        "value": {
          "en": "10",
          "id": "10"
        },
        "label": {
          "en": "elevated stops",
          "id": "halte layang"
        }
      },
      {
        "value": {
          "en": "Rp3.500",
          "id": "Rp3.500"
        },
        "label": {
          "en": "fare",
          "id": "tarif"
        }
      }
    ],
    "see": [
      {
        "en": "The highest stretch, 23 m up, between Velbak and Kebayoran Lama",
        "id": "Bagian paling tinggi, 23 m, antara Velbak dan Kebayoran Lama"
      },
      {
        "en": "Halte CSW, linked to MRT ASEAN and Corridor 1",
        "id": "Halte CSW, nyambung ke MRT ASEAN dan Koridor 1"
      },
      {
        "en": "Jakarta from above, on a lane no other car can use",
        "id": "Jakarta dari atas, di jalur yang nggak bisa dimasukin mobil lain"
      }
    ],
    "fleetTitle": {
      "en": "The fleet",
      "id": "Armadanya"
    },
    "fleetFile": {
      "en": "fleet_13.jpg",
      "id": "armada_13.jpg"
    },
    "photo": {
      "file": "Gigi_Balang.jpg",
      "author": "Tumanisme",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "page": "https://commons.wikimedia.org/wiki/File:Gigi_Balang.jpg"
    },
    "photoAlt": {
      "en": "A Transjakarta bus on the Corridor 13 skyway, with green Gigi Balang railings",
      "id": "Bus Transjakarta di jalur layang Koridor 13, dengan pagar hijau bermotif Gigi Balang"
    },
    "photoNote": {
      "en": "The green railing is Gigi Balang, a Betawi ornament.",
      "id": "Pagar hijaunya bermotif Gigi Balang, ornamen khas Betawi."
    },
    "facts": [
      {
        "en": "Single buses only: the skyway is narrow and winding",
        "id": "Cuma bus single: jalur layangnya sempit dan berkelok"
      },
      {
        "en": "Top speed on the skyway is 40 km/h",
        "id": "Kecepatan maks di jalur layang 40 km/jam"
      },
      {
        "en": "Driven by experienced drivers",
        "id": "Disetir pramudi berpengalaman"
      }
    ],
    "sources": {
      "en": "Sources: Antara, Wikipedia, Wikimedia Commons, GridOto (fleet, from the 2017 trial). Checked Dec 2026.",
      "id": "Sumber: Antara, Wikipedia, Wikimedia Commons, GridOto (armada, dari uji coba 2017). Dicek Des 2026."
    },
    "start": {
      "en": "Directions to Halte CSW",
      "id": "Arah ke Halte CSW"
    },
    "destination": "Halte CSW, Jakarta"
  },
  {
    "slug": "jalur-pelangi",
    "chip": "KRL",
    "object": "krl",
    "tag": "new",
    "hero": "jalur_pelangi.jpg",
    "name": {
      "en": "Jalur Pelangi",
      "id": "Jalur Pelangi"
    },
    "line": {
      "en": "Colour-coded elevated stations, Cikini to Jayakarta",
      "id": "Stasiun layang warna-warni, Cikini sampai Jayakarta"
    },
    "title": {
      "en": "Jalur Pelangi",
      "id": "Jalur Pelangi"
    },
    "via": {
      "en": "KRL · Cikini to Jayakarta",
      "id": "KRL · Cikini ke Jayakarta"
    },
    "lead": {
      "en": "Indonesia's first elevated KRL line, where every station is painted its own colour.",
      "id": "Jalur KRL layang pertama di Indonesia, tiap stasiunnya dicat warna sendiri."
    },
    "stats": [
      {
        "value": {
          "en": "1992",
          "id": "1992"
        },
        "label": {
          "en": "opened",
          "id": "dibuka"
        }
      },
      {
        "value": {
          "en": "6",
          "id": "6"
        },
        "label": {
          "en": "colours",
          "id": "warna"
        }
      },
      {
        "value": {
          "en": "Rp3.000",
          "id": "Rp3.000"
        },
        "label": {
          "en": "first 25 km",
          "id": "25 km pertama"
        }
      }
    ],
    "see": [
      {
        "en": "Cikini brown, Gondangdia yellow, Juanda sky blue",
        "id": "Cikini cokelat, Gondangdia kuning, Juanda biru langit"
      },
      {
        "en": "Sawah Besar lilac, Mangga Besar orange, Jayakarta pink",
        "id": "Sawah Besar lilac, Mangga Besar oranye, Jayakarta pink"
      },
      {
        "en": "Gambir, in green, beside Monas: KRL passes without stopping",
        "id": "Gambir yang hijau di sebelah Monas: KRL lewat tanpa berhenti"
      }
    ],
    "fleetTitle": {
      "en": "The fleet",
      "id": "Armadanya"
    },
    "fleetFile": {
      "en": "fleet_krl.jpg",
      "id": "armada_krl.jpg"
    },
    "photo": {
      "file": "Commuter_Train_Arriving_in_Mangga_Besar_Railway_Station.jpg",
      "author": "NFarras",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "page": "https://commons.wikimedia.org/wiki/File:Commuter_Train_Arriving_in_Mangga_Besar_Railway_Station.jpg"
    },
    "photoAlt": {
      "en": "A KRL train arriving at the orange-painted Mangga Besar station",
      "id": "Kereta KRL masuk Stasiun Mangga Besar yang dicat oranye"
    },
    "photoNote": {
      "en": "Mangga Besar is the orange one. KAI plans KRL stops at Gambir after its rebuild, aimed at 2028.",
      "id": "Mangga Besar yang oranye. KAI berencana KRL berhenti lagi di Gambir setelah direnovasi, targetnya 2028."
    },
    "facts": [
      {
        "en": "Most trains are second-hand from Japan",
        "id": "Kebanyakan keretanya bekas dari Jepang"
      },
      {
        "en": "New trains from CRRC and INKA joined from 2025",
        "id": "Kereta baru dari CRRC dan INKA mulai jalan sejak 2025"
      },
      {
        "en": "A 12-car train carries up to 3,400 people",
        "id": "Satu rangkaian 12 kereta muat sampai 3.400 orang"
      }
    ],
    "sources": {
      "en": "Sources: Wikipedia, GNFI, RRI, BCA Sekuritas (Antara), detikFinance, Bisnis. Checked Dec 2026.",
      "id": "Sumber: Wikipedia, GNFI, RRI, BCA Sekuritas (Antara), detikFinance, Bisnis. Dicek Des 2026."
    },
    "start": {
      "en": "Directions to Cikini station",
      "id": "Arah ke Stasiun Cikini"
    },
    "destination": "Cikini station, Jakarta"
  },
  {
    "slug": "lrt-jakarta",
    "chip": "LRT",
    "object": "lrt",
    "tag": "new",
    "hero": "lrt_jakarta.jpg",
    "name": {
      "en": "LRT Jakarta",
      "id": "LRT Jakarta"
    },
    "line": {
      "en": "Kelapa Gading to Manggarai, open since Sep 2026",
      "id": "Kelapa Gading ke Manggarai, buka sejak Sep 2026"
    },
    "title": {
      "en": "LRT Jakarta",
      "id": "LRT Jakarta"
    },
    "via": {
      "en": "Pegangsaan Dua to Manggarai",
      "id": "Pegangsaan Dua ke Manggarai"
    },
    "lead": {
      "en": "The short red-and-white line from Kelapa Gading now runs all the way to Manggarai.",
      "id": "Jalur pendek merah putih dari Kelapa Gading sekarang nyambung sampai Manggarai."
    },
    "stats": [
      {
        "value": {
          "en": "12,2 km",
          "id": "12,2 km"
        },
        "label": {
          "en": "long",
          "id": "panjang"
        }
      },
      {
        "value": {
          "en": "11",
          "id": "11"
        },
        "label": {
          "en": "stations",
          "id": "stasiun"
        }
      },
      {
        "value": {
          "en": "28 min",
          "id": "28 mnt"
        },
        "label": {
          "en": "end to end",
          "id": "ujung ke ujung"
        }
      }
    ],
    "see": [
      {
        "en": "Full line open since 16 September 2026",
        "id": "Jalur penuh buka sejak 16 September 2026"
      },
      {
        "en": "The Velodrome cycling arena, by Velodrome station",
        "id": "Arena balap sepeda Velodrome, dekat Stasiun Velodrome"
      },
      {
        "en": "Real rubber stamps at six stations, Pegangsaan Dua to Velodrome",
        "id": "Stempel karet beneran di enam stasiun, Pegangsaan Dua sampai Velodrome"
      }
    ],
    "fleetTitle": {
      "en": "The fleet",
      "id": "Armadanya"
    },
    "fleetFile": {
      "en": "fleet_lrtj.jpg",
      "id": "armada_lrtj.jpg"
    },
    "photo": {
      "file": "LRT_Jakarta_-_Hyundai_Rotem_LRV_Leaving_Velodrome_Station.jpg",
      "author": "AdriansyahYS",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "page": "https://commons.wikimedia.org/wiki/File:LRT_Jakarta_-_Hyundai_Rotem_LRV_Leaving_Velodrome_Station.jpg"
    },
    "photoAlt": {
      "en": "A two-car LRT Jakarta train at Velodrome station",
      "id": "Kereta LRT Jakarta dua gerbong di Stasiun Velodrome"
    },
    "photoNote": {
      "en": "Rp5.000 flat for now. The fare changes from 1 January 2027: check before you go.",
      "id": "Sekarang Rp5.000 flat. Tarifnya berubah mulai 1 Januari 2027: cek dulu sebelum berangkat."
    },
    "facts": [
      {
        "en": "Two-car trains by Hyundai Rotem, South Korea",
        "id": "Kereta dua gerbong buatan Hyundai Rotem, Korea Selatan"
      },
      {
        "en": "Each train carries about 270 people",
        "id": "Satu rangkaian muat sekitar 270 orang"
      },
      {
        "en": "The first train arrived in April 2018",
        "id": "Kereta pertamanya tiba April 2018"
      }
    ],
    "sources": {
      "en": "Sources: Republika, Kompas, Wikipedia, Antara, detikFinance, Beritasatu. Checked Dec 2026.",
      "id": "Sumber: Republika, Kompas, Wikipedia, Antara, detikFinance, Beritasatu. Dicek Des 2026."
    },
    "start": {
      "en": "Directions to Pegangsaan Dua",
      "id": "Arah ke Pegangsaan Dua"
    },
    "destination": "Pegangsaan Dua, Jakarta"
  },
  {
    "slug": "bus-wisata",
    "chip": "TJ BW",
    "object": "transjakarta-bus",
    "tag": null,
    "hero": "bus_wisata.jpg",
    "name": {
      "en": "Bus Wisata",
      "id": "Bus Wisata"
    },
    "line": {
      "en": "Free double-decker, no card",
      "id": "Bus tingkat gratis, tanpa kartu"
    },
    "title": {
      "en": "Bus Wisata",
      "id": "Bus Wisata"
    },
    "via": {
      "en": "BW1 · Sejarah Jakarta",
      "id": "BW1 · Sejarah Jakarta"
    },
    "lead": {
      "en": "Transjakarta's free double-decker, on a loop past Jakarta's old museums and Monas.",
      "id": "Bus tingkat gratis dari Transjakarta, muter lewat museum-museum lama dan Monas."
    },
    "stats": [
      {
        "value": {
          "en": "Rp0",
          "id": "Rp0"
        },
        "label": {
          "en": "fare",
          "id": "tarif"
        }
      },
      {
        "value": {
          "en": "9",
          "id": "9"
        },
        "label": {
          "en": "stops on BW1",
          "id": "halte BW1"
        }
      },
      {
        "value": {
          "en": "2",
          "id": "2"
        },
        "label": {
          "en": "decks",
          "id": "lantai"
        }
      }
    ],
    "see": [
      {
        "en": "Museum Nasional, Gedung Arsip and Museum Bank Indonesia",
        "id": "Museum Nasional, Gedung Arsip, dan Museum Bank Indonesia"
      },
      {
        "en": "Pasar Baru and the Masjid Jami Kebon Jeruk",
        "id": "Pasar Baru dan Masjid Jami Kebon Jeruk"
      },
      {
        "en": "Monas from the top deck, near Juanda",
        "id": "Monas dari lantai atas, dekat Juanda"
      }
    ],
    "fleetTitle": {
      "en": "The fleet",
      "id": "Armadanya"
    },
    "fleetFile": {
      "en": "fleet_bw.jpg",
      "id": "armada_bw.jpg"
    },
    "photo": {
      "file": "TJ-349_Bus_Wisata_Transjakarta_(Transjakarta_Tourist_Bus)_Maxi_Miracle_Double_Decker.jpg",
      "author": "Sulthan Naufal",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "page": "https://commons.wikimedia.org/wiki/File:TJ-349_Bus_Wisata_Transjakarta_(Transjakarta_Tourist_Bus)_Maxi_Miracle_Double_Decker.jpg"
    },
    "photoAlt": {
      "en": "Transjakarta Bus Wisata double-decker TJ 349 in its 80th Independence Day wrap",
      "id": "Bus tingkat Bus Wisata Transjakarta TJ 349 dengan livery HUT ke-80 RI"
    },
    "photoNote": {
      "en": "Sit upstairs at the front for the best view.",
      "id": "Duduk di lantai atas paling depan biar pemandangannya paling enak."
    },
    "facts": [
      {
        "en": "Double-deckers, free for residents and visitors",
        "id": "Bus tingkat, gratis buat warga dan wisatawan"
      },
      {
        "en": "Transjakarta adds buses on BW1 for holidays like Lebaran",
        "id": "Transjakarta nambah bus BW1 pas libur kayak Lebaran"
      },
      {
        "en": "Other routes: BW2 Monas, BW4 Skyscrapers, BW9 Kota Tua to PIK",
        "id": "Rute lain: BW2 Monas, BW4 Pencakar Langit, BW9 Kota Tua ke PIK"
      }
    ],
    "sources": {
      "en": "Sources: Jakarta Smart City, detikNews, Kompas TV (Mar 2026). Stops change: check the TJ app. Checked Dec 2026.",
      "id": "Sumber: Jakarta Smart City, detikNews, Kompas TV (Mar 2026). Halte bisa berubah: cek app TJ. Dicek Des 2026."
    },
    "start": {
      "en": "Directions to Museum Nasional",
      "id": "Arah ke Museum Nasional"
    },
    "destination": "Museum Nasional, Jakarta"
  },
  {
    "slug": "open-top-tour",
    "chip": "TJ",
    "object": "transjakarta-bus",
    "tag": "price",
    "hero": "open_top.jpg",
    "name": {
      "en": "Open Top Tour",
      "id": "Open Top Tour"
    },
    "line": {
      "en": "Open-top double-decker",
      "id": "Bus tingkat atap terbuka"
    },
    "title": {
      "en": "Open Top Tour",
      "id": "Open Top Tour"
    },
    "via": {
      "en": "Jakarta Batavia · Sarinah to Kota Tua",
      "id": "Jakarta Batavia · Sarinah ke Kota Tua"
    },
    "lead": {
      "en": "A double-decker with no roof. Four themed routes; the newest runs from Sarinah to Kota Tua.",
      "id": "Bus tingkat tanpa atap. Ada empat rute bertema; yang paling baru dari Sarinah ke Kota Tua."
    },
    "stats": [
      {
        "value": {
          "en": "Rp75rb",
          "id": "Rp75rb"
        },
        "label": {
          "en": "per person",
          "id": "per orang"
        }
      },
      {
        "value": {
          "en": "4",
          "id": "4"
        },
        "label": {
          "en": "routes",
          "id": "rute"
        }
      },
      {
        "value": {
          "en": "3",
          "id": "3"
        },
        "label": {
          "en": "trips a day (Batavia)",
          "id": "jadwal sehari (Batavia)"
        }
      }
    ],
    "see": [
      {
        "en": "Jakarta Batavia: Sarinah to Kota Tua, with a history audio guide",
        "id": "Jakarta Batavia: Sarinah ke Kota Tua, pakai audio guide sejarah"
      },
      {
        "en": "Jakarta Skyline: Sudirman and Thamrin at sunset or night",
        "id": "Jakarta Skyline: Sudirman dan Thamrin pas sunset atau malam"
      },
      {
        "en": "An Open Top Tour stamp to collect at TJStore Pos Bloc or Ratu Plaza",
        "id": "Stempel Open Top Tour di TJStore Pos Bloc atau Ratu Plaza"
      }
    ],
    "fleetTitle": {
      "en": "The fleet",
      "id": "Armadanya"
    },
    "fleetFile": {
      "en": "fleet_ot.jpg",
      "id": "armada_ot.jpg"
    },
    "photo": null,
    "photoAlt": {
      "en": "A Transjakarta open-top double-decker",
      "id": "Bus tingkat atap terbuka Transjakarta"
    },
    "photoNote": {
      "en": "No free-licence photo of the open-top bus yet: ask Transjakarta or take one on the ride.",
      "id": "Belum ada foto berlisensi bebas buat bus atap terbukanya: minta izin Transjakarta atau foto sendiri pas naik."
    },
    "facts": [
      {
        "en": "Batavia leaves at 16.00, 18.30 and 20.30, with one bus at first",
        "id": "Batavia berangkat 16.00, 18.30, dan 20.30, awalnya satu bus"
      },
      {
        "en": "Buy tickets in the TJ app: Tiket, then Open Top Tour",
        "id": "Beli tiket di app TJ: Tiket, lalu Open Top Tour"
      },
      {
        "en": "Trips often sell out before they leave",
        "id": "Tiketnya sering habis sebelum berangkat"
      }
    ],
    "sources": {
      "en": "Sources: RRI, Katadata (Nov 2026), Gebrak, Antara, CNA. Checked Dec 2026.",
      "id": "Sumber: RRI, Katadata (Nov 2026), Gebrak, Antara, CNA. Dicek Des 2026."
    },
    "start": {
      "en": "Directions to Sarinah",
      "id": "Arah ke Sarinah"
    },
    "destination": "Sarinah, Jakarta",
    "notice": {
      "title": {
        "en": "Heads up",
        "id": "Info"
      },
      "body": {
        "en": "Trips often sell out. Buy your ticket in the TJ app before you head out.",
        "id": "Tiketnya sering habis. Beli dulu di app TJ sebelum berangkat."
      },
      "source": {
        "en": "Source: CNA · checked Dec 2026",
        "id": "Sumber: CNA · dicek Des 2026"
      }
    }
  },
  {
    "slug": "mrt-layang",
    "chip": "MRT",
    "object": "mrt",
    "tag": null,
    "hero": "mrt_layang.jpg",
    "name": {
      "en": "MRT skyway",
      "id": "MRT layang"
    },
    "line": {
      "en": "7 elevated stations",
      "id": "7 stasiun layang"
    },
    "title": {
      "en": "MRT skyway",
      "id": "MRT layang"
    },
    "via": {
      "en": "Lebak Bulus to ASEAN",
      "id": "Lebak Bulus ke ASEAN"
    },
    "lead": {
      "en": "The MRT runs above the road for about 10 km, then dives underground after ASEAN.",
      "id": "MRT jalan di atas jalan raya sekitar 10 km, terus masuk bawah tanah setelah ASEAN."
    },
    "stats": [
      {
        "value": {
          "en": "±10 km",
          "id": "±10 km"
        },
        "label": {
          "en": "elevated",
          "id": "jalur layang"
        }
      },
      {
        "value": {
          "en": "7",
          "id": "7"
        },
        "label": {
          "en": "elevated stations",
          "id": "stasiun layang"
        }
      },
      {
        "value": {
          "en": "14 m",
          "id": "14 m"
        },
        "label": {
          "en": "platform at ASEAN",
          "id": "tinggi peron ASEAN"
        }
      }
    ],
    "see": [
      {
        "en": "Fatmawati, Cipete Raya, Haji Nawi and Blok A from above",
        "id": "Fatmawati, Cipete Raya, Haji Nawi, dan Blok A dari atas"
      },
      {
        "en": "Real rubber stamps at Cipete Raya, Haji Nawi and Blok A",
        "id": "Stempel karet beneran di Cipete Raya, Haji Nawi, dan Blok A"
      },
      {
        "en": "ASEAN station links to Halte CSW and Jalur Langit",
        "id": "Stasiun ASEAN nyambung ke Halte CSW dan Jalur Langit"
      }
    ],
    "fleetTitle": {
      "en": "The fleet",
      "id": "Armadanya"
    },
    "fleetFile": {
      "en": "fleet_mrt.jpg",
      "id": "armada_mrt.jpg"
    },
    "photo": {
      "file": "Ratangga_in_the_front_of_Plaza_Blok_M.jpg",
      "author": "VulcanSphere",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "page": "https://commons.wikimedia.org/wiki/File:Ratangga_in_the_front_of_Plaza_Blok_M.jpg"
    },
    "photoAlt": {
      "en": "A Ratangga train at the elevated Blok M station, beside Plaza Blok M",
      "id": "Kereta Ratangga di stasiun layang Blok M, sebelah Plaza Blok M"
    },
    "photoNote": {
      "en": "Blok M station sits right beside Plaza Blok M.",
      "id": "Stasiun Blok M persis di sebelah Plaza Blok M."
    },
    "facts": [
      {
        "en": "Built by Nippon Sharyo in Toyokawa, Japan",
        "id": "Dibuat Nippon Sharyo di Toyokawa, Jepang"
      },
      {
        "en": "16 trains of 6 cars, 96 cars in all",
        "id": "16 rangkaian isi 6 kereta, total 96"
      },
      {
        "en": "In service since 24 March 2019",
        "id": "Beroperasi sejak 24 Maret 2019"
      }
    ],
    "sources": {
      "en": "Sources: Indonesia Baik, CNBC Indonesia, Wikipedia, Bisnis. Checked Dec 2026.",
      "id": "Sumber: Indonesia Baik, CNBC Indonesia, Wikipedia, Bisnis. Dicek Des 2026."
    },
    "start": {
      "en": "Directions to Lebak Bulus",
      "id": "Arah ke Lebak Bulus"
    },
    "destination": "Lebak Bulus, Jakarta"
  },
  {
    "slug": "koridor-9",
    "chip": "TJ 9",
    "object": "transjakarta-bus",
    "tag": null,
    "hero": "koridor_9.jpg",
    "name": {
      "en": "Pinang Ranti to Pluit",
      "id": "Pinang Ranti ke Pluit"
    },
    "line": {
      "en": "Articulated buses, longest BRT",
      "id": "Bus gandeng, koridor terpanjang"
    },
    "title": {
      "en": "Pinang Ranti to Pluit",
      "id": "Pinang Ranti ke Pluit"
    },
    "via": {
      "en": "Corridor 9",
      "id": "Koridor 9"
    },
    "lead": {
      "en": "Transjakarta's longest corridor, from East Jakarta to the north coast.",
      "id": "Koridor terpanjang Transjakarta, dari Jakarta Timur sampai pesisir utara."
    },
    "stats": [
      {
        "value": {
          "en": "±29 km",
          "id": "±29 km"
        },
        "label": {
          "en": "long",
          "id": "panjang"
        }
      },
      {
        "value": {
          "en": "26",
          "id": "26"
        },
        "label": {
          "en": "stops",
          "id": "halte"
        }
      },
      {
        "value": {
          "en": "24 h",
          "id": "24 jam"
        },
        "label": {
          "en": "every day",
          "id": "tiap hari"
        }
      }
    ],
    "see": [
      {
        "en": "East, South, West and North Jakarta in one ride",
        "id": "Jakarta Timur, Selatan, Barat, dan Utara dalam sekali jalan"
      },
      {
        "en": "Cawang and Pancoran, then the Semanggi interchange",
        "id": "Cawang dan Pancoran, lalu simpang Semanggi"
      },
      {
        "en": "The end at Pluit, by Pluit Village mall",
        "id": "Ujungnya di Pluit, dekat mal Pluit Village"
      }
    ],
    "fleetTitle": {
      "en": "The fleet",
      "id": "Armadanya"
    },
    "fleetFile": {
      "en": "fleet_9.jpg",
      "id": "armada_9.jpg"
    },
    "photo": {
      "file": "Transjakarta_Corridor_9_at_Pluit.jpg",
      "author": "NFarras",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "page": "https://commons.wikimedia.org/wiki/File:Transjakarta_Corridor_9_at_Pluit.jpg"
    },
    "photoAlt": {
      "en": "A Transjakarta bus pulling into Halte Pluit, the north end of Corridor 9",
      "id": "Bus Transjakarta masuk Halte Pluit, ujung utara Koridor 9"
    },
    "photoNote": {
      "en": "Halte Pluit, the north end of the line.",
      "id": "Halte Pluit, ujung utara jalurnya."
    },
    "facts": [
      {
        "en": "Articulated buses: two cars joined by a bellows",
        "id": "Bus gandeng: dua badan bus disambung"
      },
      {
        "en": "Many are Zhongtong gas buses run by DAMRI",
        "id": "Banyak yang bus gas Zhongtong punya DAMRI"
      },
      {
        "en": "Electric buses run here too",
        "id": "Bus listrik juga lewat sini"
      }
    ],
    "sources": {
      "en": "Sources: GNFI (Transjakarta), Jendela360, Glints, Metro TV. Checked Dec 2026.",
      "id": "Sumber: GNFI (Transjakarta), Jendela360, Glints, Metro TV. Dicek Des 2026."
    },
    "start": {
      "en": "Directions to Terminal Pinang Ranti",
      "id": "Arah ke Terminal Pinang Ranti"
    },
    "destination": "Terminal Pinang Ranti, Jakarta"
  },
  {
    "slug": "lengkung-kuningan",
    "chip": "LRT",
    "object": "lrt",
    "tag": null,
    "hero": "lrt_kuningan.jpg",
    "name": {
      "en": "LRT Kuningan curve",
      "id": "Lengkung LRT Kuningan"
    },
    "line": {
      "en": "148 m bridge, 115 m radius",
      "id": "Jembatan 148 m, radius 115 m"
    },
    "title": {
      "en": "The Kuningan curve",
      "id": "Lengkung Kuningan"
    },
    "via": {
      "en": "LRT Jabodebek · Pancoran to Kuningan",
      "id": "LRT Jabodebek · Pancoran ke Kuningan"
    },
    "lead": {
      "en": "A 148 m concrete bridge that swings the LRT from Gatot Subroto into Rasuna Said.",
      "id": "Jembatan beton 148 m yang belokin LRT dari Gatot Subroto ke Rasuna Said."
    },
    "stats": [
      {
        "value": {
          "en": "148 m",
          "id": "148 m"
        },
        "label": {
          "en": "main span",
          "id": "bentang utama"
        }
      },
      {
        "value": {
          "en": "115 m",
          "id": "115 m"
        },
        "label": {
          "en": "curve radius",
          "id": "radius lengkung"
        }
      },
      {
        "value": {
          "en": "2",
          "id": "2"
        },
        "label": {
          "en": "MURI records",
          "id": "rekor MURI"
        }
      }
    ],
    "see": [
      {
        "en": "The turn from Jalan Gatot Subroto into Jalan HR Rasuna Said",
        "id": "Belokan dari Jalan Gatot Subroto ke Jalan HR Rasuna Said"
      },
      {
        "en": "No pillar in the middle: one span over the junction and the toll road",
        "id": "Tanpa tiang di tengah: satu bentang di atas simpang dan tol"
      },
      {
        "en": "The train slows right down on the bend",
        "id": "Keretanya melambat banget di tikungan"
      }
    ],
    "fleetTitle": {
      "en": "The bridge",
      "id": "Jembatannya"
    },
    "fleetFile": {
      "en": "lengkung_kuningan.jpg",
      "id": "lengkung_kuningan.jpg"
    },
    "photo": {
      "file": "Kuningan_Bridge_from_LRT_Cockpit.jpg",
      "author": "NFarras",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "page": "https://commons.wikimedia.org/wiki/File:Kuningan_Bridge_from_LRT_Cockpit.jpg"
    },
    "photoAlt": {
      "en": "The Kuningan curve seen from an LRT driver's cab",
      "id": "Lengkung Kuningan dilihat dari kabin masinis LRT"
    },
    "photoNote": {
      "en": "The view from the driver's cab on the curve. The bridge sits above the inner-city toll flyover.",
      "id": "Pemandangan dari kabin masinis di tikungan. Jembatannya ada di atas flyover tol dalam kota."
    },
    "facts": [
      {
        "en": "Designed by engineer Arvila Delitriana",
        "id": "Dirancang insinyur Arvila Delitriana"
      },
      {
        "en": "A concrete box girder of 9,688.8 tonnes",
        "id": "Box girder beton seberat 9.688,8 ton"
      },
      {
        "en": "Last section cast on 11 November 2019",
        "id": "Pengecoran terakhir 11 November 2019"
      }
    ],
    "sources": {
      "en": "Sources: detikFinance, Bisnis, Republika, The Jakarta Post, VOI. Checked Dec 2026.",
      "id": "Sumber: detikFinance, Bisnis, Republika, The Jakarta Post, VOI. Dicek Des 2026."
    },
    "start": {
      "en": "Directions to Pancoran LRT",
      "id": "Arah ke LRT Pancoran"
    },
    "destination": "Pancoran LRT, Jakarta"
  }
]
