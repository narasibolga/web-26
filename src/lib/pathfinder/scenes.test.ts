import { describe, expect, it } from "bun:test";

import { resolveScene } from "./resolve-scenes";
import { archetypePhotos, introPhoto } from "./scenes";
import { archetypeCodes, quizQuestions } from "./scoring";

describe("resolveScene", () => {
  it("resolves introPhoto and every archetypePhoto", () => {
    expect(resolveScene(introPhoto)).not.toBeNull();
    for (const code of archetypeCodes) {
      const scene = resolveScene(archetypePhotos[code]);
      expect(scene).not.toBeNull();
      expect(scene?.src).toMatch(/^\/images\/map\//);
    }
  });

  it("resolves every quiz answer photo", () => {
    for (const question of quizQuestions) {
      for (const answer of question.answers) {
        expect(resolveScene(answer.photo)).not.toBeNull();
      }
    }
  });

  it("returns null for unknown location or out-of-range image index", () => {
    expect(resolveScene({ locationId: "nonexistent", image: 0 })).toBeNull();
    expect(
      resolveScene({ locationId: introPhoto.locationId, image: 99 }),
    ).toBeNull();
  });

  it("attaches custom focal point when configured", () => {
    const scene = resolveScene({ locationId: "bukit-panomboman", image: 0 });
    expect(scene?.focus).toBe("42% 50%");
  });
});
