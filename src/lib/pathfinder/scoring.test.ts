import { describe, expect, it } from "bun:test";

import {
  archetypeCodes,
  archetypeTotals,
  matchArchetype,
  rankLocations,
  tallyScores,
} from "./scoring";

describe("tallyScores", () => {
  it("returns zero totals when selections is empty", () => {
    const result = tallyScores({});
    expect(Object.keys(result).length).toBeGreaterThan(0);
    for (const value of Object.values(result)) {
      expect(value).toBe(0);
    }
  });

  it("sums scores across selected answers", () => {
    const selections = { "q1-vibes": "laut-pantai" };
    const result = tallyScores(selections);
    const positives = Object.values(result).filter((v) => v > 0);
    expect(positives.length).toBeGreaterThan(0);
  });

  it("skips unknown question ids", () => {
    const result = tallyScores({ "nonexistent-q": "a1" });
    expect(Object.values(result).every((v) => v === 0)).toBe(true);
  });
});

describe("matchArchetype", () => {
  it("returns an archetype with a code and traits", () => {
    const totals = tallyScores({ "q1-vibes": "laut-pantai" });
    const result = matchArchetype(totals);
    expect(result.code).toBeDefined();
    expect(Array.isArray(result.traits)).toBe(true);
  });

  it("returns a result even with zero totals", () => {
    const result = matchArchetype(tallyScores({}));
    expect(result.code).toBeDefined();
  });

  it("matches strong dimension profiles to expected archetypes", () => {
    const base = tallyScores({});
    expect(
      matchArchetype({ ...base, alam: 5, aktif: 5, jauh: 3, foto: 3 }).code,
    ).toBe("TRK");
    expect(
      matchArchetype({ ...base, sejarah: 5, sunyi: 4, alam: 3, foto: 3 }).code,
    ).toBe("SKR");
    expect(
      matchArchetype({ ...base, ramai: 5, dekat: 4, bahari: 3, santai: 3 })
        .code,
    ).toBe("SOC");
    expect(
      matchArchetype({ ...base, foto: 5, sejarah: 4, dekat: 3, santai: 3 })
        .code,
    ).toBe("CRO");
  });
});

describe("rankLocations", () => {
  it("returns empty array when no locations score > 0", () => {
    const result = rankLocations(tallyScores({}), 6);
    expect(result).toEqual([]);
  });

  it("returns at most topN results", () => {
    const totals = tallyScores({ "q1-vibes": "laut-pantai" });
    const result = rankLocations(totals, 3);
    expect(result.length).toBeLessThanOrEqual(3);
  });

  it("sorts by descending score and includes up to 2 matchedTraits", () => {
    const totals = tallyScores({ "q1-vibes": "laut-pantai" });
    const result = rankLocations(totals, 10);
    for (let i = 1; i < result.length; i++) {
      expect(result[i].score).toBeLessThanOrEqual(result[i - 1].score);
    }
    for (const item of result) {
      expect(item.matchedTraits.length).toBeGreaterThan(0);
      expect(item.matchedTraits.length).toBeLessThanOrEqual(2);
    }
  });

  it("ranks curated picks for every archetype via archetypeTotals", () => {
    for (const code of archetypeCodes) {
      const picks = rankLocations(archetypeTotals(code), 6);
      expect(picks.length).toBe(6);
    }
  });
});
