export type GalleryPhoto = {
  id: number;
  aspect: number;
};

export type GalleryWeekKey = `week-${number}`;

export const galleryImagePath = (weekKey: string, photoId: number): string =>
  `/images/gallery/${weekKey}/${photoId}.webp`;

function range(
  count: number,
  overrides: Record<number, number> = {},
  skip: number[] = [],
): GalleryPhoto[] {
  const skipped = new Set(skip);
  return Array.from({ length: count }, (_, i) => i + 1)
    .filter((id) => !skipped.has(id))
    .map((id) => ({ id, aspect: overrides[id] ?? 1.5 }));
}

const weeks: Record<GalleryWeekKey, GalleryPhoto[]> = {
  "week-1": range(17, {
    1: 1.78,
    2: 1.78,
    3: 1.78,
    5: 0.56,
    6: 1.77,
    7: 0.56,
    10: 1.78,
    11: 1.78,
    12: 1.78,
    13: 1.78,
    14: 1.33,
    15: 0.75,
    16: 1.78,
    17: 1.78,
  }),
  "week-2": range(13, { 6: 1.78, 8: 1.33, 9: 1.33, 12: 1.33 }, [2]),
  "week-3": range(17, { 1: 1.78, 2: 1.78, 3: 1.78, 4: 1.78, 17: 0.67 }),
  "week-4": range(27),
  "week-5": range(26, {
    17: 1.78,
    18: 1.78,
    19: 1.78,
    21: 0.67,
    23: 1.78,
    24: 1.78,
    25: 0.75,
    26: 0.75,
  }),
  "week-6": range(18, {
    5: 2,
    9: 0.67,
    11: 1.78,
    12: 1.78,
    13: 1.78,
    14: 1.78,
    15: 1.78,
    16: 1.33,
  }),
  "week-7": range(23, {
    1: 0.56,
    2: 1.78,
    3: 1.78,
    4: 1.33,
    11: 1.33,
    12: 1.33,
    13: 1.33,
    14: 1.33,
    15: 1.33,
    16: 0.67,
    17: 0.67,
  }),
};

const WEEK_KEYS = Object.keys(weeks) as GalleryWeekKey[];

export function getWeekPhotos(key: GalleryWeekKey): GalleryPhoto[] {
  return weeks[key] ?? [];
}

export function getAllWeekKeys(): GalleryWeekKey[] {
  return WEEK_KEYS;
}
