import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { LocationImagePlaceholder } from "@/components/location-image-placeholder";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { LocationCategory } from "@/lib/location-meta";
import { locations } from "@/lib/locations";

import { CardCarousel } from "../_primitives/card-carousel";
import { SectionHeading } from "../_primitives/section-heading";

const adventureCategories = new Set<LocationCategory>([
  "bahari",
  "tematik",
  "alam-panorama",
  "sejarah-rekreasi",
]);

export async function AdventureSection() {
  const t = await getTranslations("adventure-section");
  const tNav = await getTranslations("navbar");
  const exploreLabel = t("explore");

  const slides = locations
    .filter((location) => adventureCategories.has(location.category))
    .map((location) => ({
      key: location.id,
      content: (
        <article className="flex flex-col gap-5">
          <div className="relative h-72 overflow-hidden rounded-2xl md:h-96 lg:h-[28rem]">
            {location.images[0] ? (
              <Image
                src={location.images[0]}
                alt={location.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <LocationImagePlaceholder
                category={location.category}
                name={location.name}
                className="h-full w-full"
              />
            )}
          </div>

          <div className="flex flex-col justify-between gap-4">
            <h3 className="font-serif text-2xl leading-tight text-balance text-secondary-foreground">
              {location.name}
            </h3>

            <Button
              variant="outline"
              className="w-fit px-5"
              render={
                <Link
                  href={{ pathname: "/map", query: { location: location.id } }}
                  aria-label={`${exploreLabel}: ${location.name}`}
                />
              }
            >
              {exploreLabel}
            </Button>
          </div>
        </article>
      ),
    }));

  return (
    <section className="bg-secondary pb-20">
      <Container className="items-center gap-10">
        <SectionHeading className="text-center text-secondary-foreground">
          {t("heading")}
        </SectionHeading>

        <Button variant="outline" render={<Link href="/map" />}>
          {t("cta")}
        </Button>
      </Container>

      <CardCarousel
        items={slides}
        controlVariant="outline"
        controlButtonClassName="border-secondary-foreground bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"
        previousLabel={tNav("accessibility.previousSlide")}
        nextLabel={tNav("accessibility.nextSlide")}
      />
    </section>
  );
}
