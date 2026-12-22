"use client";

import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { useLocale } from "next-intl";
import Image from "next/image";
import { type ReactNode, useState } from "react";

import { Container } from "@/components/layout/container";
import { resolveScene, type ScenePhoto } from "@/lib/pathfinder";

type SceneProps = {
  photo: ScenePhoto;
  /** Photos that may come next, mounted early so switching is instant. */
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
  const locale = useLocale();
  const requested = resolveScene(photo);
  const [shown, setShown] = useState(requested);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());

  // On a slow connection, keep the current photo up until the next one is in.
  if (requested && requested.src !== shown?.src && loaded.has(requested.src)) {
    setShown(requested);
  }

  const scenes = new Map(
    [shown, requested, ...upcoming.map(resolveScene)].flatMap((scene) =>
      scene ? [[scene.src, scene] as const] : [],
    ),
  );

  return (
    <section
      className={cn(
        "relative isolate flex min-h-svh flex-col overflow-hidden bg-foreground text-white",
        className,
      )}
    >
      {/* The incoming photo fades in on top while the old one stays opaque
          underneath, so the crossfade never dips to the background color. */}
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
            onLoad={() => setLoaded((prev) => new Set(prev).add(src))}
            className={cn(
              "pointer-events-none -z-10 object-cover transition-opacity ease-out select-none motion-reduce:transition-none",
              src === shown?.src
                ? "-z-9 opacity-100 duration-500"
                : "opacity-0 delay-500 duration-0",
            )}
          />
        ))}
      <div className="absolute inset-0 -z-8 bg-linear-to-t from-black/75 via-black/45 via-40% to-transparent to-75%" />
      {/* Keeps the white navbar readable over bright skies. */}
      <div className="absolute inset-x-0 top-0 -z-8 h-48 bg-linear-to-b from-black/55 to-transparent" />

      <Container className="flex-1 justify-end gap-10 pt-28 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] md:pt-40 md:pb-10">
        {children}
        {showPlace && shown && (
          <p className="flex items-center gap-1.5 text-sm text-white/80">
            <HugeiconsIcon icon={Location01Icon} size={16} aria-hidden="true" />
            {shown.name[locale]}
          </p>
        )}
      </Container>
    </section>
  );
}
