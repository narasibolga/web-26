"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";

import { LocationImagePlaceholder } from "@/components/location-image-placeholder";
import { Link } from "@/i18n/navigation";
import type { PathfinderLocationSummary } from "@/lib/location-meta";
import type { Dimension } from "@/lib/pathfinder";

export function PathfinderLocationCard({
  location,
  matchedTraits = [],
}: {
  location: PathfinderLocationSummary;
  matchedTraits?: Dimension[];
}) {
  const tMap = useTranslations("map");
  const tPathfinder = useTranslations("pathfinder");

  return (
    <Link
      href={`/map?location=${location.id}`}
      className="group flex flex-col gap-2.5 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl">
        {location.image ? (
          <Image
            src={location.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-[scale] duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <LocationImagePlaceholder
            category={location.category}
            name={location.name}
            className="h-full w-full"
          />
        )}
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
        <span className="text-xs font-medium tracking-wider text-foreground/60 uppercase">
          {tMap(`kategori.${location.category}`)}
        </span>
        {matchedTraits.length > 0 && (
          <span className="text-xs text-muted-foreground">
            {matchedTraits
              .map((dim) => tPathfinder(`traits.${dim}` as const))
              .join(" · ")}
          </span>
        )}
      </div>
      <h3 className="font-serif text-2xl leading-tight">{location.name}</h3>
      <p className="line-clamp-2 text-foreground/70">{location.description}</p>
    </Link>
  );
}
