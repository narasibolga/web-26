import { describe, expect, it } from "bun:test";

import { galleryImagePath, getAllWeekKeys, getWeekPhotos } from "./gallery";

describe("gallery", () => {
  it("returns all 7 week keys in order", () => {
    expect(getAllWeekKeys()).toEqual([
      "week-1",
      "week-2",
      "week-3",
      "week-4",
      "week-5",
      "week-6",
      "week-7",
    ]);
  });

  it("skips photo 2 in week-2 and applies aspect overrides", () => {
    const week2 = getWeekPhotos("week-2");
    expect(week2).toHaveLength(12);
    expect(week2.some((p) => p.id === 2)).toBe(false);
    expect(week2.find((p) => p.id === 6)?.aspect).toBe(1.78);
    expect(week2.find((p) => p.id === 1)?.aspect).toBe(1.5);
  });

  it("returns empty array for unknown week keys", () => {
    expect(getWeekPhotos("week-99")).toEqual([]);
  });

  it("builds gallery image paths", () => {
    expect(galleryImagePath("week-3", 7)).toBe("/images/gallery/week-3/7.webp");
  });
});
