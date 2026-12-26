import {
  BeachIcon,
  CafeIcon,
  GiftIcon,
  Hotel01Icon,
  LandmarkIcon,
  MountainIcon,
  PaintBoardIcon,
  RestaurantIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

export const BAY_CENTER = { lat: 1.7431, lng: 98.7833 };

function toDMS(value: number, isLat: boolean): string {
  const dir = isLat ? (value >= 0 ? "N" : "S") : value >= 0 ? "E" : "W";
  const abs = Math.abs(value);
  const deg = Math.floor(abs);
  const min = Math.floor((abs - deg) * 60);
  return `${deg}°${String(min).padStart(2, "0")}′${dir}`;
}

export function formatCoord(lat: number, lng: number): string {
  return `${toDMS(lat, true)} ${toDMS(lng, false)}`;
}

export const categoryMeta = {
  bahari: { color: "oklch(0.58 0.14 220)", icon: BeachIcon },
  tematik: { color: "oklch(0.6 0.16 335)", icon: PaintBoardIcon },
  "alam-panorama": { color: "oklch(0.52 0.1 140)", icon: MountainIcon },
  "sejarah-rekreasi": { color: "oklch(0.58 0.09 60)", icon: LandmarkIcon },
  akomodasi: { color: "oklch(0.55 0.13 285)", icon: Hotel01Icon },
  kuliner: { color: "oklch(0.62 0.16 35)", icon: RestaurantIcon },
  kafe: { color: "oklch(0.57 0.11 72)", icon: CafeIcon },
  "oleh-oleh": { color: "oklch(0.66 0.12 85)", icon: GiftIcon },
} satisfies Record<string, { color: string; icon: IconSvgElement }>;

export type LocationCategory = keyof typeof categoryMeta;

export const categoryOrder = Object.keys(categoryMeta) as LocationCategory[];

export type LocalizedText = { en: string; id: string };

export type VisitInformation = {
  admission?: LocalizedText;
  openingHours?: LocalizedText;
  bestTime?: LocalizedText;
  visitDuration?: LocalizedText;
  checkIn?: LocalizedText;
  checkOut?: LocalizedText;
  contact?: string;
  priceRange?: LocalizedText;
  suitableFor?: LocalizedText;
  menu?: LocalizedText;
  flavor?: LocalizedText;
  featuredProduct?: LocalizedText;
  products?: LocalizedText;
  advantages?: LocalizedText;
};

export type Location = {
  id: string;
  name: string;
  category: LocationCategory;
  lat: number;
  lng: number;
  images: string[];
  description: LocalizedText;
  address?: string;
  visitInfo?: VisitInformation;
  activities?: LocalizedText[];
  facilities?: LocalizedText[];
  notes?: LocalizedText[];
};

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
      "Jl. Com. Yos Sudarso, Kota Beringin, Sibolga Kota, Kota Sibolga, Sumatra Utara",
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
    address: "Kota Sibolga, Sumatra Utara",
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
    address: "Mela I, Tapian Nauli, Kabupaten Tapanuli Tengah, Sumatra Utara",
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
    lat: 1.7197222,
    lng: 98.7836111,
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
    address: "Kecamatan Tapian Nauli, Kabupaten Tapanuli Tengah, Sumatra Utara",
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
      "Jl. Sibolga - Padang Sidempuan No.92, Kec. Pandan, Kabupaten Tapanuli Tengah, Sumatra Utara",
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
    address: "Pasar Belakang, Sibolga Kota, Kota Sibolga, Sumatra Utara",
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
    address: "Kecamatan Tapian Nauli, Kabupaten Tapanuli Tengah, Sumatra Utara",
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
      "Desa Hajoran Indah, Kecamatan Pandan, Kabupaten Tapanuli Tengah, Sumatra Utara",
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
      "Jl. Brigjen Katamso No.51, Ps. Baru, Sibolga Kota, Kota Sibolga, Sumatra Utara 22522",
    description: {
      en: "A centrally located hotel with straightforward access to Sibolga's commercial area and waterfront. It offers practical facilities for leisure and business stays.",
      id: "Hotel di pusat kota dengan akses mudah menuju kawasan perdagangan dan tepi laut Sibolga. Fasilitasnya mendukung kebutuhan menginap untuk perjalanan wisata maupun bisnis.",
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
      "Jl. Brigjen Katamso No.45-A-B, Ps. Baru, Sibolga Kota, Kota Sibolga, Sumatra Utara 22521",
    description: {
      en: "Prima Indah Hotel is a city-center accommodation close to shops, restaurants, and Sibolga's waterfront. Its essential amenities suit short visits and family travel.",
      id: "Prima Indah Hotel merupakan akomodasi di pusat kota yang dekat dengan pertokoan, rumah makan, dan kawasan tepi laut Sibolga. Fasilitas utamanya sesuai untuk kunjungan singkat maupun perjalanan keluarga.",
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
      { en: "Air conditioning", id: "Pendingin ruangan" },
    ],
    name: "Prima Indah Hotel",
  },
  {
    id: "hotel-sopo-holong",
    category: "akomodasi",
    lat: 1.745528,
    lng: 98.780833,
    address:
      "Jl. DR. F. Lumban Tobing No.15, Huta Tonga-Tonga, Kec. Sibolga Utara, Kota Sibolga, Sumatra Utara 22513",
    description: {
      en: "Hotel Sopo Holong provides practical accommodation in northern Sibolga, within reach of the city center. Its room and parking facilities serve solo travelers, families, and small groups.",
      id: "Hotel Sopo Holong menyediakan akomodasi praktis di Sibolga Utara dengan akses menuju pusat kota. Fasilitas kamar dan parkirnya melayani pelancong individu, keluarga, maupun kelompok kecil.",
    },
    visitInfo: {
      checkIn: { en: "From 2 PM", id: "Mulai pukul 14.00 WIB" },
      checkOut: { en: "By 12 PM", id: "Sebelum pukul 12.00 WIB" },
      contact: "0813 2227 795",
    },
    facilities: [
      { en: "Wi-Fi", id: "Wi-Fi" },
      { en: "Parking", id: "Area parkir" },
      { en: "Air conditioning", id: "Pendingin ruangan" },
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
      "Jl. Dr. F. Lumbantobing No.11, Huta Tonga-Tonga, Kec. Sibolga Utara, Kota Sibolga, Sumatra Utara 22512",
    description: {
      en: "Satia Hotel is a city hotel with lodging, dining, meeting, and entertainment facilities. Its location in Sibolga Utara gives guests convenient access to the urban area.",
      id: "Satia Hotel merupakan hotel kota dengan fasilitas menginap, bersantap, pertemuan, dan hiburan. Lokasinya di Sibolga Utara memberikan akses yang mudah menuju kawasan perkotaan.",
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
      { en: "Air conditioning in every room", id: "AC di setiap kamar" },
    ],
    name: "Satia Hotel",
  },
  {
    id: "hotel-syariah-cn-darussalam",
    category: "akomodasi",
    lat: 1.7402981,
    lng: 98.7800015,
    address:
      "Jl. Imam Bonjol No.47, Ps. Baru, Sibolga Kota, Kota Sibolga, Sumatra Utara 22522",
    description: {
      en: "A sharia-oriented hotel in central Sibolga with family rooms and facilities for longer or group stays. The property is close to the city's commercial area.",
      id: "Hotel berkonsep syariah di pusat Sibolga dengan kamar keluarga dan fasilitas untuk kunjungan lebih lama maupun kelompok. Properti ini berada dekat kawasan perdagangan kota.",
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
      { en: "Air conditioning", id: "Pendingin ruangan" },
      { en: "Family rooms", id: "Kamar keluarga" },
      { en: "Laundry", id: "Layanan penatu" },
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
      "Jl. S. Parman No.34, Ps. Baru, Sibolga Kota, Kota Sibolga, Sumatra Utara",
    description: {
      en: "Seafood Malaya serves a selection of fresh seafood dishes in central Sibolga. Its varied menu and group-friendly setting make it a practical choice for families and visitors.",
      id: "Seafood Malaya menyajikan beragam hidangan laut segar di pusat Kota Sibolga. Pilihan menunya yang beragam dan suasana yang sesuai untuk rombongan menjadikannya pilihan praktis bagi keluarga dan wisatawan.",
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
      "Jl. KH. Ahmad Dahlan, Aek Manis, Sibolga Selatan, Kota Sibolga, Sumatra Utara",
    description: {
      en: "A local dinner spot specializing in grilled fish and seafood dishes. Meals are prepared to order and are suited to sharing with family or friends.",
      id: "Tempat makan lokal yang mengkhususkan diri pada ikan bakar dan hidangan laut. Makanan diolah sesuai pesanan dan cocok dinikmati bersama keluarga atau teman.",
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
      "Jl. S. Parman, Ps. Baru, Sibolga Kota, Kota Sibolga, Sumatra Utara",
    description: {
      en: "Ikan Bakar Fukong is an evening eatery known for grilled fish and seafood. Its central location makes it easy to include in a night out around Sibolga.",
      id: "Ikan Bakar Fukong merupakan tempat makan malam yang dikenal dengan ikan bakar dan hidangan laut. Lokasinya di pusat kota mudah disinggahi saat menjelajahi Sibolga pada malam hari.",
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
      "Jl. Mesjid No.19, Ps. Baru, Sibolga Kota, Kota Sibolga, Sumatra Utara",
    description: {
      en: "Martabak Bang Apoy offers sweet martabak and savory egg martabak as an afternoon and evening snack. The portions are well suited to sharing.",
      id: "Martabak Bang Apoy menawarkan martabak manis dan martabak telur sebagai camilan sore hingga malam. Porsinya cocok untuk dinikmati bersama.",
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
      "Jl. Ahmad Yani, Ps. Baru, Sibolga Kota, Kota Sibolga, Sumatra Utara",
    description: {
      en: "RM Minang Nauli serves familiar Minang dishes with a broad selection of side dishes. It is a convenient option for lunch or dinner in central Sibolga.",
      id: "RM Minang Nauli menyajikan hidangan khas Minang dengan pilihan lauk yang beragam. Rumah makan ini menjadi pilihan yang mudah untuk makan siang atau malam di pusat Sibolga.",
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
      "Jl. SM. Raja, Aek Parombunan, Sibolga Selatan, Kota Sibolga, Sumatra Utara",
    description: {
      en: "Warung Balam is a casual local restaurant offering seafood dishes for lunch and dinner. Its straightforward setting is suited to families and groups.",
      id: "Warung Balam merupakan rumah makan lokal yang menyajikan hidangan laut untuk makan siang dan malam. Suasananya yang sederhana cocok bagi keluarga dan rombongan.",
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
      "Jl. SM. Raja, Aek Parombunan, Sibolga Selatan, Kota Sibolga, Sumatra Utara",
    description: {
      en: "Mie Gomak – Rinda serves the well-known Batak noodle dish with a savory, spiced profile and the distinctive aroma of andaliman. It is a focused stop for visitors seeking a regional specialty.",
      id: "Mie Gomak – Rinda menyajikan hidangan mi khas Batak dengan cita rasa gurih, berbumbu, dan aroma andaliman yang khas. Tempat ini cocok bagi pengunjung yang ingin mencicipi kuliner daerah.",
    },
    visitInfo: {
      openingHours: { en: "1–6 PM*", id: "13.00–18.00 WIB*" },
      suitableFor: {
        en: "Breakfast, lunch, or an early dinner",
        id: "Sarapan, makan siang, atau makan malam lebih awal",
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
      "Jl. MH. Thamrin No.58, Kota Beringin, Sibolga Kota, Kota Sibolga, Sumatra Utara 22521",
    description: {
      en: "Keripik Sambal Special is a local souvenir shop offering Sibolga snacks and packaged food products. Its broad selection makes it convenient to gather several regional gifts in one stop.",
      id: "Keripik Sambal Special merupakan toko oleh-oleh lokal yang menawarkan camilan dan produk pangan kemasan khas Sibolga. Pilihannya yang beragam memudahkan pengunjung membeli beberapa jenis buah tangan dalam satu tempat.",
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
      "Jl. Ahmad Yani No.88, Aek Manis, Sibolga Selatan, Kota Sibolga, Sumatra Utara",
    description: {
      en: "Aroma Prime Bakery & Cake Shop offers fresh bread, pastries, sponge cakes, and celebration cakes. Its varied selection and presentable packaging also make the products suitable as gifts.",
      id: "Aroma Prime Bakery & Cake Shop menawarkan roti segar, pastry, bolu, dan kue perayaan. Pilihan yang beragam serta kemasan yang menarik membuat produknya juga cocok dijadikan buah tangan.",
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
      "Jl. Ahmad Yani No.129, Aek Manis, Sibolga Selatan, Kota Sibolga, Sumatra Utara",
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
      "Jl. Imam Bonjol No.70, Pasar Baru, Sibolga Kota, Kota Sibolga, Sumatra Utara",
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
