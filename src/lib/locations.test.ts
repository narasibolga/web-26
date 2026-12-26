import { describe, expect, it } from "bun:test";

import { categoryOrder, formatCoord } from "./location-meta";
import { locations } from "./locations";
import { locationScores } from "./pathfinder/location-scores";

describe("formatCoord", () => {
  it("formats N/E coordinates with zero-padded minutes", () => {
    expect(formatCoord(1.05, 98.7833)).toBe("1°03′N 98°46′E");
  });

  it("formats S/W negative coordinates", () => {
    expect(formatCoord(-6.5, -106.25)).toBe("6°30′S 106°15′W");
  });
});

describe("locations data integrity", () => {
  it("has unique ids, unique coordinates, and valid categories", () => {
    const ids = new Set<string>();
    const coords = new Set<string>();
    const validCategories = new Set(categoryOrder);
    for (const loc of locations) {
      expect(ids.has(loc.id)).toBe(false);
      ids.add(loc.id);
      const coordKey = `${loc.lat},${loc.lng}`;
      expect(coords.has(coordKey)).toBe(false);
      coords.add(coordKey);
      expect(validCategories.has(loc.category)).toBe(true);
      loc.images.forEach((src, i) => {
        expect(src).toBe(`/images/map/${loc.id}/${i + 1}.webp`);
      });
    }
  });

  it("every locationScores key references an existing location", () => {
    const ids = new Set(locations.map((l) => l.id));
    for (const id of Object.keys(locationScores)) {
      expect(ids.has(id)).toBe(true);
    }
  });
});
