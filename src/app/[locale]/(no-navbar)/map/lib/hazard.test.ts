import { describe, expect, it } from "bun:test";

import type { Earthquake } from "@/lib/bmkg";

import {
  formatDistance,
  formatMagnitude,
  haversineKm,
  normalizeLocations,
  normalizeQuakes,
  severityForQuake,
} from "../lib/hazard";

const baseQuake: Earthquake = {
  id: "20260101T000000",
  lat: 1.5,
  lng: 98.5,
  magnitude: 5.5,
  depth: 30,
  region: "Tapanuli",
  datetime: "2026-01-01T00:00:00Z",
  tsunamiPotential: false,
};

describe("severityForQuake", () => {
  it("returns red for magnitude >= 6.0", () => {
    expect(severityForQuake({ ...baseQuake, magnitude: 6.0 })).toBe("red");
    expect(severityForQuake({ ...baseQuake, magnitude: 7.5 })).toBe("red");
  });

  it("returns red when tsunamiPotential is true", () => {
    expect(
      severityForQuake({
        ...baseQuake,
        magnitude: 4.0,
        tsunamiPotential: true,
      }),
    ).toBe("red");
  });

  it("returns yellow for magnitude 5.0–5.9", () => {
    expect(severityForQuake({ ...baseQuake, magnitude: 5.0 })).toBe("yellow");
    expect(severityForQuake({ ...baseQuake, magnitude: 5.9 })).toBe("yellow");
  });

  it("returns green for magnitude < 5.0", () => {
    expect(severityForQuake({ ...baseQuake, magnitude: 4.9 })).toBe("green");
    expect(severityForQuake({ ...baseQuake, magnitude: 3.0 })).toBe("green");
  });
});

describe("normalizeQuakes", () => {
  it("produces MapItems with hazard mode and severity", () => {
    const items = normalizeQuakes([
      { ...baseQuake, magnitude: 6.0 },
      { ...baseQuake, magnitude: 4.0 },
    ]);
    expect(items).toHaveLength(2);
    expect(items[0].mode).toBe("hazard");
    expect(items[0].severity).toBe("red");
    expect(items[1].severity).toBe("green");
    expect(items[0].quake?.magnitude).toBe(6.0);
  });

  it("preserves id, lat, lng from quake and falls back to coordinates when region is empty", () => {
    const [item] = normalizeQuakes([baseQuake]);
    expect(item.id).toBe(baseQuake.id);
    expect(item.lat).toBe(baseQuake.lat);
    expect(item.lng).toBe(baseQuake.lng);
    expect(item.label).toBe("M5.5 · Tapanuli");

    const [noRegion] = normalizeQuakes([{ ...baseQuake, region: "" }]);
    expect(noRegion.label).toBe("M5.5 · 1.50, 98.50");
  });
});

describe("normalizeLocations", () => {
  it("produces MapItems with tourism mode", () => {
    const items = normalizeLocations([
      {
        id: "loc1",
        lat: 1.5,
        lng: 98.5,
        name: "Beach",
        category: "bahari",
        images: ["/img1.webp"],
        description: "desc",
        address: "Jl. Example No. 1",
        visitInfo: {
          admission: "Free",
        },
      },
    ]);
    expect(items[0].mode).toBe("tourism");
    expect(items[0].label).toBe("Beach");
    expect(items[0].category).toBe("bahari");
    expect(items[0].address).toBe("Jl. Example No. 1");
    expect(items[0].visitInfo?.admission).toBe("Free");
  });
});

describe("distance and magnitude formatting", () => {
  it("computes haversine distance accurately", () => {
    expect(
      haversineKm({ lat: 1.74, lng: 98.78 }, { lat: 1.74, lng: 98.78 }),
    ).toBe(0);
    const km = haversineKm(
      { lat: 1.7431, lng: 98.7833 },
      { lat: 1.6626, lng: 98.5269 },
    );
    expect(km).toBeGreaterThan(25);
    expect(km).toBeLessThan(35);
  });

  it("formats sub-km distances in meters and longer distances in km", () => {
    expect(formatDistance(0.32, "en")).toBe("300 m");
    expect(formatDistance(2.4, "en")).toBe("2.4 km");
    expect(formatDistance(2.4, "id")).toBe("2,4 km");
    expect(formatDistance(142.3, "en")).toBe("142 km");
  });

  it("formats magnitudes according to locale", () => {
    expect(formatMagnitude(5.2, "en")).toBe("5.2");
    expect(formatMagnitude(5.2, "id")).toBe("5,2");
  });
});
