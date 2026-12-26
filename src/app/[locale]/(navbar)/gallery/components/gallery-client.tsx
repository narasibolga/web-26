"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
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
  const [activeWeek, setActiveWeek] = useState<GalleryWeekKey>("week-1");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const allWeeks = getAllWeekKeys();
  const weekNumber = Number(activeWeek.replace("week-", ""));
  const photos: LightboxPhoto[] = getWeekPhotos(activeWeek).map((photo) => ({
    ...photo,
    alt: t("photoAlt", { week: weekNumber, photo: photo.id }),
  }));

  return (
    <Tabs
      value={activeWeek}
      onValueChange={(value) => {
        if (value) setActiveWeek(value);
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
          className="z-10 mx-auto flex-wrap gap-4 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
        >
          {allWeeks.map((key) => (
            <TabsTrigger
              key={key}
              value={key}
              className="flex-none rounded-none border-none px-0 py-0 text-sm font-medium text-white/80 uppercase after:hidden hover:text-white data-[selected]:bg-transparent data-[selected]:text-white data-[selected]:underline"
            >
              {t("week", { n: Number(key.replace("week-", "")) })}
            </TabsTrigger>
          ))}
        </TabsList>
      </PageHero>

      <section className="bg-background">
        <Container className="pt-8">
          <PageBreadcrumb
            ariaLabel={tNav("accessibility.breadcrumb")}
            homeLabel={tNav("links.home")}
            currentLabel={tNav("links.gallery")}
          />
          {allWeeks.map((key) => (
            <TabsContent key={key} value={key} className="min-h-[40svh]">
              {photos.length === 0 ? (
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
                  {photos.map((photo, i) => (
                    <button
                      key={`${activeWeek}-${photo.id}`}
                      type="button"
                      onClick={() => {
                        setLightboxIndex(i);
                        setLightboxOpen(true);
                      }}
                      onContextMenu={(e) => e.preventDefault()}
                      className="group relative block w-full overflow-hidden rounded-sm bg-muted select-none"
                      style={{ aspectRatio: photo.aspect }}
                    >
                      <Image
                        src={galleryImagePath(activeWeek, photo.id)}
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
          ))}
        </Container>
      </section>

      <Lightbox
        weekKey={activeWeek}
        photos={photos}
        open={lightboxOpen}
        index={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={setLightboxIndex}
      />
    </Tabs>
  );
}
