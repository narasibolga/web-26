export const dimensions = [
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
] as const;

export type Dimension = (typeof dimensions)[number];

export type AnswerScores = Partial<Record<Dimension, number>>;
