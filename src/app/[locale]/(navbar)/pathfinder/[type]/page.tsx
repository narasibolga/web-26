import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import { SectionHeading } from "@/app/[locale]/(components)/_primitives/section-heading";
import { Container } from "@/components/layout/container";
import { LocationImagePlaceholder } from "@/components/location-image-placeholder";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getPathfinderLocationSummaries } from "@/lib/locations";
import { buildLocalePageMetadata } from "@/lib/metadata";
import {
  archetypeCodes,
  archetypePhotos,
  archetypeTotals,
  archetypeTraits,
  rankLocations,
} from "@/lib/pathfinder";
import { resolveScene } from "@/lib/pathfinder/resolve-scenes";
import { SITE_URL } from "@/lib/site";

import { SceneShell } from "../components/scene-shell";

type Props = { params: Promise<{ locale: Locale; type: string }> };

export function generateStaticParams() {
  return archetypeCodes.map((code) => ({ type: code.toLowerCase() }));
}

function findCode(type: string) {
  const normalized = type.toLowerCase();
  const code = archetypeCodes.find((c) => c.toLowerCase() === normalized);
  if (!code) notFound();
  return code;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, type } = await params;
  const code = findCode(type);
  const slug = code.toLowerCase();
  const t = await getTranslations({ locale, namespace: "pathfinder" });
  const name = t(`archetypes.${code}.name` as const);
  return buildLocalePageMetadata({
    locale,
    title: t("shareText", { name }),
    description: t(`archetypes.${code}.blurb` as const),
    segment: `pathfinder/${slug}`,
    image: {
      // JPEG copies of the scene photos: chat apps are unreliable with WebP.
      url: `${SITE_URL}/images/pathfinder/${slug}.jpg`,
      width: 1200,
      height: 630,
      alt: name,
    },
  });
}

/** Where a shared Pathfinder result lands. */
export default async function SharedResultPage({ params }: Props) {
  const { locale, type } = await params;
  setRequestLocale(locale);
  const code = findCode(type);
  const t = await getTranslations({ locale, namespace: "pathfinder" });
  const tMap = await getTranslations({ locale, namespace: "map" });
  const scene = resolveScene(archetypePhotos[code]);
  const traits = archetypeTraits(code).map((dim) =>
    t(`traits.${dim}` as const),
  );
  const picks = rankLocations(archetypeTotals(code), 6);
  const locationSummaries = getPathfinderLocationSummaries(locale);

  return (
    <>
      <SceneShell
        placeName={scene?.name}
        className="min-h-[85svh]"
        background={
          scene && (
            <Image
              src={scene.src}
              alt=""
              fill
              preload
              sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
              style={{ objectPosition: scene.focus }}
              className="pointer-events-none object-cover select-none"
            />
          )
        }
      >
        <div className="flex flex-col items-start gap-6">
          <h1 className="font-serif text-5xl tracking-tighter md:text-8xl">
            {t(`archetypes.${code}.name` as const)}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed md:text-xl">
            {t(`archetypes.${code}.blurb` as const)}
          </p>
          <p className="text-white/80">{traits.join(" · ")}</p>
          <p className="text-lg font-medium">{t("sharedPrompt")}</p>
          <Button
            variant="tertiary"
            className="h-12 px-8"
            render={<Link href="/pathfinder" />}
          >
            {t("sharedStart")}
          </Button>
          {picks.length > 0 && (
            <a
              href="#archetype-picks"
              className="inline-flex items-center gap-1.5 text-sm text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <span>{t("seePicks")}</span>
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                className="size-4"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </SceneShell>

      {picks.length > 0 && (
        <Container
          id="archetype-picks"
          className="max-w-none scroll-mt-20 gap-10 px-6 md:px-12 lg:px-20"
        >
          <SectionHeading>{t("yourPicks")}</SectionHeading>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map((result) => {
              const location = locationSummaries[result.locationId];
              if (!location) return null;
              return (
                <li key={result.locationId}>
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
                      {result.matchedTraits.length > 0 && (
                        <span className="text-xs text-muted-foreground">
                          {result.matchedTraits
                            .map((dim) => t(`traits.${dim}` as const))
                            .join(" · ")}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl leading-tight">
                      {location.name}
                    </h3>
                    <p className="line-clamp-2 text-foreground/70">
                      {location.description}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex justify-center pt-4">
            <Button
              variant="outline-foreground"
              size="lg"
              render={<Link href="/map" />}
              className="px-8"
            >
              {t("exploreMap")}
            </Button>
          </div>
        </Container>
      )}
    </>
  );
}
