import Image from "next/image";

import { LocationImagePlaceholder } from "@/components/location-image-placeholder";
import { Link } from "@/i18n/navigation";
import type { PathfinderLocationSummary } from "@/lib/location-meta";

export function PathfinderLocationCard({
  location,
}: {
  location: PathfinderLocationSummary;
}) {
  return (
    <Link
      href={`/map?location=${location.id}`}
      className="group flex flex-col gap-3 rounded-3xl"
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
      <h3 className="font-serif text-2xl leading-tight">{location.name}</h3>
      <p className="line-clamp-2 text-foreground/70">{location.description}</p>
    </Link>
  );
}
