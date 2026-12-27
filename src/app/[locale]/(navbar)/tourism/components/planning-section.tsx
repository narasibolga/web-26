import {
  CarParking01Icon,
  ExternalLinkIcon,
  FerryBoatIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

import { CardCarousel } from "@/app/[locale]/(components)/_primitives/card-carousel";
import { Section } from "@/app/[locale]/(components)/_primitives/section";
import { SectionHeading } from "@/app/[locale]/(components)/_primitives/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

import { planningStopImageSources } from "../tourism-images";

type CostItem = { name: string; detail: string; price: string };
type MapItem = { name: string; href: string };

const STOP_LOCATION_IDS = [
  "pantai-pandan",
  "pulau-mursala",
  "bukit-panomboman",
  "seafood-malaya",
  "keripik-sambal-special",
] as const;

export async function PlanningSection() {
  const t = await getTranslations("tourism");
  const tNav = await getTranslations("navbar");
  const costs = t.raw("cost.items") as CostItem[];
  const maps = t.raw("maps.items") as MapItem[];
  const openMapLabel = t("maps.open");

  const stopSlides = maps.map((stop, index) => {
    const locationId = STOP_LOCATION_IDS[index];
    return {
      key: stop.href,
      content: (
        <article className="relative h-80 overflow-hidden rounded-xl md:h-104">
          <Image
            src={
              planningStopImageSources[index] ??
              planningStopImageSources[planningStopImageSources.length - 1]
            }
            alt={stop.name}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 768px) 50vw, (max-width: 1024px) 45vw, 28vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-6">
            <h4 className="font-serif text-2xl text-white">{stop.name}</h4>
            <div className="flex w-full flex-col gap-2">
              <a
                href={stop.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${openMapLabel}: ${stop.name}`}
                className={cn(
                  buttonVariants({ variant: "tertiary" }),
                  "w-full",
                )}
              >
                {openMapLabel}
                <HugeiconsIcon
                  icon={ExternalLinkIcon}
                  data-icon="inline-end"
                  aria-hidden="true"
                />
              </a>
              {locationId && (
                <Link
                  href={{ pathname: "/map", query: { location: locationId } }}
                  aria-label={`${t("viewOnMap")}: ${stop.name}`}
                  className="text-center text-xs font-medium tracking-wider text-white/85 uppercase underline-offset-4 hover:text-white hover:underline"
                >
                  {t("viewOnMap")}
                </Link>
              )}
            </div>
          </div>
        </article>
      ),
    };
  });

  return (
    <Section
      id="planning"
      className="scroll-mt-20 bg-background"
      containerClassName="items-center gap-10 text-foreground md:gap-14"
    >
      <div className="max-w-2xl text-center">
        <SectionHeading
          id="planning-heading"
          className="text-balance text-primary"
        >
          {t("planning.heading")}
        </SectionHeading>
      </div>

      <div className="flex w-full flex-col gap-16 md:gap-24">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4">
          <dl className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            {costs.map((item, index) => (
              <div
                key={item.name}
                className={cn(
                  "flex flex-col items-center gap-3 rounded-xl p-8 text-center",
                  index === 0
                    ? "bg-secondary text-secondary-foreground"
                    : "border border-primary/15 bg-surface-tint text-primary",
                )}
              >
                <HugeiconsIcon
                  icon={index === 0 ? FerryBoatIcon : CarParking01Icon}
                  className="size-8"
                  aria-hidden="true"
                />
                <dt className="font-serif text-3xl leading-tight">
                  {item.name}
                </dt>
                <dd className="max-w-sm leading-7 opacity-80">{item.detail}</dd>
                <dd className="mt-auto w-full border-t border-current/15 pt-4 font-heading text-lg">
                  {item.price}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <section
          aria-labelledby="stops-heading"
          className="flex w-full flex-col items-center"
        >
          <h3
            id="stops-heading"
            className="mt-3 max-w-2xl text-center font-serif text-3xl tracking-tight text-primary sm:text-4xl md:text-5xl"
          >
            {t("maps.heading")}
          </h3>
          <CardCarousel
            items={stopSlides}
            className="mt-8 w-full sm:mt-10"
            edgeMarginClassName={{
              first: "ms-2 sm:ms-4 md:ms-8",
              last: "me-2 sm:me-4 md:me-8",
            }}
            controlsClassName="mt-8 sm:mt-10"
            previousLabel={tNav("accessibility.previousSlide")}
            nextLabel={tNav("accessibility.nextSlide")}
          />
        </section>
      </div>
    </Section>
  );
}
