import {
  BeachIcon,
  CafeIcon,
  GiftIcon,
  Hotel01Icon,
  LandmarkIcon,
  MountainIcon,
  PaintBoardIcon,
  RestaurantIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@hugeicons/react";

export const BAY_CENTER = { lat: 1.7431, lng: 98.7833 };

function toDMS(value: number, isLat: boolean): string {
  const dir = isLat ? (value >= 0 ? "N" : "S") : value >= 0 ? "E" : "W";
  const abs = Math.abs(value);
  const deg = Math.floor(abs);
  const min = Math.floor((abs - deg) * 60);
  return `${deg}°${String(min).padStart(2, "0")}′${dir}`;
}

export function formatCoord(lat: number, lng: number): string {
  return `${toDMS(lat, true)} ${toDMS(lng, false)}`;
}

export const categoryMeta = {
  bahari: { color: "oklch(0.46 0.09 215)", icon: BeachIcon },
  tematik: { color: "oklch(0.48 0.09 15)", icon: PaintBoardIcon },
  "alam-panorama": { color: "oklch(0.40 0.08 160)", icon: MountainIcon },
  "sejarah-rekreasi": { color: "oklch(0.46 0.07 62)", icon: LandmarkIcon },
  akomodasi: { color: "oklch(0.44 0.07 265)", icon: Hotel01Icon },
  kuliner: { color: "oklch(0.50 0.11 40)", icon: RestaurantIcon },
  kafe: { color: "oklch(0.43 0.06 52)", icon: CafeIcon },
  "oleh-oleh": { color: "oklch(0.54 0.09 82)", icon: GiftIcon },
} satisfies Record<string, { color: string; icon: IconSvgElement }>;

export type LocationCategory = keyof typeof categoryMeta;

export const categoryOrder = Object.keys(categoryMeta) as LocationCategory[];

type LocalizedText = { en: string; id: string };

export const VISIT_INFO_LOCALIZED_KEYS = [
  "admission",
  "openingHours",
  "bestTime",
  "visitDuration",
  "checkIn",
  "checkOut",
  "priceRange",
  "suitableFor",
  "menu",
  "flavor",
  "featuredProduct",
  "products",
  "advantages",
] as const;

type VisitInfoLocalizedKey = (typeof VISIT_INFO_LOCALIZED_KEYS)[number];

type VisitInformation = Partial<
  Record<VisitInfoLocalizedKey, LocalizedText>
> & {
  contact?: string;
};

export type LocalizedVisitInformation = Partial<
  Record<VisitInfoLocalizedKey, string>
> & {
  contact?: string;
};

export type Location = {
  id: string;
  name: string;
  category: LocationCategory;
  lat: number;
  lng: number;
  images: string[];
  description: LocalizedText;
  address?: string;
  visitInfo?: VisitInformation;
  activities?: LocalizedText[];
  facilities?: LocalizedText[];
  notes?: LocalizedText[];
};

export type LocalizedLocation = {
  id: string;
  name: string;
  category: LocationCategory;
  lat: number;
  lng: number;
  images: string[];
  description: string;
  address?: string;
  visitInfo?: LocalizedVisitInformation;
  activities?: string[];
  facilities?: string[];
  notes?: string[];
};

export type PathfinderLocationSummary = {
  id: string;
  name: string;
  category: LocationCategory;
  image?: string;
  description: string;
};
