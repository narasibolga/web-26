"use client";

import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { resolveScene, type ScenePhoto } from "@/lib/pathfinder";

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
  const requested = resolveScene(photo);
  const [base, setBase] = useState(requested);
  const [incoming, setIncoming] = useState<typeof requested>(null);
  const loadedRef = useRef<Set<string>>(new Set());

  // One fade at a time, and only once the next photo is ready to paint.
  useEffect(() => {
    if (
      requested &&
      !incoming &&
      requested.src !== base?.src &&
      loadedRef.current.has(requested.src)
    ) {
      setIncoming(requested);
    }
  }, [requested, incoming, base]);

  const scenes = new Map(
    [base, incoming, requested, ...upcoming.map(resolveScene)].flatMap(
      (scene) => (scene ? [[scene.src, scene] as const] : []),
    ),
  );
  const place = incoming ?? base;

  return (
    <section
      className={cn(
        "relative isolate flex min-h-svh flex-col overflow-hidden bg-foreground text-white",
        className,
      )}
    >
      {/* Sized to the screen, not the section, so a photo keeps its crop when
          the section gets shorter for the result. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-svh min-h-full">
        {/* The next photo fades in on top while the current one stays opaque
            underneath, so the background color never shows through. */}
        {Array.from(scenes.values())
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
                src === incoming?.src
                  ? "z-1 animate-scene-in"
                  : src !== base?.src && "invisible",
              )}
            />
          ))}
      </div>
      <div className="absolute inset-0 -z-8 bg-linear-to-t from-black/75 via-black/45 via-40% to-transparent to-75%" />
      {/* Keeps the white navbar readable over bright skies. */}
      <div className="absolute inset-x-0 top-0 -z-8 h-48 bg-linear-to-b from-black/55 to-transparent" />

      {/* Same side padding as the navbar, so both share their edges. */}
      <div className="flex flex-1 flex-col justify-end gap-10 px-6 pt-28 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] md:px-12 md:pt-40 md:pb-10 lg:px-20">
        {children}
        {showPlace && place && (
          <p className="flex items-center gap-1.5 text-sm text-white/80">
            <HugeiconsIcon icon={Location01Icon} size={16} aria-hidden="true" />
            {place.name}
          </p>
        )}
      </div>
    </section>
  );
}
