"use client";

import { ExternalLinkIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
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
      className="group flex flex-col border border-border bg-background transition-[transform,background-color] duration-200 ease-out hover:-translate-y-1 hover:rotate-[0.5deg] hover:bg-white motion-reduce:transition-none"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden">
        {location.images[0] ? (
          <Image
            src={location.images[0]}
            alt={location.name[locale]}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <LocationImagePlaceholder
            category={location.category}
            name={location.name[locale]}
            className="h-full w-full"
          />
        )}
      </div>
      <div className="flex items-center justify-between gap-2 p-3">
        <h4 className="line-clamp-1 text-foreground uppercase">
          {location.name[locale]}
        </h4>
        <HugeiconsIcon
          icon={ExternalLinkIcon}
          size={16}
          className="text-foreground transition-colors"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
