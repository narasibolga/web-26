import { describe, expect, it } from "bun:test";

import type { Map as MapLibreMap } from "maplibre-gl";

import type { MapItem } from "../lib/hazard";
import { CLUSTER_MAX_ZOOM, groupMarkers, singleGroups } from "./map-markers";

function mockMap(zoom: number, scale = 1000): MapLibreMap {
  return {
    getZoom: () => zoom,
    project: ([lng, lat]: [number, number]) => ({
      x: lng * scale,
      y: lat * scale,
    }),
  } as unknown as MapLibreMap;
}

const makeItem = (id: string, lat: number, lng: number): MapItem => ({
  id,
  lat,
  lng,
  label: id,
  mode: "tourism",
  category: "bahari",
  images: [],
  description: { en: "", id: "" },
});

describe("groupMarkers", () => {
  const a = makeItem("a", 1.74, 98.78);
  const b = makeItem("b", 1.745, 98.785); // ~7px from a at scale=1000
  const far = makeItem("far", 1.9, 98.9); // ~200px away

  it("returns single groups when zoom >= CLUSTER_MAX_ZOOM", () => {
    const result = groupMarkers(mockMap(CLUSTER_MAX_ZOOM), [a, b, far], null);
    expect(result).toEqual(singleGroups([a, b, far]));
  });

  it("merges nearby markers and averages their coordinates", () => {
    const result = groupMarkers(mockMap(12), [a, b, far], null);
    expect(result).toHaveLength(2);
    expect(result[0].key).toBe("a|b");
    expect(result[0].items).toHaveLength(2);
    expect(result[0].lat).toBeCloseTo((a.lat + b.lat) / 2);
    expect(result[0].lng).toBeCloseTo((a.lng + b.lng) / 2);
    expect(result[1].key).toBe("far");
  });

  it("never merges the selected item into a cluster", () => {
    const result = groupMarkers(mockMap(12), [a, b], "a");
    expect(result).toHaveLength(2);
    expect(result.map((g) => g.key)).toEqual(["a", "b"]);
  });
});
