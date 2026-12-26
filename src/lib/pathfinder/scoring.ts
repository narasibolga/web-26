import { locationScores } from "./location-scores";
import type { ScenePhoto } from "./scenes";
import { type AnswerScores, type Dimension, dimensions } from "./types";

type QuizAnswer = {
  id: string;
  photo: ScenePhoto;
  scores: AnswerScores;
};

export type QuizQuestion = {
  id: string;
  answers: QuizAnswer[];
};

const ans = (
  id: string,
  locationId: string,
  scores: AnswerScores,
  image = 0,
): QuizAnswer => ({
  id,
  photo: { locationId, image },
  scores,
});

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1-vibes",
    answers: [
      ans("sunyi-alami", "pantai-pandaratan-pondok-batu", {
        alam: 3,
        sunyi: 3,
        bahari: 1,
        aktif: 1,
      }),
      ans("laut-pantai", "pantai-pulau-putri", {
        bahari: 3,
        santai: 2,
        foto: 1,
      }),
      ans("sejarah-budaya", "batu-lubang-sibolga", {
        sejarah: 3,
        foto: 1,
        santai: 1,
      }),
      ans("petualangan", "bukit-tor-simarbarimbing", {
        aktif: 3,
        alam: 2,
        jauh: 1,
      }),
    ],
  },
  {
    id: "q2-jarak",
    answers: [
      ans("deket", "pantai-ujung-sibolga", { dekat: 3 }),
      ans("not-that-far", "bukit-panomboman", { dekat: 2, sedang: 1 }),
      ans("lumayan-jauh", "pantai-pandan", { sedang: 3, jauh: 1 }),
      ans("jauh-kapal", "air-terjun-mursala", { jauh: 3, bahari: 1, aktif: 1 }),
    ],
  },
  {
    id: "q3-aktivitas",
    answers: [
      ans("foto-konten", "pulau-badalu", { foto: 3, santai: 1, dekat: 1 }),
      ans("snorkeling", "blue-spot-mursala", { bahari: 3, aktif: 2 }),
      ans("trekking", "tangga-seratus", { aktif: 3, alam: 2, jauh: 1 }),
      ans("santai-aja", "pantai-kalangan-indah", { santai: 3, foto: 1 }, 1),
    ],
  },
  {
    id: "q4-keramaian",
    answers: [
      ans(
        "ramai-meriah",
        "pantai-pulau-putri",
        { ramai: 3, dekat: 1, santai: 1 },
        1,
      ),
      ans("sepi-hidden-gem", "pulau-poncan", { sunyi: 3, jauh: 2, alam: 1 }, 1),
      ans(
        "seru-rame",
        "pulau-kalimantung-na-menek",
        { ramai: 2, santai: 1, bahari: 1 },
        1,
      ),
      ans(
        "solo-berdua",
        "pantai-pandaratan-pondok-batu",
        { sunyi: 2, foto: 1, santai: 1 },
        1,
      ),
    ],
  },
  {
    id: "q5-prioritas",
    answers: [
      ans("gratis-murah", "pantai-pelabuhan-lama", {
        dekat: 2,
        santai: 1,
        ramai: 1,
      }),
      ans(
        "air-terjun-sungai",
        "air-terjun-sihobuk",
        { alam: 3, aktif: 2, sunyi: 1 },
        1,
      ),
      ans("view-laut-pulau", "pulau-kalimantung-na-menek", {
        bahari: 3,
        foto: 2,
        santai: 1,
      }),
      ans("nilai-sejarah", "puncak-gm-panggabean", {
        sejarah: 3,
        foto: 2,
        dekat: 1,
      }),
    ],
  },
  {
    id: "q6-fisik",
    answers: [
      ans("santai-gamau-capek", "pantai-binasi", { santai: 3, dekat: 2 }),
      ans(
        "jalan-kaki-ringan",
        "pantai-ujung-sibolga",
        { santai: 1, foto: 1, dekat: 1 },
        1,
      ),
      ans("naik-turun-bukit", "pasir-putih-pandaratan", { aktif: 3, alam: 2 }),
      ans("basah-basahan", "blue-spot-mursala", {
        bahari: 2,
        aktif: 2,
        alam: 1,
      }),
    ],
  },
  {
    id: "q7-timing",
    answers: [
      ans("pagi-siang", "pulo-bangke", { foto: 2, aktif: 1, alam: 1 }),
      ans("sore-senja", "pantai-pandan", { foto: 3, santai: 2, bahari: 1 }, 1),
      ans("full-weekend", "pulau-poncan", { jauh: 2, bahari: 2, aktif: 1 }),
      ans("fleksibel", "pantai-kalangan-indah", { santai: 1, dekat: 1 }),
    ],
  },
  {
    id: "q8-teman",
    answers: [
      ans("sendiri", "pulau-badalu", { sunyi: 3, foto: 2, aktif: 1 }, 1),
      ans("berdua", "bukit-tor-simarbarimbing", {
        santai: 2,
        foto: 2,
        sunyi: 1,
      }),
      ans(
        "grup-kecil",
        "pulau-kalimantung-na-menek",
        { aktif: 2, bahari: 1, sedang: 1 },
        1,
      ),
      ans(
        "keluarga",
        "pantai-pulau-putri",
        { ramai: 3, dekat: 1, santai: 1 },
        1,
      ),
    ],
  },
  {
    id: "q9-alam",
    answers: [
      ans("laut-karang", "pulau-badalu", { bahari: 4, aktif: 2 }),
      ans(
        "hutan-rindang",
        "batu-lubang-sibolga",
        { alam: 4, sunyi: 2, aktif: 1 },
        1,
      ),
      ans("bukit-panorama", "bukit-tor-simarbarimbing", {
        alam: 3,
        foto: 3,
        aktif: 2,
      }),
      ans("air-terjun-aliran", "air-terjun-sihobuk", {
        alam: 3,
        aktif: 2,
        sunyi: 2,
      }),
    ],
  },
  {
    id: "q10-momen",
    answers: [
      ans("foto-video", "pantai-pandan", { foto: 4, santai: 1 }, 1),
      ans(
        "damai-lepas",
        "pantai-pandaratan-pondok-batu",
        { sunyi: 3, alam: 2, santai: 2 },
        1,
      ),
      ans("adrenalin-proud", "blue-spot-mursala", { aktif: 4, jauh: 2 }),
      ans("bareng-orang-tersayang", "bukit-panomboman", {
        ramai: 3,
        santai: 2,
        bahari: 1,
      }),
    ],
  },
];

export type ArchetypeCode =
  "MRN" | "VYG" | "TRK" | "SKR" | "ANC" | "SOC" | "CRO" | "DRF";

const archetypes: Record<ArchetypeCode, AnswerScores> = {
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
  },
  VYG: {
    bahari: 5,
    alam: 2,
    aktif: 3,
    santai: 1,
    foto: 2,
    sunyi: 2,
    ramai: 1,
    sedang: 1,
    jauh: 5,
  },
  TRK: {
    bahari: 1,
    alam: 5,
    aktif: 5,
    santai: 1,
    foto: 3,
    sunyi: 2,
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
    ramai: 5,
    dekat: 4,
    sedang: 1,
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
  },
  DRF: {
    bahari: 4,
    alam: 4,
    aktif: 3,
    santai: 2,
    foto: 2,
    sunyi: 3,
    sedang: 1,
    jauh: 4,
  },
};

export const archetypeCodes = Object.keys(archetypes) as ArchetypeCode[];

export function archetypeTraits(code: ArchetypeCode): Dimension[] {
  const profile = archetypes[code];
  return [...dimensions]
    .sort((a, b) => (profile[b] ?? 0) - (profile[a] ?? 0))
    .slice(0, 3);
}

export function archetypeTotals(code: ArchetypeCode): DimensionTotals {
  const profile = archetypes[code];
  return Object.fromEntries(
    dimensions.map((d) => [d, profile[d] ?? 0]),
  ) as DimensionTotals;
}

export type DimensionTotals = Record<Dimension, number>;

export type ScoredLocation = {
  locationId: string;
  score: number;
  rank: number;
  matchedTraits: Dimension[];
};

export type ResolvedArchetype = {
  code: ArchetypeCode;
  totals: DimensionTotals;
  traits: Dimension[];
};

function emptyTotals(): DimensionTotals {
  return Object.fromEntries(dimensions.map((d) => [d, 0])) as DimensionTotals;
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

function cosineSimilarity(a: DimensionTotals, b: AnswerScores): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (const dim of dimensions) {
    const bv = b[dim] ?? 0;
    dot += a[dim] * bv;
    magA += a[dim] * a[dim];
    magB += bv * bv;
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
      const contributions: { dim: Dimension; value: number }[] = [];
      for (const dim of dimensions) {
        const value = (scores[dim] ?? 0) * totals[dim];
        score += value;
        if (value > 0) contributions.push({ dim, value });
      }
      if (score <= 0) return [];
      contributions.sort((a, b) => b.value - a.value);
      return [
        {
          locationId,
          score,
          matchedTraits: contributions.slice(0, 2).map((c) => c.dim),
        },
      ];
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, topN).map((s, i) => ({
    locationId: s.locationId,
    score: s.score,
    rank: i + 1,
    matchedTraits: s.matchedTraits,
  }));
}
