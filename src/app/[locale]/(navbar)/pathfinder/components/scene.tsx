"use client";

import { cn } from "cn";
import Image from "next/image";
import { type ReactNode, useRef, useState } from "react";

import { useMediaQuery } from "@/hooks/use-media-query";
import { resolveScene, type ScenePhoto } from "@/lib/pathfinder";

import { SceneShell } from "./scene-shell";

const REDUCE_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type SceneProps = {
  photo: ScenePhoto;
  /** Photos that may come next, loaded early so switching is instant. */
  upcoming?: ScenePhoto[];
  /** Names the place in the photo. Off during the quiz to keep it calm. */
  showPlace?: boolean;
  className?: string;
  children?: ReactNode;
};

export function Scene({
  photo,
  upcoming = [],
  showPlace = true,
  className,
  children,
}: SceneProps) {
  const reduceMotion = useMediaQuery(REDUCE_MOTION_QUERY);
  const requested = resolveScene(photo);
  const [base, setBase] = useState(requested);
  const [incoming, setIncoming] = useState<typeof requested>(null);
  const loadedRef = useRef<Set<string>>(new Set());

  const activeBase = reduceMotion ? requested : base;
  const activeIncoming = reduceMotion ? null : incoming;

  const scenes = new Map(
    [
      activeBase,
      activeIncoming,
      requested,
      ...upcoming.map(resolveScene),
    ].flatMap((scene) => (scene ? [[scene.src, scene] as const] : [])),
  );
  const place = activeIncoming ?? activeBase;

  return (
    <SceneShell
      className={className}
      placeName={showPlace ? place?.name : undefined}
      background={Array.from(scenes.values())
        .sort((a, b) => a.src.localeCompare(b.src))
        .map(({ src, focus }) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            // A landscape photo cropped to a tall phone renders wider than
            // the screen, so 100vw would load it blurry.
            sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
            style={{ objectPosition: focus }}
            loading="eager"
            onLoad={() => {
              loadedRef.current.add(src);
              if (
                !reduceMotion &&
                requested &&
                src === requested.src &&
                !incoming &&
                src !== base?.src
              ) {
                setIncoming(requested);
              }
            }}
            onAnimationEnd={() => {
              if (incoming && src === incoming.src) {
                setBase(incoming);
                setIncoming(null);
              }
            }}
            className={cn(
              "pointer-events-none object-cover select-none",
              src === activeIncoming?.src
                ? "z-1 animate-scene-in"
                : src !== activeBase?.src && "invisible",
            )}
          />
        ))}
    >
      {children}
    </SceneShell>
  );
}
