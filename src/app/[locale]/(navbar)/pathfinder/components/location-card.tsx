import Image from "next/image";

import { LocationImagePlaceholder } from "@/components/location-image-placeholder";
import { Link } from "@/i18n/navigation";
import type { PathfinderLocationSummary } from "@/lib/location-meta";

export function PathfinderLocationCard({
  location,
  categoryLabel,
  traitsLabel,
}: {
  location: PathfinderLocationSummary;
  categoryLabel: string;
  traitsLabel?: string;
}) {
  return (
    <Link
      href={`/map?location=${location.id}`}
      className="group flex flex-col gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl">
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
        <span className="text-[11px] font-medium tracking-[0.12em] text-primary/80 uppercase">
          {categoryLabel}
        </span>
        {traitsLabel && (
          <span className="text-xs text-muted-foreground">{traitsLabel}</span>
        )}
      </div>
      <h3 className="font-serif text-2xl leading-tight text-primary">
        {location.name}
      </h3>
      <p className="line-clamp-2 text-foreground/75">{location.description}</p>
    </Link>
  );
}
