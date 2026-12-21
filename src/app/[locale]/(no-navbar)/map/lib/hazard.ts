import { Alert02Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

import type { Earthquake } from "@/lib/bmkg";
import {
  categoryColor,
  categoryIcon,
  type LocalizedText,
  type Location,
  type LocationCategory,
  type VisitInformation,
} from "@/lib/locations";

export type Severity = "red" | "yellow" | "green";

export type MapMode = "tourism" | "hazard";

type MapItemBase = {
  id: string;
  lat: number;
  lng: number;
  label: LocalizedText;
};

export type TourismItem = MapItemBase & {
  mode: "tourism";
  category: LocationCategory;
  images: string[];
  description: LocalizedText;
  address?: string;
  visitInfo?: VisitInformation;
  activities?: LocalizedText[];
  facilities?: LocalizedText[];
  notes?: LocalizedText[];
};

export type HazardItem = MapItemBase & {
  mode: "hazard";
  severity: Severity;
  quake: Earthquake;
};

export type MapItem = TourismItem | HazardItem;

const hazardColor: Record<Severity, string> = {
  red: "oklch(0.58 0.2 27)",
  yellow: "oklch(0.75 0.15 85)",
  green: "oklch(0.6 0.13 145)",
};

const hazardIcon: IconSvgElement = Alert02Icon;

export function itemColor(item: MapItem): string {
  if (item.mode === "hazard") return hazardColor[item.severity];
  return categoryColor[item.category];
}

export function itemIcon(item: MapItem): IconSvgElement {
  if (item.mode === "hazard") return hazardIcon;
  return categoryIcon[item.category];
}

export function severityForQuake(q: Earthquake): Severity {
  if (q.magnitude >= 6.0 || q.tsunamiPotential) return "red";
  if (q.magnitude >= 5.0) return "yellow";
  return "green";
}

export function normalizeLocations(locs: Location[]): TourismItem[] {
  return locs.map((l) => ({
    id: l.id,
    lat: l.lat,
    lng: l.lng,
    label: l.name,
    mode: "tourism",
    category: l.category,
    images: l.images,
    description: l.description,
    address: l.address,
    visitInfo: l.visitInfo,
    activities: l.activities,
    facilities: l.facilities,
    notes: l.notes,
  }));
}

export function normalizeQuakes(quakes: Earthquake[]): HazardItem[] {
  return quakes.map((q) => ({
    id: q.id,
    lat: q.lat,
    lng: q.lng,
    label: quakeLabel(q),
    mode: "hazard",
    severity: severityForQuake(q),
    quake: q,
  }));
}

// "M5.2" on its own, as the map pin and the detail heading show it.
export function quakeMagnitude(q: Earthquake): string {
  return `M${q.magnitude.toFixed(1)}`;
}

// Magnitude and place, as the card title shows it.
export function quakeTitle(q: Earthquake, place: string): string {
  return `${quakeMagnitude(q)} · ${place}`;
}

function quakeLabel(q: Earthquake): LocalizedText {
  const en = quakeTitle(
    q,
    q.region || `${q.lat.toFixed(2)}, ${q.lng.toFixed(2)}`,
  );
  return { en, id: en };
}
