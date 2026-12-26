import type { ArchetypeCode } from "./scoring";

/** Points at one of a Location's own photos by its position in `images`. */
export type ScenePhoto = { locationId: string; image: number };

export type ResolvedScene = {
  src: string;
  name: string;
  focus?: string;
};

export function sceneKey({ locationId, image }: ScenePhoto): string {
  return `${locationId}:${image}`;
}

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
