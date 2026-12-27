import { cn } from "cn";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

import { Section } from "../../../(components)/_primitives/section";
import { destinationImageSources } from "../tourism-images";

type Destination = {
  name: string;
  label: string;
  alt: string;
  description: string;
};

const DESTINATION_LOCATION_IDS = [
  "pantai-pandan",
  "pulau-mursala",
  "bukit-panomboman",
] as const;

export async function DestinationListSection() {
  const t = await getTranslations("tourism");
  const destinations = t.raw("destinations.items") as Destination[];

  return (
    <Section containerClassName="max-w-none gap-0 p-0 md:px-0">
      <h2 className="sr-only">{t("destinations.heading")}</h2>
      {destinations.map((destination, index) => {
        const locationId = DESTINATION_LOCATION_IDS[index];
        return (
          <article
            key={destination.name}
            className="grid min-h-[50svh] md:grid-cols-2"
          >
            <div
              className={cn(
                "relative min-h-[50svh]",
                index % 2 === 1 && "md:order-2",
              )}
            >
              <Image
                src={
                  destinationImageSources[index] ??
                  destinationImageSources[destinationImageSources.length - 1]
                }
                alt={destination.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div
              className={cn(
                "flex flex-col items-center justify-center gap-4 px-6 py-20 text-center md:px-16",
                index === 1
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground",
              )}
            >
              <p className="text-xs font-medium tracking-[0.14em] uppercase opacity-80">
                {destination.label}
              </p>
              <h3 className="font-serif text-4xl tracking-tighter md:text-5xl">
                {destination.name}
              </h3>
              <p className="max-w-md opacity-85">{destination.description}</p>
              {locationId && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2 border-current/40 text-current hover:bg-white/10 hover:text-current"
                  render={
                    <Link
                      href={{
                        pathname: "/map",
                        query: { location: locationId },
                      }}
                      aria-label={`${t("viewOnMap")}: ${destination.name}`}
                    />
                  }
                >
                  {t("viewOnMap")}
                </Button>
              )}
            </div>
          </article>
        );
      })}
    </Section>
  );
}
