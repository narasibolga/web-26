import { describe, expect, it } from "bun:test";

import { formatLocaleDate } from "./datetime";

describe("formatLocaleDate", () => {
  it("returns empty string for invalid ISO dates", () => {
    expect(formatLocaleDate("not-a-date", "en", "quakeDate")).toBe("");
    expect(formatLocaleDate("", "id", "quakeDateTime")).toBe("");
  });

  it("formats valid ISO dates in Asia/Jakarta (UTC+7)", () => {
    // 2026-06-01T10:30:00Z -> 17:30 WIB
    const enDate = formatLocaleDate("2026-06-01T10:30:00Z", "en", "quakeDate");
    expect(enDate).toContain("17:30");
    expect(enDate).toContain("Jun");

    const idDateTime = formatLocaleDate(
      "2026-06-01T10:30:00Z",
      "id",
      "quakeDateTime",
    );
    expect(idDateTime).toContain("17");
    expect(idDateTime).toContain("30");
    expect(idDateTime).toContain("2026");
  });
});
