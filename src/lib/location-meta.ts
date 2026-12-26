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
  bahari: { color: "oklch(0.58 0.14 220)", icon: BeachIcon },
  tematik: { color: "oklch(0.6 0.16 335)", icon: PaintBoardIcon },
  "alam-panorama": { color: "oklch(0.52 0.1 140)", icon: MountainIcon },
  "sejarah-rekreasi": { color: "oklch(0.58 0.09 60)", icon: LandmarkIcon },
  akomodasi: { color: "oklch(0.55 0.13 285)", icon: Hotel01Icon },
  kuliner: { color: "oklch(0.62 0.16 35)", icon: RestaurantIcon },
  kafe: { color: "oklch(0.57 0.11 72)", icon: CafeIcon },
  "oleh-oleh": { color: "oklch(0.66 0.12 85)", icon: GiftIcon },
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
