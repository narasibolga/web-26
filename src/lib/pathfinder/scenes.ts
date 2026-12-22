import { locations } from "@/lib/locations";

import type { ArchetypeCode } from "./scoring";

/** Points at one of a Location's own photos by its position in `images`. */
export type ScenePhoto = { locationId: string; image: number };

// Full-bleed backgrounds: only pick photos at least 1200px wide and without
// publisher watermarks.
export const introPhoto: ScenePhoto = {
  locationId: "pulau-kalimantung-na-menek",
  image: 0,
};

export const archetypePhotos: Record<ArchetypeCode, ScenePhoto> = {
  MRN: { locationId: "pantai-pandan", image: 1 },
  VYG: { locationId: "pantai-pulau-putri", image: 0 },
  TRK: { locationId: "bukit-tor-simarbarimbing", image: 0 },
  SKR: { locationId: "batu-lubang-sibolga", image: 0 },
  ANC: { locationId: "pantai-pandaratan-pondok-batu", image: 0 },
  SOC: { locationId: "bukit-panomboman", image: 0 },
  CRO: { locationId: "pantai-pelabuhan-lama", image: 0 },
  DRF: { locationId: "blue-spot-mursala", image: 0 },
};

// Horizontal focus for photos whose subject sits off-center, so a tall phone
// crop keeps it in view.
const focalPoints: Record<string, string> = {
  "/images/map/bukit-panomboman/1.webp": "42% 50%",
  "/images/map/tangga-seratus/1.webp": "28% 50%",
  "/images/map/air-terjun-sihobuk/2.webp": "36% 50%",
};

export function resolveScene({ locationId, image }: ScenePhoto) {
  const location = locations.find((l) => l.id === locationId);
  const src = location?.images[image];
  return location && src
    ? { src, name: location.name, focus: focalPoints[src] }
    : null;
}
