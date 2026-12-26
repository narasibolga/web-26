import { Alert02Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

import type { Earthquake } from "@/lib/bmkg";
import { categoryMeta, type LocalizedLocation } from "@/lib/location-meta";

export type Severity = "red" | "yellow" | "green";

export type MapMode = "tourism" | "hazard";

type MapItemBase = {
  id: string;
  lat: number;
  lng: number;
  label: string;
};

export type TourismItem = Omit<LocalizedLocation, "name"> &
  MapItemBase & {
    mode: "tourism";
  };

export type HazardItem = MapItemBase & {
  mode: "hazard";
  severity: Severity;
  quake: Earthquake;
};

export type MapItem = TourismItem | HazardItem;

export const hazardColor: Record<Severity, string> = {
  red: "oklch(0.58 0.2 27)",
  yellow: "oklch(0.75 0.15 85)",
  green: "oklch(0.6 0.13 145)",
};

export function itemColor(item: MapItem): string {
  return item.mode === "hazard"
    ? hazardColor[item.severity]
    : categoryMeta[item.category].color;
}

export function itemIcon(item: MapItem): IconSvgElement {
  return item.mode === "hazard"
    ? Alert02Icon
    : categoryMeta[item.category].icon;
}

export function severityForQuake(q: Earthquake): Severity {
  if (q.magnitude >= 6.0 || q.tsunamiPotential) return "red";
  if (q.magnitude >= 5.0) return "yellow";
  return "green";
}

export function normalizeLocations(locs: LocalizedLocation[]): TourismItem[] {
  return locs.map(({ name, ...rest }) => ({
    ...rest,
    label: name,
    mode: "tourism",
  }));
}

export function normalizeQuakes(quakes: Earthquake[]): HazardItem[] {
  return quakes.map((q) => ({
    id: q.id,
    lat: q.lat,
    lng: q.lng,
    label: `${quakeMagnitude(q)} · ${q.region || `${q.lat.toFixed(2)}, ${q.lng.toFixed(2)}`}`,
    mode: "hazard",
    severity: severityForQuake(q),
    quake: q,
  }));
}

// "M5.2" on its own, as the map pin and the detail heading show it.
export function quakeMagnitude(q: Earthquake): string {
  return `M${q.magnitude.toFixed(1)}`;
}
