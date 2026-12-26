import type { Locale } from "@/i18n/routing";

import {
  type LocalizedLocation,
  type LocalizedVisitInformation,
  type Location,
  type PathfinderLocationSummary,
  VISIT_INFO_LOCALIZED_KEYS,
} from "./location-meta";

type LocationSeed = Omit<Location, "images"> & { imageCount?: number };

// Coordinates audited against named map features and published field coordinates.
const locationSeeds: LocationSeed[] = [
  {
    id: "tangga-seratus",
    category: "sejarah-rekreasi",
    lat: 1.7445,
    lng: 98.7778,
    description: {
      en: "Climb 298 steps through a setting rich in local history. At the top, you will find sweeping sea views, a Japanese-era cave, and a former Dutch waterworks building.",
      id: "Naiki 298 anak tangga sambil menyusuri jejak sejarah setempat. Di puncak, kamu akan menemukan panorama laut, gua peninggalan Jepang, dan bangunan bekas perusahaan air minum Belanda.",
    },
    name: "Tangga Seratus",
    imageCount: 2,
  },
  {
    id: "pantai-ujung-sibolga",
    category: "bahari",
    lat: 1.7431585,
    lng: 98.7734728,
    description: {
      en: "Pantai Pajus offers soft sand and gentle waves for an easy seaside escape. Swim, relax by the shore, or stay to watch the sunset.",
      id: "Pantai Pajus menawarkan pasir lembut dan ombak tenang untuk bersantai di tepi laut. Kamu bisa bermain air, duduk menikmati suasana, atau menunggu matahari terbenam.",
    },
    name: "Pantai Ujung Sibolga (Pajus)",
    imageCount: 2,
  },
  {
    id: "pantai-pelabuhan-lama",
    category: "sejarah-rekreasi",
    lat: 1.7407041,
    lng: 98.7741551,
    address:
      "Jl. Com. Yos Sudarso, Kota Beringin, Sibolga Kota, Kota Sibolga, Sumatera Utara",
    description: {
      en: "Sibolga's former port has become a waterfront recreation area overlooking Tapian Nauli Bay. Its promenade, historic setting, sunset views, and nearby food stalls make it an easy stop in the city center.",
      id: "Bekas pelabuhan Kota Sibolga ini telah menjadi kawasan rekreasi tepi laut yang menghadap Teluk Tapian Nauli. Jalur pejalan kaki, suasana bersejarah, pemandangan matahari terbenam, dan kuliner di sekitarnya menjadikannya tempat singgah yang mudah dijangkau dari pusat kota.",
    },
    visitInfo: {
      admission: { en: "Free*", id: "Gratis*" },
      bestTime: { en: "Late afternoon, 5–7 PM", id: "Sore, 17.00–19.00 WIB" },
      visitDuration: { en: "About 1–2 hours", id: "Sekitar 1–2 jam" },
    },
    activities: [
      {
        en: "Enjoy the panorama of Tapian Nauli Bay",
        id: "Menikmati panorama Teluk Tapian Nauli",
      },
      { en: "Walk along the waterfront", id: "Berjalan di kawasan tepi laut" },
      { en: "Take photographs", id: "Berfoto" },
      { en: "Watch the sunset", id: "Menikmati matahari terbenam" },
      { en: "Explore nearby food stalls", id: "Menikmati kuliner sekitar" },
    ],
    facilities: [
      { en: "Parking", id: "Area parkir" },
      { en: "Seating", id: "Tempat duduk" },
      { en: "Pedestrian area", id: "Area pejalan kaki" },
      { en: "Food stalls", id: "Warung kuliner" },
      { en: "Public toilet", id: "Toilet umum" },
    ],
    notes: [
      {
        en: "Parking arrangements may vary by area.",
        id: "Pengaturan parkir dapat berbeda di setiap area.",
      },
    ],
    name: "Pantai Pelabuhan Lama",
    imageCount: 3,
  },
  {
    id: "pulau-poncan",
    category: "bahari",
    lat: 1.710590627,
    lng: 98.764286518,
    description: {
      en: "Pulau Poncan is a small island destination off Sibolga with clear water, beaches, and a relaxed marine atmosphere. Visitors commonly arrive by boat for swimming, snorkeling, fishing, and a day away from the city.",
      id: "Pulau Poncan merupakan destinasi pulau kecil di lepas pantai Sibolga dengan air jernih, pantai, dan suasana bahari yang tenang. Pengunjung umumnya datang dengan perahu untuk berenang, snorkeling, memancing, dan menikmati waktu jauh dari keramaian kota.",
    },
    address: "Kota Sibolga, Sumatera Utara",
    visitInfo: {
      bestTime: { en: "Morning to midday", id: "Pagi hingga siang hari" },
      visitDuration: { en: "About 3–5 hours", id: "Sekitar 3–5 jam" },
    },
    activities: [
      { en: "Swim", id: "Berenang" },
      { en: "Snorkel or dive", id: "Snorkeling atau menyelam" },
      { en: "Fish", id: "Memancing" },
      { en: "Take photographs", id: "Berfoto" },
      {
        en: "Travel around the island by boat",
        id: "Berperahu di sekitar pulau",
      },
    ],
    facilities: [
      { en: "Accommodation", id: "Penginapan" },
      { en: "Ferry and boat access", id: "Akses feri dan perahu" },
      { en: "Beach area", id: "Area pantai" },
    ],
    name: "Pulau Poncan",
    imageCount: 2,
  },
  {
    id: "bukit-panomboman",
    category: "alam-panorama",
    lat: 1.7571859,
    lng: 98.7717777,
    address: "Mela I, Tapian Nauli, Kabupaten Tapanuli Tengah, Sumatera Utara",
    description: {
      en: "Bukit Panomboman is a hillside viewpoint with broad views over Sibolga, Tapian Nauli Bay, and the surrounding coastline. The cafés and seating areas make it especially popular near sunset.",
      id: "Bukit Panomboman merupakan titik pandang di perbukitan dengan panorama luas Kota Sibolga, Teluk Tapian Nauli, dan garis pantai di sekitarnya. Kafe dan area duduk membuat tempat ini ramai dikunjungi menjelang matahari terbenam.",
    },
    visitInfo: {
      openingHours: { en: "Open to the public*", id: "Terbuka untuk umum*" },
      bestTime: { en: "Late afternoon, 5–7 PM", id: "Sore, 17.00–19.00 WIB" },
      visitDuration: { en: "About 1–2 hours", id: "Sekitar 1–2 jam" },
    },
    activities: [
      {
        en: "View the city and bay panorama",
        id: "Menikmati panorama kota dan teluk",
      },
      { en: "Watch the sunset", id: "Menikmati matahari terbenam" },
      { en: "Visit a café", id: "Bersantai di kafe" },
      { en: "Take photographs", id: "Berfoto" },
    ],
    facilities: [
      { en: "Parking", id: "Area parkir" },
      { en: "Cafés", id: "Kafe" },
      { en: "Seating", id: "Tempat duduk" },
      { en: "Relaxation area", id: "Area bersantai" },
    ],
    notes: [
      {
        en: "Access and operating times follow the management of the venue or café.",
        id: "Akses dan waktu operasional mengikuti pengelola tempat atau kafe.",
      },
    ],
    name: "Bukit Panomboman",
    imageCount: 4,
  },
  {
    id: "pantai-pandaratan-pondok-batu",
    category: "bahari",
    lat: 1.7197222,
    lng: 98.7836111,
    description: {
      en: "This quiet, unspoiled beach is known for its white sand and exceptionally clear water. At the right time, you may also spot starfish along the shore.",
      id: "Pantai yang tenang dan masih alami ini dikenal dengan pasir putih serta air laut yang sangat jernih. Pada waktu yang tepat, kamu juga dapat menjumpai bintang laut di sekitar pantai.",
    },
    name: "Pantai Pandaratan Pondok Batu",
    imageCount: 2,
  },
  {
    id: "benteng-jepang-bukit-ketapang",
    category: "sejarah-rekreasi",
    lat: 1.748,
    lng: 98.772,
    description: {
      en: "Explore six Japanese-era fortifications while taking in elevated views of Sibolga and Tapian Nauli Bay. The hill is especially memorable at sunset.",
      id: "Jelajahi enam benteng peninggalan Jepang sambil menikmati panorama Kota Sibolga dan Teluk Tapian Nauli dari ketinggian. Bukit ini terasa semakin istimewa saat matahari terbenam.",
    },
    name: "Benteng Jepang (Bukit Ketapang)",
    imageCount: 2,
  },
  {
    id: "batu-lubang-sibolga",
    category: "sejarah-rekreasi",
    lat: 1.7655116,
    lng: 98.7971256,
    description: {
      en: "This Dutch-era tunnel offers a glimpse into the area's past. A small waterfall beside it adds to the site's distinctive, slightly mysterious atmosphere.",
      id: "Terowongan peninggalan Belanda ini menyimpan jejak sejarah kawasan. Air terjun kecil di sampingnya menambah suasana khas yang sedikit misterius.",
    },
    name: "Batu Lubang Sibolga",
    imageCount: 2,
  },
  {
    id: "air-terjun-sihobuk",
    category: "alam-panorama",
    lat: 1.7301132,
    lng: 98.8262,
    description: {
      en: "This 12–17-meter waterfall flows into a natural pool that is inviting for a refreshing swim. Its relaxed setting makes it a popular choice for families.",
      id: "Air terjun setinggi sekitar 12–17 meter ini mengalir ke kolam alami yang nyaman untuk bermain air. Suasananya yang santai menjadikannya pilihan populer bagi keluarga.",
    },
    name: "Air Terjun Sihobuk",
    imageCount: 2,
  },
  {
    id: "bukit-tor-simarbarimbing",
    category: "alam-panorama",
    lat: 1.752,
    lng: 98.785,
    description: {
      en: "The route to this hill passes through a distinctive Nias community. From the summit, broad views over Sibolga reward the journey.",
      id: "Perjalanan menuju bukit ini melewati perkampungan masyarakat Nias yang khas. Setibanya di puncak, kamu akan disambut panorama luas Sibolga.",
    },
    name: "Bukit Tor Simarbarimbing",
    imageCount: 2,
  },
  {
    id: "pantai-kalangan-indah",
    category: "bahari",
    lat: 1.6672222,
    lng: 98.8280556,
    description: {
      en: "Set within a bay, this white-sand beach has gentle waves suited to family recreation. It is equally inviting for a quiet rest in the sea breeze.",
      id: "Berada di kawasan teluk, pantai berpasir putih ini memiliki ombak tenang yang cocok untuk rekreasi keluarga. Tempat ini juga nyaman untuk bersantai sambil menikmati angin laut.",
    },
    name: "Pantai Kalangan Indah",
    imageCount: 2,
  },
  {
    id: "pasir-putih-pandaratan",
    category: "bahari",
    lat: 1.7191,
    lng: 98.7842,
    description: {
      en: "Part of the same coastal area as Pondok Batu, this beach offers a broad stretch of white sand and a quieter atmosphere away from the crowds.",
      id: "Masih berada di kawasan pesisir Pondok Batu, pantai ini menawarkan hamparan pasir putih yang luas dan suasana yang lebih tenang, jauh dari keramaian.",
    },
    name: "Pasir Putih Pandaratan",
    imageCount: 2,
  },
  {
    id: "pulo-bangke",
    category: "bahari",
    lat: 1.73,
    lng: 98.76,
    description: {
      en: "This small island retains much of its natural beauty. Visit at low tide to explore more of its shoreline.",
      id: "Pulau kecil ini masih mempertahankan keindahan alaminya. Datanglah saat air laut surut agar kamu dapat menjelajahi garis pantainya dengan lebih leluasa.",
    },
    name: "Pulo Bangke",
    imageCount: 2,
  },
  {
    id: "air-terjun-labuhan-sonang",
    category: "alam-panorama",
    lat: 1.7,
    lng: 98.76,
    description: {
      en: "Although part of its flow supplies clean water, this area retains a peaceful natural character. A waterfall, beach, and surrounding hills come together in one landscape.",
      id: "Meski sebagian alirannya dimanfaatkan sebagai sumber air bersih, kawasan ini tetap memiliki suasana alami yang menenangkan. Air terjun, pantai, dan perbukitan berpadu dalam satu bentang alam.",
    },
    name: "Air Terjun Labuhan Sonang",
    imageCount: 2,
  },
  {
    id: "puncak-gm-panggabean",
    category: "sejarah-rekreasi",
    lat: 1.745,
    lng: 98.79,
    description: {
      en: "Alongside elevated views of Sibolga, this peak features a memorial with seven statues honoring local fighters. It brings scenery and history together in one visit.",
      id: "Selain menawarkan panorama Kota Sibolga dari ketinggian, puncak ini memiliki monumen perjuangan dengan tujuh patung pejuang. Pemandangan dan sejarah berpadu dalam satu kunjungan.",
    },
    name: "Puncak GM Panggabean",
    imageCount: 2,
  },
  {
    id: "pulau-kalimantung-na-menek",
    category: "bahari",
    lat: 1.5615309,
    lng: 98.5764404,
    address:
      "Kecamatan Tapian Nauli, Kabupaten Tapanuli Tengah, Sumatera Utara",
    description: {
      en: "Pulau Kalimantung Na Menek is a small island with white sand, clear water, and a quiet tropical setting. It is commonly visited by boat as part of a marine trip around the Mursala island group.",
      id: "Pulau Kalimantung Na Menek merupakan pulau kecil dengan pasir putih, air jernih, dan suasana tropis yang tenang. Pulau ini umumnya dikunjungi dengan perahu sebagai bagian dari perjalanan bahari di gugusan Kepulauan Mursala.",
    },
    visitInfo: {
      bestTime: { en: "Morning to midday", id: "Pagi hingga siang hari" },
      visitDuration: { en: "About 3–5 hours", id: "Sekitar 3–5 jam" },
    },
    activities: [
      { en: "Enjoy the island panorama", id: "Menikmati panorama pulau" },
      { en: "Swim", id: "Berenang" },
      { en: "Snorkel", id: "Snorkeling" },
      { en: "Take photographs", id: "Berfoto" },
      { en: "Relax on the beach", id: "Bersantai di pantai" },
    ],
    facilities: [
      { en: "Tour boats", id: "Perahu wisata" },
      { en: "Boat landing area", id: "Area sandar perahu" },
      {
        en: "Life jackets, depending on the operator",
        id: "Pelampung, tergantung operator",
      },
    ],
    name: "Pulau Kalimantung Na Menek",
    imageCount: 4,
  },
  {
    id: "air-terjun-mursala",
    category: "alam-panorama",
    lat: 1.6366,
    lng: 98.5107,
    description: {
      en: "One of Central Tapanuli's best-known natural landmarks, this rare waterfall drops from an island cliff directly toward the sea. The surrounding area was also used as a filming location for King Kong (2005).",
      id: "Salah satu ikon alam Tapanuli Tengah ini memiliki air terjun langka yang mengalir dari tebing pulau langsung menuju laut. Kawasan sekitarnya juga pernah menjadi lokasi pengambilan gambar film King Kong (2005).",
    },
    name: "Air Terjun Mursala",
    imageCount: 2,
  },
  {
    id: "pulau-badalu",
    category: "bahari",
    lat: 1.62,
    lng: 98.52,
    description: {
      en: "Clear water, colorful fish, and well-preserved coral make this island a rewarding destination for snorkeling and diving.",
      id: "Air yang jernih, ikan berwarna-warni, dan terumbu karang yang masih terjaga menjadikan pulau ini destinasi menarik untuk snorkeling dan menyelam.",
    },
    name: "Pulau Badalu",
    imageCount: 2,
  },
  {
    id: "blue-spot-mursala",
    category: "bahari",
    lat: 1.638,
    lng: 98.506,
    description: {
      en: "Known for intensely blue, clear water, this spot is about five minutes by boat from Mursala Waterfall. It is striking in photographs, but visitors should remain cautious of the strong current.",
      id: "Dikenal dengan air laut yang biru dan sangat jernih, tempat ini berjarak sekitar lima menit dengan perahu dari Air Terjun Mursala. Pemandangannya menarik untuk difoto, tetapi kamu perlu berhati-hati terhadap arus yang cukup kuat.",
    },
    name: "Blue Spot Mursala",
    imageCount: 2,
  },
  {
    id: "pantai-pulau-putri",
    category: "bahari",
    lat: 1.645,
    lng: 98.5975,
    description: {
      en: "White sand, clear water, and rows of coconut palms shape this tropical beach. Visitors can snorkel, camp, or simply relax by the shore.",
      id: "Pasir putih, laut jernih, dan deretan pohon kelapa membentuk suasana tropis di pantai ini. Kamu dapat snorkeling, berkemah, atau sekadar bersantai di tepi pantai.",
    },
    name: "Pantai Pulau Putri",
    imageCount: 2,
  },
  {
    id: "pantai-pandan",
    category: "bahari",
    lat: 1.6788889,
    lng: 98.8269444,
    address:
      "Jl. Sibolga - Padang Sidempuan No.92, Kec. Pandan, Kabupaten Tapanuli Tengah, Sumatera Utara",
    description: {
      en: "Pantai Pandan is an accessible beach in the Tapanuli Tengah capital area, known for its broad shoreline, gentle waves, and food stalls serving seafood. It is suited to a relaxed stop with family or friends.",
      id: "Pantai Pandan merupakan pantai yang mudah dijangkau di kawasan ibu kota Tapanuli Tengah, dikenal dengan garis pantai yang luas, ombak yang relatif tenang, serta warung yang menyajikan hidangan laut. Tempat ini cocok untuk bersantai bersama keluarga atau teman.",
    },
    visitInfo: {
      openingHours: { en: "Open 24 hours*", id: "Buka 24 jam*" },
      bestTime: { en: "Morning or late afternoon", id: "Pagi atau sore hari" },
      visitDuration: { en: "About 1–2 hours", id: "Sekitar 1–2 jam" },
    },
    activities: [
      { en: "Enjoy the coastal panorama", id: "Menikmati panorama pantai" },
      { en: "Relax by the shore", id: "Bersantai di tepi pantai" },
      { en: "Take photographs", id: "Berfoto" },
      { en: "Try local seafood", id: "Menikmati hidangan laut" },
      { en: "Watch the sunset", id: "Menikmati matahari terbenam" },
    ],
    facilities: [
      { en: "Parking", id: "Area parkir" },
      { en: "Toilet", id: "Toilet" },
      { en: "Gazebos", id: "Gazebo" },
      { en: "Food stalls", id: "Warung makan" },
      { en: "Nearby accommodation", id: "Penginapan sekitar" },
    ],
    name: "Pantai Pandan",
    imageCount: 5,
  },
  {
    id: "pantai-binasi",
    category: "bahari",
    lat: 1.898105422,
    lng: 98.549738043,
    description: {
      en: "This fine-sand beach in West Sorkam is known for memorable sunset views. A row of pine trees along the shore adds shade and a peaceful atmosphere.",
      id: "Pantai berpasir halus di Sorkam Barat ini dikenal dengan pemandangan matahari terbenam yang memukau. Deretan pohon pinus di tepinya menambah keteduhan dan suasana tenang.",
    },
    name: "Pantai Binasi",
    imageCount: 2,
  },
  {
    id: "kampung-pelangi",
    category: "tematik",
    lat: 1.7378488,
    lng: 98.77666,
    address: "Pasar Belakang, Sibolga Kota, Kota Sibolga, Sumatera Utara",
    description: {
      en: "Kampung Pelangi is a colorful coastal neighborhood in Sibolga. Painted homes and the Rainbow Bridge create a distinctive walking and photography stop while offering a glimpse of everyday life in a waterfront settlement.",
      id: "Kampung Pelangi merupakan permukiman pesisir berwarna-warni di Sibolga. Rumah-rumah yang dicat cerah dan Jembatan Pelangi menciptakan suasana khas untuk berjalan kaki dan berfoto sambil melihat kehidupan sehari-hari masyarakat pesisir.",
    },
    visitInfo: {
      admission: { en: "Free", id: "Gratis" },
      bestTime: { en: "Morning or late afternoon", id: "Pagi atau sore hari" },
      visitDuration: { en: "About 30–60 minutes", id: "Sekitar 30–60 menit" },
    },
    activities: [
      { en: "Walk through the neighborhood", id: "Berjalan menyusuri kampung" },
      { en: "See the colorful homes", id: "Melihat rumah warna-warni" },
      {
        en: "Take photographs at Rainbow Bridge",
        id: "Berfoto di Jembatan Pelangi",
      },
      {
        en: "Observe the coastal settlement",
        id: "Melihat suasana permukiman pesisir",
      },
      {
        en: "Experience local daily life",
        id: "Mengenal kehidupan masyarakat setempat",
      },
    ],
    facilities: [
      { en: "Pedestrian access", id: "Akses pejalan kaki" },
      { en: "Photo spots", id: "Spot foto" },
    ],
    name: "Kampung Pelangi",
    imageCount: 2,
  },
  {
    id: "pulau-mursala",
    category: "bahari",
    lat: 1.6673976,
    lng: 98.4732718,
    address:
      "Kecamatan Tapian Nauli, Kabupaten Tapanuli Tengah, Sumatera Utara",
    description: {
      en: "Pulau Mursala is a large island west of Tapanuli Tengah, recognized for its dramatic cliffs, clear sea, and the waterfall that drops toward the ocean. Reaching it requires a boat trip and suitable sea conditions.",
      id: "Pulau Mursala merupakan pulau besar di sebelah barat Tapanuli Tengah yang dikenal dengan tebing dramatis, laut jernih, dan air terjun yang mengalir menuju laut. Perjalanan ke pulau ini memerlukan perahu dan kondisi laut yang mendukung.",
    },
    visitInfo: {
      bestTime: { en: "Morning to midday", id: "Pagi hingga siang hari" },
      visitDuration: { en: "About 4–6 hours", id: "Sekitar 4–6 jam" },
    },
    activities: [
      { en: "See Mursala Waterfall", id: "Melihat Air Terjun Mursala" },
      { en: "Take photographs", id: "Berfoto" },
      { en: "Travel by boat", id: "Berperahu" },
      { en: "Relax in the island setting", id: "Bersantai di kawasan pulau" },
    ],
    facilities: [
      { en: "Tour boats", id: "Perahu wisata" },
      { en: "Boat landing area", id: "Area sandar perahu" },
      {
        en: "Life jackets, depending on the operator",
        id: "Pelampung, tergantung operator",
      },
    ],
    name: "Pulau Mursala",
    imageCount: 2,
  },
  {
    id: "pantai-batu-gajah",
    category: "bahari",
    lat: 1.6566578,
    lng: 98.831145,
    address:
      "Desa Hajoran Indah, Kecamatan Pandan, Kabupaten Tapanuli Tengah, Sumatera Utara",
    description: {
      en: "Pantai Batu Gajah is a coastal recreation area in Hajoran Indah whose signature rock formation resembles an elephant. The open shoreline and sea views make it a relaxed stop for families and photographers.",
      id: "Pantai Batu Gajah merupakan kawasan rekreasi pesisir di Hajoran Indah dengan formasi batu khas yang menyerupai gajah. Garis pantai terbuka dan pemandangan laut menjadikannya tempat santai bagi keluarga dan pencinta fotografi.",
    },
    visitInfo: {
      bestTime: { en: "Morning or late afternoon", id: "Pagi atau sore hari" },
      visitDuration: { en: "About 1–2 hours", id: "Sekitar 1–2 jam" },
    },
    activities: [
      { en: "Enjoy the coastal panorama", id: "Menikmati panorama pantai" },
      {
        en: "Photograph the elephant-shaped rock",
        id: "Berfoto dengan batu berbentuk gajah",
      },
      { en: "Relax by the shore", id: "Bersantai di tepi pantai" },
      { en: "Explore the coastline", id: "Menjelajahi kawasan pesisir" },
    ],
    facilities: [
      { en: "Parking", id: "Area parkir" },
      { en: "Gazebos", id: "Gazebo" },
      { en: "Toilet", id: "Toilet" },
      { en: "Food stalls", id: "Warung makan" },
    ],
    name: "Pantai Batu Gajah",
  },
  {
    id: "hotel-wisata-indah-sibolga",
    category: "akomodasi",
    lat: 1.7400176,
    lng: 98.7750961,
    address:
      "Jl. Brigjen Katamso No.51, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatera Utara 22522",
    description: {
      en: "A central hotel within walking distance of Sibolga's shops and waterfront, with an on-site restaurant and 24-hour front desk.",
      id: "Hotel di pusat kota yang dekat dari pertokoan dan tepi laut Sibolga, dilengkapi restoran serta resepsionis 24 jam.",
    },
    visitInfo: {
      checkIn: { en: "From 2 PM", id: "Mulai pukul 14.00 WIB" },
      checkOut: { en: "By 12 PM", id: "Sebelum pukul 12.00 WIB" },
      contact: "0813 6001 7738",
    },
    facilities: [
      { en: "Wi-Fi", id: "Wi-Fi" },
      { en: "Restaurant", id: "Restoran" },
      { en: "24-hour reception", id: "Resepsionis 24 jam" },
      { en: "Parking", id: "Area parkir" },
    ],
    name: "Hotel Wisata Indah Sibolga",
  },
  {
    id: "prima-indah-hotel",
    category: "akomodasi",
    lat: 1.7407333,
    lng: 98.7767853,
    address:
      "Jl. Brigjen Katamso No.45-A-B, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatera Utara 22521",
    description: {
      en: "A city-center stay near Pasar Baru's shops, eateries, and the waterfront, with breakfast included and air-conditioned rooms.",
      id: "Penginapan di pusat kota dekat pertokoan, rumah makan, dan tepi laut Pasar Baru, lengkap dengan sarapan dan kamar ber-AC.",
    },
    visitInfo: {
      checkIn: { en: "From 2 PM", id: "Mulai pukul 14.00 WIB" },
      checkOut: { en: "By 12 PM", id: "Sebelum pukul 12.00 WIB" },
      contact: "0822 7644 9784",
    },
    facilities: [
      { en: "Wi-Fi", id: "Wi-Fi" },
      { en: "Breakfast", id: "Sarapan" },
      { en: "24-hour reception", id: "Resepsionis 24 jam" },
      { en: "Parking", id: "Area parkir" },
      { en: "Air conditioning", id: "AC" },
    ],
    name: "Prima Indah Hotel",
  },
  {
    id: "hotel-sopo-holong",
    category: "akomodasi",
    lat: 1.745528,
    lng: 98.780833,
    address:
      "Jl. Dr. F. Lumban Tobing No.15, Huta Tonga-Tonga, Kec. Sibolga Utara, Kota Sibolga, Sumatera Utara 22513",
    description: {
      en: "A quiet hotel in northern Sibolga, a short ride from the city center, with on-site parking and non-smoking rooms.",
      id: "Hotel tenang di Sibolga Utara yang tak jauh dari pusat kota, dilengkapi area parkir dan kamar bebas rokok.",
    },
    visitInfo: {
      checkIn: { en: "From 2 PM", id: "Mulai pukul 14.00 WIB" },
      checkOut: { en: "By 12 PM", id: "Sebelum pukul 12.00 WIB" },
      contact: "0813 2227 795",
    },
    facilities: [
      { en: "Wi-Fi", id: "Wi-Fi" },
      { en: "Parking", id: "Area parkir" },
      { en: "Air conditioning", id: "AC" },
      { en: "Television", id: "Televisi" },
      { en: "Non-smoking area", id: "Area bebas rokok" },
      { en: "Reception", id: "Resepsionis" },
    ],
    name: "Hotel Sopo Holong",
  },
  {
    id: "satia-hotel",
    category: "akomodasi",
    lat: 1.7454883,
    lng: 98.780216,
    address:
      "Jl. Dr. F. Lumban Tobing No.11, Huta Tonga-Tonga, Kec. Sibolga Utara, Kota Sibolga, Sumatera Utara 22512",
    description: {
      en: "A full-service hotel in Sibolga Utara with an on-site restaurant, meeting room, and karaoke lounge — plus early noon check-in.",
      id: "Hotel lengkap di Sibolga Utara dengan restoran, ruang pertemuan, dan karaoke — tersedia check-in sejak pukul 12.00 WIB.",
    },
    visitInfo: {
      checkIn: { en: "From 12 PM", id: "Mulai pukul 12.00 WIB" },
      checkOut: { en: "By 12 PM", id: "Sebelum pukul 12.00 WIB" },
      contact: "0821 6120 9100",
    },
    facilities: [
      { en: "Wi-Fi", id: "Wi-Fi" },
      { en: "Restaurant", id: "Restoran" },
      { en: "24-hour reception", id: "Resepsionis 24 jam" },
      { en: "Parking", id: "Area parkir" },
      { en: "Meeting room", id: "Ruang pertemuan" },
      { en: "Karaoke", id: "Karaoke" },
      { en: "Air conditioning", id: "AC" },
    ],
    name: "Satia Hotel",
  },
  {
    id: "hotel-syariah-cn-darussalam",
    category: "akomodasi",
    lat: 1.7402981,
    lng: 98.7800015,
    address:
      "Jl. Imam Bonjol No.47, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatera Utara 22522",
    description: {
      en: "A sharia-oriented hotel on Jalan Imam Bonjol with family rooms, laundry service, and a meeting room right in central Sibolga.",
      id: "Hotel berkonsep syariah di Jalan Imam Bonjol dengan kamar keluarga, layanan laundry, dan ruang pertemuan di pusat Sibolga.",
    },
    visitInfo: {
      checkIn: { en: "From 2 PM", id: "Mulai pukul 14.00 WIB" },
      checkOut: { en: "By 12 PM", id: "Sebelum pukul 12.00 WIB" },
      contact: "0812 6036 1924",
    },
    facilities: [
      { en: "Wi-Fi", id: "Wi-Fi" },
      { en: "Parking", id: "Area parkir" },
      { en: "Restaurant", id: "Restoran" },
      { en: "24-hour reception", id: "Resepsionis 24 jam" },
      { en: "Air conditioning", id: "AC" },
      { en: "Family rooms", id: "Kamar keluarga" },
      { en: "Laundry", id: "Layanan laundry" },
      { en: "Meeting room", id: "Ruang pertemuan" },
    ],
    name: "Hotel Syariah CN Darussalam",
  },
  {
    id: "seafood-malaya",
    category: "kuliner",
    lat: 1.7408681,
    lng: 98.7778936,
    address:
      "Jl. S. Parman No.34, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatera Utara",
    description: {
      en: "Fresh coastal seafood served family-style in central Sibolga, with generous portions and plenty of room for groups.",
      id: "Hidangan laut segar ala pesisir di pusat Kota Sibolga, dengan porsi melimpah dan ruang lega untuk keluarga maupun rombongan.",
    },
    visitInfo: {
      openingHours: { en: "10 AM–10 PM*", id: "10.00–22.00 WIB*" },
      suitableFor: {
        en: "Families, groups, and visitors",
        id: "Keluarga, rombongan, dan wisatawan",
      },
      contact: "0813 7514 9833",
    },
    name: "Seafood Malaya",
    imageCount: 2,
  },
  {
    id: "ikan-bakar-sari-laut",
    category: "kuliner",
    lat: 1.7388599,
    lng: 98.7775481,
    address:
      "Jl. KH. Ahmad Dahlan, Aek Manis, Sibolga Selatan, Kota Sibolga, Sumatera Utara",
    description: {
      en: "An evening grill specializing in fresh fish and coastal seafood cooked to order, best shared around a full table.",
      id: "Tempat makan malam spesialis ikan bakar dan hidangan laut yang dimasak segar sesuai pesanan — paling nikmat disantap ramai-ramai.",
    },
    visitInfo: {
      openingHours: { en: "5:30–10 PM*", id: "17.30–22.00 WIB*" },
      suitableFor: {
        en: "Families, groups, and visitors",
        id: "Keluarga, rombongan, dan wisatawan",
      },
      contact: "0813 7570 6161",
    },
    name: "Ikan Bakar Sari Laut",
    imageCount: 2,
  },
  {
    id: "ikan-bakar-fukong",
    category: "kuliner",
    lat: 1.7398676,
    lng: 98.7770463,
    address:
      "Jl. S. Parman, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatera Utara",
    description: {
      en: "A central Pasar Baru dinner staple for charcoal-grilled fish and late-evening seafood.",
      id: "Tempat makan malam andalan di Pasar Baru untuk menikmati ikan bakar dan hidangan laut hingga larut.",
    },
    visitInfo: {
      openingHours: { en: "5–11 PM*", id: "17.00–23.00 WIB*" },
      suitableFor: {
        en: "Families, groups, and visitors",
        id: "Keluarga, rombongan, dan wisatawan",
      },
    },
    name: "Ikan Bakar Fukong",
    imageCount: 1,
  },
  {
    id: "martabak-bang-apoy",
    category: "kuliner",
    lat: 1.7399566,
    lng: 98.7806865,
    address:
      "Jl. Mesjid No.19, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatera Utara",
    description: {
      en: "Thick sweet martabak and crisp savory egg martabak made fresh from afternoon into late evening — easy to split with friends.",
      id: "Martabak manis tebal dan martabak telur gurih yang dimasak hangat dari sore hingga malam — pas untuk camilan bareng.",
    },
    visitInfo: {
      openingHours: { en: "3–10:30 PM*", id: "15.00–22.30 WIB*" },
      suitableFor: {
        en: "Evening snacks with family or friends",
        id: "Camilan malam bersama keluarga atau teman",
      },
      menu: {
        en: "Sweet martabak and egg martabak",
        id: "Martabak manis dan martabak telur",
      },
      contact: "0852 6188 8588",
    },
    name: "Martabak Bang Apoy",
  },
  {
    id: "rm-minang-nauli-sibolga",
    category: "kuliner",
    lat: 1.7377752,
    lng: 98.7828983,
    address:
      "Jl. Ahmad Yani, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatera Utara",
    description: {
      en: "Classic Minang rice plates with a wide spread of curries, rendang, and side dishes right on Jalan Ahmad Yani.",
      id: "Rumah makan khas Minang di Jalan Ahmad Yani dengan deretan lauk rendang, gulai, dan sambal untuk makan siang maupun malam.",
    },
    visitInfo: {
      openingHours: { en: "9 AM–9 PM*", id: "09.00–21.00 WIB*" },
      suitableFor: {
        en: "Lunch, dinner, and families",
        id: "Makan siang, makan malam, dan keluarga",
      },
      menu: { en: "Minang dishes", id: "Masakan Minang" },
      contact: "0851 8274 0080",
    },
    name: "RM Minang Nauli",
    imageCount: 2,
  },
  {
    id: "warung-balam",
    category: "kuliner",
    lat: 1.7302375,
    lng: 98.7917313,
    address:
      "Jl. SM. Raja, Aek Parombunan, Sibolga Selatan, Kota Sibolga, Sumatera Utara",
    description: {
      en: "A no-fuss local seafood warung along Jalan SM. Raja serving lunch and dinner for families and groups.",
      id: "Warung hidangan laut sederhana di Jalan SM. Raja yang buka untuk makan siang dan malam bersama keluarga atau rombongan.",
    },
    visitInfo: {
      suitableFor: {
        en: "Lunch, dinner, and families",
        id: "Makan siang, makan malam, dan keluarga",
      },
      menu: { en: "Seafood dishes", id: "Hidangan laut" },
      contact: "0822 7299 2525",
    },
    name: "Warung Balam",
    imageCount: 2,
  },
  {
    id: "mie-gomak-rinda",
    category: "kuliner",
    lat: 1.7276139,
    lng: 98.7947179,
    address:
      "Jl. SM. Raja, Aek Parombunan, Sibolga Selatan, Kota Sibolga, Sumatera Utara",
    description: {
      en: "Batak-style thick noodles tossed in rich spices and fragrant andaliman pepper — a signature afternoon bowl in southern Sibolga.",
      id: "Mi tebal khas Batak berbalut bumbu gurih dan aroma andaliman yang harum — sajian sore khas di selatan Sibolga.",
    },
    visitInfo: {
      openingHours: { en: "1–6 PM*", id: "13.00–18.00 WIB*" },
      suitableFor: {
        en: "Lunch, afternoon snack, or an early dinner",
        id: "Makan siang, camilan sore, atau makan malam lebih awal",
      },
      flavor: {
        en: "Savory, spiced, with andaliman",
        id: "Gurih, berbumbu, dengan andaliman",
      },
    },
    name: "Mie Gomak – Rinda",
    imageCount: 1,
  },
  {
    id: "keripik-sambal-special",
    category: "oleh-oleh",
    lat: 1.7420165,
    lng: 98.775803,
    address:
      "Jl. MH. Thamrin No.58, Kota Beringin, Sibolga Kota, Kota Sibolga, Sumatera Utara 22521",
    description: {
      en: "Home of Sibolga's signature chilli crackers alongside dried seafood, sambal, and packaged regional snacks — easy to stock up in one stop.",
      id: "Pusat keripik sambal khas Sibolga bersama olahan hasil laut, sambal, dan camilan kemasan daerah — praktis untuk borong oleh-oleh sekaligus.",
    },
    visitInfo: {
      openingHours: { en: "8 AM–7 PM*", id: "08.00–19.00 WIB*" },
      featuredProduct: {
        en: "Keripik Sambal Special",
        id: "Keripik Sambal Special",
      },
      products: {
        en: "Snacks, seafood products, sambal, crackers, and other packaged specialties",
        id: "Camilan, olahan hasil laut, sambal, kerupuk, dan produk khas kemasan lainnya",
      },
      advantages: {
        en: "A broad souvenir selection in one place",
        id: "Pilihan oleh-oleh yang lengkap dalam satu tempat",
      },
      contact: "0813 6216 0875",
    },
    name: "Keripik Sambal Special",
    imageCount: 4,
  },
  {
    id: "aroma-prime-bakery-cake-shop",
    category: "oleh-oleh",
    lat: 1.734294,
    lng: 98.7843109,
    address:
      "Jl. Ahmad Yani No.88, Aek Manis, Sibolga Selatan, Kota Sibolga, Sumatera Utara",
    description: {
      en: "Freshly baked bread, sponge cakes, and pastries in gift-ready boxes — a popular stop for sweet souvenirs.",
      id: "Roti hangat, bolu, dan pastry dalam kemasan rapi siap bawa — pilihan populer untuk buah tangan manis.",
    },
    visitInfo: {
      products: {
        en: "Bread, sponge cakes, pastries, and cakes",
        id: "Roti, bolu, pastry, dan kue",
      },
      advantages: {
        en: "Fresh products, varied choices, and attractive packaging",
        id: "Produk segar, pilihan beragam, dan kemasan menarik",
      },
    },
    name: "Aroma Prime Bakery & Cake Shop",
  },
  {
    id: "matahari-coffee-and-resto",
    category: "kafe",
    lat: 1.7368282,
    lng: 98.7796908,
    address:
      "Jl. Ahmad Yani No.129, Aek Manis, Sibolga Selatan, Kota Sibolga, Sumatera Utara",
    description: {
      en: "A casual coffee and dining stop in central Sibolga, suitable for an evening meal or a relaxed meet-up.",
      id: "Tempat ngopi dan bersantap santai di pusat Sibolga, cocok untuk makan malam atau berkumpul bersama.",
    },
    visitInfo: {
      openingHours: { en: "11:30 AM–midnight*", id: "11.30–00.00 WIB*" },
      priceRange: {
        en: "Around IDR 20,000–50,000 per person*",
        id: "Sekitar Rp20.000–50.000 per orang*",
      },
      suitableFor: {
        en: "Hanging out, working, studying, and families",
        id: "Bersantai, bekerja, belajar, dan keluarga",
      },
      contact: "0811 626 1106",
    },
    name: "Matahari Coffee and Resto",
  },
  {
    id: "kedai-kopi-bahagia",
    category: "kafe",
    lat: 1.7394966,
    lng: 98.7785804,
    address:
      "Jl. Imam Bonjol No.70, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatera Utara",
    description: {
      en: "A long-hours neighborhood coffee shop for an early cup, an unhurried conversation, or a late-night stop.",
      id: "Kedai kopi dengan jam buka panjang untuk menikmati kopi pagi, mengobrol santai, atau singgah hingga malam.",
    },
    visitInfo: {
      openingHours: { en: "6 AM–midnight*", id: "06.00–00.00 WIB*" },
      priceRange: {
        en: "Around IDR 20,000–50,000 per person*",
        id: "Sekitar Rp20.000–50.000 per orang*",
      },
      suitableFor: {
        en: "Hanging out and families",
        id: "Bersantai dan keluarga",
      },
      contact: "0811 6250 458",
    },
    name: "Kedai Kopi Bahagia",
  },
];

export const locations: Location[] = locationSeeds.map(
  ({ imageCount = 0, ...loc }) => ({
    ...loc,
    images: Array.from(
      { length: imageCount },
      (_, i) => `/images/map/${loc.id}/${i + 1}.webp`,
    ),
  }),
);

export function getLocalizedLocations(locale: Locale): LocalizedLocation[] {
  return locations.map((loc) => {
    let visitInfo: LocalizedVisitInformation | undefined;
    if (loc.visitInfo) {
      visitInfo = loc.visitInfo.contact
        ? { contact: loc.visitInfo.contact }
        : {};
      for (const key of VISIT_INFO_LOCALIZED_KEYS) {
        const val = loc.visitInfo[key];
        if (val) visitInfo[key] = val[locale];
      }
    }
    return {
      id: loc.id,
      name: loc.name,
      category: loc.category,
      lat: loc.lat,
      lng: loc.lng,
      images: loc.images,
      description: loc.description[locale],
      address: loc.address,
      visitInfo,
      activities: loc.activities?.map((a) => a[locale]),
      facilities: loc.facilities?.map((f) => f[locale]),
      notes: loc.notes?.map((n) => n[locale]),
    };
  });
}

export function getPathfinderLocationSummaries(
  locale: Locale,
): Record<string, PathfinderLocationSummary> {
  return Object.fromEntries(
    locations.map((loc) => [
      loc.id,
      {
        id: loc.id,
        name: loc.name,
        category: loc.category,
        image: loc.images[0],
        description: loc.description[locale],
      },
    ]),
  );
}
