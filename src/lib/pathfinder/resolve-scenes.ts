import { locations } from "@/lib/locations";

import {
  archetypePhotos,
  introPhoto,
  type ResolvedScene,
  sceneKey,
  type ScenePhoto,
} from "./scenes";
import { quizQuestions } from "./scoring";

// Horizontal focus for photos whose subject sits off-center, so a tall phone
// crop keeps it in view.
const focalPoints: Record<string, string> = {
  "/images/map/bukit-panomboman/1.webp": "42% 50%",
  "/images/map/tangga-seratus/1.webp": "28% 50%",
  "/images/map/air-terjun-sihobuk/2.webp": "36% 50%",
};

export function resolveScene({
  locationId,
  image,
}: ScenePhoto): ResolvedScene | null {
  const location = locations.find((l) => l.id === locationId);
  const src = location?.images[image];
  return location && src
    ? { src, name: location.name, focus: focalPoints[src] }
    : null;
}

export function buildPathfinderSceneMap(): Record<string, ResolvedScene> {
  const photos: ScenePhoto[] = [
    introPhoto,
    ...Object.values(archetypePhotos),
    ...quizQuestions.flatMap((q) => q.answers.map((a) => a.photo)),
  ];
  const map: Record<string, ResolvedScene> = {};
  for (const photo of photos) {
    const key = sceneKey(photo);
    if (key in map) continue;
    const resolved = resolveScene(photo);
    if (resolved) map[key] = resolved;
  }
  return map;
}
