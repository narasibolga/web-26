"use client";

import { useLocale } from "next-intl";
import Image from "next/image";

import { LocationImagePlaceholder } from "@/components/location-image-placeholder";
import { Link } from "@/i18n/navigation";
import { locations } from "@/lib/locations";
import type { ScoredLocation } from "@/lib/pathfinder";

export function PathfinderLocationCard({ result }: { result: ScoredLocation }) {
  const locale = useLocale();

  const location = locations.find((l) => l.id === result.locationId);
  if (!location) return null;

  return (
    <Link
      href={`/map?location=${result.locationId}`}
      className="group flex flex-col gap-3 rounded-3xl"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl">
        {location.images[0] ? (
          <Image
            src={location.images[0]}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-[scale] duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <LocationImagePlaceholder
            category={location.category}
            name={location.name[locale]}
            className="h-full w-full"
          />
        )}
      </div>
      <h3 className="font-serif text-2xl leading-tight">
        {location.name[locale]}
      </h3>
      <p className="line-clamp-2 text-foreground/70">
        {location.description[locale]}
      </p>
    </Link>
  );
}
