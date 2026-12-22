import { locationScores } from "@/lib/locations";

import type { ScenePhoto } from "./scenes";
import { type AnswerScores, type Dimension } from "./types";

const dimensions: Dimension[] = [
  "bahari",
  "alam",
  "aktif",
  "santai",
  "foto",
  "sejarah",
  "sunyi",
  "ramai",
  "dekat",
  "sedang",
  "jauh",
];

type QuizAnswer = {
  id: string;
  photo: ScenePhoto;
  label: { en: string; id: string };
  scores: AnswerScores;
};

export type QuizQuestion = {
  id: string;
  prompt: { en: string; id: string };
  answers: QuizAnswer[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1-vibes",
    prompt: {
      en: "What kind of holiday are you looking for?",
      id: "Liburan seperti apa yang kamu cari?",
    },
    answers: [
      {
        id: "sunyi-alami",
        photo: { locationId: "pantai-pandaratan-pondok-batu", image: 0 },
        label: {
          en: "Quiet and natural",
          id: "Tenang dan alami",
        },
        scores: { alam: 3, sunyi: 3, bahari: 1, aktif: 1 },
      },
      {
        id: "laut-pantai",
        photo: { locationId: "pantai-pulau-putri", image: 0 },
        label: {
          en: "Sea and beach",
          id: "Laut dan pantai",
        },
        scores: { bahari: 3, santai: 2, foto: 1 },
      },
      {
        id: "sejarah-budaya",
        photo: { locationId: "batu-lubang-sibolga", image: 0 },
        label: {
          en: "History and culture",
          id: "Sejarah dan budaya",
        },
        scores: { sejarah: 3, foto: 1, santai: 1 },
      },
      {
        id: "petualangan",
        photo: { locationId: "bukit-tor-simarbarimbing", image: 0 },
        label: {
          en: "Adventure and trekking",
          id: "Petualangan dan trekking",
        },
        scores: { aktif: 3, alam: 2, jauh: 1 },
      },
    ],
  },
  {
    id: "q2-jarak",
    prompt: {
      en: "How far will you go from central Sibolga?",
      id: "Seberapa jauh kamu mau pergi dari pusat Kota Sibolga?",
    },
    answers: [
      {
        id: "deket",
        photo: { locationId: "pantai-ujung-sibolga", image: 0 },
        label: {
          en: "Nearby, up to 5 km",
          id: "Dekat, maksimal 5 km",
        },
        scores: { dekat: 3 },
      },
      {
        id: "not-that-far",
        photo: { locationId: "bukit-panomboman", image: 0 },
        label: {
          en: "10–30 minutes away",
          id: "10–30 menit perjalanan",
        },
        scores: { dekat: 2, sedang: 1 },
      },
      {
        id: "lumayan-jauh",
        photo: { locationId: "pantai-pandan", image: 0 },
        label: {
          en: "30–60 minutes away",
          id: "30–60 menit perjalanan",
        },
        scores: { sedang: 3, jauh: 1 },
      },
      {
        id: "jauh-kapal",
        photo: { locationId: "air-terjun-mursala", image: 0 },
        label: {
          en: "Over an hour by boat",
          id: "Lebih dari 1 jam naik perahu",
        },
        scores: { jauh: 3, bahari: 1, aktif: 1 },
      },
    ],
  },
  {
    id: "q3-aktivitas",
    prompt: {
      en: "What do you like doing on holiday?",
      id: "Apa yang paling kamu sukai saat liburan?",
    },
    answers: [
      {
        id: "foto-konten",
        photo: { locationId: "pulau-badalu", image: 0 },
        label: {
          en: "Taking photos and videos",
          id: "Membuat foto dan video",
        },
        scores: { foto: 3, santai: 1, dekat: 1 },
      },
      {
        id: "snorkeling",
        photo: { locationId: "blue-spot-mursala", image: 0 },
        label: {
          en: "Swimming and snorkeling",
          id: "Berenang dan snorkeling",
        },
        scores: { bahari: 3, aktif: 2 },
      },
      {
        id: "trekking",
        photo: { locationId: "tangga-seratus", image: 0 },
        label: {
          en: "Trekking and hiking",
          id: "Trekking dan mendaki",
        },
        scores: { aktif: 3, alam: 2, jauh: 1 },
      },
      {
        id: "santai-aja",
        photo: { locationId: "pantai-kalangan-indah", image: 1 },
        label: {
          en: "Relaxing",
          id: "Bersantai",
        },
        scores: { santai: 3, foto: 1 },
      },
    ],
  },
  {
    id: "q4-keramaian",
    prompt: {
      en: "What kind of place do you prefer?",
      id: "Tempat seperti apa yang kamu suka?",
    },
    answers: [
      {
        id: "ramai-meriah",
        photo: { locationId: "pantai-pulau-putri", image: 1 },
        label: {
          en: "Busy and lively",
          id: "Ramai dan meriah",
        },
        scores: { ramai: 3, dekat: 1, santai: 1 },
      },
      {
        id: "sepi-hidden-gem",
        photo: { locationId: "pulau-poncan", image: 1 },
        label: {
          en: "Quiet and hidden",
          id: "Tenang dan tersembunyi",
        },
        scores: { sunyi: 3, jauh: 2, alam: 1 },
      },
      {
        id: "seru-rame",
        photo: { locationId: "pulau-kalimantung-na-menek", image: 1 },
        label: {
          en: "Fun for a group",
          id: "Seru untuk rombongan",
        },
        scores: { ramai: 2, santai: 1, bahari: 1 },
      },
      {
        id: "solo-berdua",
        photo: { locationId: "pantai-pandaratan-pondok-batu", image: 1 },
        label: {
          en: "Good for one or two people",
          id: "Cocok untuk 1–2 orang",
        },
        scores: { sunyi: 2, foto: 1, santai: 1 },
      },
    ],
  },
  {
    id: "q5-prioritas",
    prompt: {
      en: "What matters most in a destination?",
      id: "Apa prioritasmu saat memilih destinasi?",
    },
    answers: [
      {
        id: "gratis-murah",
        photo: { locationId: "pantai-pelabuhan-lama", image: 0 },
        label: {
          en: "Free or affordable",
          id: "Gratis atau terjangkau",
        },
        scores: { dekat: 2, santai: 1, ramai: 1 },
      },
      {
        id: "air-terjun-sungai",
        photo: { locationId: "air-terjun-sihobuk", image: 1 },
        label: {
          en: "A waterfall or river",
          id: "Air terjun atau sungai",
        },
        scores: { alam: 3, aktif: 2, sunyi: 1 },
      },
      {
        id: "view-laut-pulau",
        photo: { locationId: "pulau-kalimantung-na-menek", image: 0 },
        label: {
          en: "Sea and island views",
          id: "Pemandangan laut dan pulau",
        },
        scores: { bahari: 3, foto: 2, santai: 1 },
      },
      {
        id: "nilai-sejarah",
        photo: { locationId: "puncak-gm-panggabean", image: 0 },
        label: {
          en: "History and character",
          id: "Sejarah dan keunikan",
        },
        scores: { sejarah: 3, foto: 2, dekat: 1 },
      },
    ],
  },
  {
    id: "q6-fisik",
    prompt: {
      en: "How active do you want to be?",
      id: "Seberapa aktif liburan yang kamu mau?",
    },
    answers: [
      {
        id: "santai-gamau-capek",
        photo: { locationId: "pantai-binasi", image: 0 },
        label: {
          en: "Take it easy",
          id: "Santai saja",
        },
        scores: { santai: 3, dekat: 2 },
      },
      {
        id: "jalan-kaki-ringan",
        photo: { locationId: "pantai-ujung-sibolga", image: 1 },
        label: {
          en: "Some light walking",
          id: "Jalan kaki ringan",
        },
        scores: { santai: 1, foto: 1, dekat: 1 },
      },
      {
        id: "naik-turun-bukit",
        photo: { locationId: "pasir-putih-pandaratan", image: 0 },
        label: {
          en: "Hiking up and down hills",
          id: "Naik-turun bukit",
        },
        scores: { aktif: 3, alam: 2 },
      },
      {
        id: "basah-basahan",
        photo: { locationId: "blue-spot-mursala", image: 0 },
        label: {
          en: "Getting in the water",
          id: "Bermain air",
        },
        scores: { bahari: 2, aktif: 2, alam: 1 },
      },
    ],
  },
  {
    id: "q7-timing",
    prompt: {
      en: "When do you prefer to travel?",
      id: "Kapan kamu biasanya berwisata?",
    },
    answers: [
      {
        id: "pagi-siang",
        photo: { locationId: "pulo-bangke", image: 0 },
        label: {
          en: "Morning to midday",
          id: "Pagi sampai siang",
        },
        scores: { foto: 2, aktif: 1, alam: 1 },
      },
      {
        id: "sore-senja",
        photo: { locationId: "pantai-pandan", image: 1 },
        label: {
          en: "Afternoon to sunset",
          id: "Sore sampai senja",
        },
        scores: { foto: 3, santai: 2, bahari: 1 },
      },
      {
        id: "full-weekend",
        photo: { locationId: "pulau-poncan", image: 0 },
        label: {
          en: "A full weekend",
          id: "Akhir pekan penuh",
        },
        scores: { jauh: 2, bahari: 2, aktif: 1 },
      },
      {
        id: "fleksibel",
        photo: { locationId: "pantai-kalangan-indah", image: 0 },
        label: {
          en: "Any time",
          id: "Kapan saja",
        },
        scores: { santai: 1, dekat: 1 },
      },
    ],
  },
  {
    id: "q8-teman",
    prompt: {
      en: "Who do you usually travel with?",
      id: "Biasanya kamu liburan sama siapa?",
    },
    answers: [
      {
        id: "sendiri",
        photo: { locationId: "pulau-badalu", image: 1 },
        label: {
          en: "On my own",
          id: "Sendiri",
        },
        scores: { sunyi: 3, foto: 2, aktif: 1 },
      },
      {
        id: "berdua",
        photo: { locationId: "bukit-tor-simarbarimbing", image: 0 },
        label: {
          en: "A partner or close friend",
          id: "Pasangan atau sahabat",
        },
        scores: { santai: 2, foto: 2, sunyi: 1 },
      },
      {
        id: "grup-kecil",
        photo: { locationId: "pulau-kalimantung-na-menek", image: 1 },
        label: {
          en: "A small group of 3–5",
          id: "Kelompok kecil, 3–5 orang",
        },
        scores: { aktif: 2, bahari: 1, sedang: 1 },
      },
      {
        id: "keluarga",
        photo: { locationId: "pantai-pulau-putri", image: 1 },
        label: {
          en: "Family",
          id: "Keluarga",
        },
        scores: { ramai: 3, dekat: 1, santai: 1 },
      },
    ],
  },
  {
    id: "q9-alam",
    prompt: {
      en: "Which part of nature do you love most?",
      id: "Alam seperti apa yang paling kamu suka?",
    },
    answers: [
      {
        id: "laut-karang",
        photo: { locationId: "pulau-badalu", image: 0 },
        label: {
          en: "Blue sea and coral reefs",
          id: "Laut biru dan terumbu karang",
        },
        scores: { bahari: 4, aktif: 2 },
      },
      {
        id: "hutan-rindang",
        photo: { locationId: "batu-lubang-sibolga", image: 1 },
        label: {
          en: "Shady forests",
          id: "Hutan yang rindang",
        },
        scores: { alam: 4, sunyi: 2, aktif: 1 },
      },
      {
        id: "bukit-panorama",
        photo: { locationId: "bukit-tor-simarbarimbing", image: 0 },
        label: {
          en: "Views from a hilltop",
          id: "Pemandangan dari bukit",
        },
        scores: { alam: 3, foto: 3, aktif: 2 },
      },
      {
        id: "air-terjun-aliran",
        photo: { locationId: "air-terjun-sihobuk", image: 0 },
        label: {
          en: "Waterfalls and streams",
          id: "Air terjun dan sungai",
        },
        scores: { alam: 3, aktif: 2, sunyi: 2 },
      },
    ],
  },
  {
    id: "q10-momen",
    prompt: {
      en: "What do you remember most after a trip?",
      id: "Apa yang paling berkesan setelah liburan?",
    },
    answers: [
      {
        id: "foto-video",
        photo: { locationId: "pantai-pandan", image: 1 },
        label: {
          en: "Great photos and videos",
          id: "Foto dan video yang bagus",
        },
        scores: { foto: 4, santai: 1 },
      },
      {
        id: "damai-lepas",
        photo: { locationId: "pantai-pandaratan-pondok-batu", image: 1 },
        label: {
          en: "Feeling calm and refreshed",
          id: "Pikiran tenang dan segar",
        },
        scores: { sunyi: 3, alam: 2, santai: 2 },
      },
      {
        id: "adrenalin-proud",
        photo: { locationId: "blue-spot-mursala", image: 0 },
        label: {
          en: "Overcoming a challenge",
          id: "Berhasil menaklukkan tantangan",
        },
        scores: { aktif: 4, jauh: 2 },
      },
      {
        id: "bareng-orang-tersayang",
        photo: { locationId: "bukit-panomboman", image: 0 },
        label: {
          en: "Time with loved ones",
          id: "Waktu bersama orang tersayang",
        },
        scores: { ramai: 3, santai: 2, bahari: 1 },
      },
    ],
  },
];

export type ArchetypeCode =
  "MRN" | "VYG" | "TRK" | "SKR" | "ANC" | "SOC" | "CRO" | "DRF";

type ArchetypeProfile = Record<Dimension, number>;

const archetypes: Record<ArchetypeCode, ArchetypeProfile> = {
  MRN: {
    bahari: 5,
    alam: 2,
    aktif: 1,
    santai: 4,
    foto: 3,
    sejarah: 1,
    sunyi: 2,
    ramai: 2,
    dekat: 4,
    sedang: 2,
    jauh: 0,
  },
  VYG: {
    bahari: 5,
    alam: 2,
    aktif: 3,
    santai: 1,
    foto: 2,
    sejarah: 0,
    sunyi: 2,
    ramai: 1,
    dekat: 0,
    sedang: 1,
    jauh: 5,
  },
  TRK: {
    bahari: 1,
    alam: 5,
    aktif: 5,
    santai: 1,
    foto: 3,
    sejarah: 0,
    sunyi: 2,
    ramai: 0,
    dekat: 1,
    sedang: 2,
    jauh: 3,
  },
  SKR: {
    bahari: 1,
    alam: 3,
    aktif: 2,
    santai: 2,
    foto: 3,
    sejarah: 5,
    sunyi: 4,
    ramai: 0,
    dekat: 2,
    sedang: 2,
    jauh: 1,
  },
  ANC: {
    bahari: 2,
    alam: 5,
    aktif: 2,
    santai: 3,
    foto: 2,
    sejarah: 1,
    sunyi: 5,
    ramai: 0,
    dekat: 0,
    sedang: 2,
    jauh: 3,
  },
  SOC: {
    bahari: 3,
    alam: 1,
    aktif: 2,
    santai: 3,
    foto: 3,
    sejarah: 1,
    sunyi: 0,
    ramai: 5,
    dekat: 4,
    sedang: 1,
    jauh: 0,
  },
  CRO: {
    bahari: 1,
    alam: 2,
    aktif: 2,
    santai: 3,
    foto: 5,
    sejarah: 4,
    sunyi: 2,
    ramai: 1,
    dekat: 3,
    sedang: 2,
    jauh: 0,
  },
  DRF: {
    bahari: 4,
    alam: 4,
    aktif: 3,
    santai: 2,
    foto: 2,
    sejarah: 0,
    sunyi: 3,
    ramai: 0,
    dekat: 0,
    sedang: 1,
    jauh: 4,
  },
};

export const archetypeCodes = Object.keys(archetypes) as ArchetypeCode[];

export type DimensionTotals = Record<Dimension, number>;

export type ScoredLocation = {
  locationId: string;
  score: number;
  rank: number;
};

export type ResolvedArchetype = {
  code: ArchetypeCode;
  totals: DimensionTotals;
  traits: Dimension[];
};

function emptyTotals(): DimensionTotals {
  return {
    bahari: 0,
    alam: 0,
    aktif: 0,
    santai: 0,
    foto: 0,
    sejarah: 0,
    sunyi: 0,
    ramai: 0,
    dekat: 0,
    sedang: 0,
    jauh: 0,
  };
}

export function tallyScores(
  selections: Record<string, string>,
): DimensionTotals {
  const totals = emptyTotals();
  for (const question of quizQuestions) {
    const answerId = selections[question.id];
    if (!answerId) continue;
    const answer = question.answers.find((a) => a.id === answerId);
    if (!answer) continue;
    for (const dim of dimensions) {
      totals[dim] += answer.scores[dim] ?? 0;
    }
  }
  return totals;
}

function cosineSimilarity(a: DimensionTotals, b: ArchetypeProfile): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const dim of dimensions) {
    dot += a[dim] * b[dim];
    magA += a[dim] * a[dim];
    magB += b[dim] * b[dim];
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export function matchArchetype(totals: DimensionTotals): ResolvedArchetype {
  let bestCode = archetypeCodes[0];
  let bestSim = -Infinity;
  for (const code of archetypeCodes) {
    const sim = cosineSimilarity(totals, archetypes[code]);
    if (sim > bestSim) {
      bestSim = sim;
      bestCode = code;
    }
  }

  const ranked = [...dimensions].sort((a, b) => totals[b] - totals[a]);
  const traits = ranked.slice(0, 3);

  return { code: bestCode, totals, traits };
}

export function rankLocations(
  totals: DimensionTotals,
  topN = 6,
): ScoredLocation[] {
  const scored = Object.entries(locationScores)
    .flatMap(([locationId, scores]) => {
      let score = 0;
      for (const dim of dimensions) {
        score += (scores[dim] ?? 0) * totals[dim];
      }
      return score > 0 ? [{ locationId, score }] : [];
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, topN).map((s, i) => ({
    locationId: s.locationId,
    score: s.score,
    rank: i + 1,
  }));
}
