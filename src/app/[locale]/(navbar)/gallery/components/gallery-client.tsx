"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { PageHero } from "@/app/[locale]/(components)/_primitives/page-hero";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUpdateSearchParams } from "@/i18n/search-params";
import {
  galleryImagePath,
  type GalleryWeekKey,
  getAllWeekKeys,
  getWeekPhotos,
} from "@/lib/gallery";

import { GalleryEmptyIllustration } from "./gallery-empty-illustration";
import { Lightbox, type LightboxPhoto } from "./lightbox";

export function GalleryClient() {
  const t = useTranslations("gallery");
  const tNav = useTranslations("navbar");
  const searchParams = useSearchParams();
  const updateSearchParams = useUpdateSearchParams();
  const allWeeks = getAllWeekKeys();
  const weekParam = searchParams.get("week");
  const candidateWeek = weekParam
    ? (`week-${weekParam}` as GalleryWeekKey)
    : null;
  const activeWeek: GalleryWeekKey =
    candidateWeek && allWeeks.includes(candidateWeek)
      ? candidateWeek
      : "week-1";
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const photosForWeek = (key: GalleryWeekKey): LightboxPhoto[] => {
    const weekNumber = Number(key.replace("week-", ""));
    return getWeekPhotos(key).map((photo) => ({
      ...photo,
      alt: t("photoAlt", { week: weekNumber, photo: photo.id }),
    }));
  };
  const activePhotos = photosForWeek(activeWeek);
  const activeWeekLabel = t("week", {
    n: Number(activeWeek.replace("week-", "")),
  });

  return (
    <Tabs
      value={activeWeek}
      onValueChange={(value) => {
        if (value) {
          const weekNum = value.replace("week-", "");
          updateSearchParams((params) => {
            if (weekNum === "1") params.delete("week");
            else params.set("week", weekNum);
          });
          setLightboxIndex(0);
        }
      }}
      className="gap-0"
    >
      <PageHero
        imageSrc="/images/gallery/cover.webp"
        imageAlt={t("hero.imageAlt")}
        heading={t("hero.heading")}
        containerClassName="max-w-none pb-6"
        headingClassName="mb-4"
      >
        <TabsList
          variant="line"
          className="z-10 mx-auto flex-wrap justify-center gap-x-3 gap-y-1 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
        >
          {allWeeks.map((key) => {
            const count = getWeekPhotos(key).length;
            return (
              <TabsTrigger
                key={key}
                value={key}
                className="flex-none gap-1.5 rounded-none border-none px-2 py-2 text-sm font-medium text-white/80 uppercase decoration-2 underline-offset-8 after:hidden hover:text-white data-[selected]:bg-transparent data-[selected]:text-white data-[selected]:underline"
              >
                <span>
                  {t("week", { n: Number(key.replace("week-", "")) })}
                </span>
                <span className="text-xs text-white/60 tabular-nums">
                  {count}
                </span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </PageHero>

      <section className="bg-background">
        <Container className="pt-8">
          <PageBreadcrumb
            ariaLabel={tNav("accessibility.breadcrumb")}
            homeLabel={tNav("links.home")}
            currentLabel={tNav("links.gallery")}
          />
          {allWeeks.map((key) => {
            const weekPhotos = photosForWeek(key);
            return (
              <TabsContent key={key} value={key} className="min-h-[40svh]">
                {weekPhotos.length === 0 ? (
                  <div className="mx-auto max-w-md rounded-xs transition-opacity duration-200 ease-out starting:opacity-0">
                    <Empty>
                      <EmptyHeader>
                        <EmptyMedia>
                          <GalleryEmptyIllustration />
                        </EmptyMedia>
                        <EmptyTitle>{t("empty.title")}</EmptyTitle>
                        <EmptyDescription>
                          {t("empty.description")}
                        </EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  </div>
                ) : (
                  <div className="columns-1 gap-3 transition-opacity duration-200 ease-out *:mb-3 sm:columns-2 lg:columns-4 starting:opacity-0">
                    {weekPhotos.map((photo, i) => (
                      <button
                        key={`${key}-${photo.id}`}
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => {
                          setLightboxIndex(i);
                          setLightboxOpen(true);
                        }}
                        onContextMenu={(e) => e.preventDefault()}
                        className="group relative block w-full overflow-hidden rounded-sm bg-muted outline-none select-none focus-visible:ring-2 focus-visible:ring-primary"
                        style={{ aspectRatio: photo.aspect }}
                      >
                        <Image
                          src={galleryImagePath(key, photo.id)}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          draggable={false}
                          className="pointer-events-none object-cover transition-[scale] duration-300 ease-out select-none group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Container>
      </section>

      <Lightbox
        weekKey={activeWeek}
        weekLabel={activeWeekLabel}
        photos={activePhotos}
        open={lightboxOpen}
        index={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setLightboxIndex}
      />
    </Tabs>
  );
}
