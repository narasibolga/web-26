"use client";

import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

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
  type GalleryPhoto,
  type GalleryWeekKey,
  getAllWeekKeys,
  getWeekPhotos,
} from "@/lib/gallery";

import { GalleryEmptyIllustration } from "./gallery-empty-illustration";
import { Lightbox } from "./lightbox";

export function GalleryClient() {
  const t = useTranslations("gallery");
  const tNav = useTranslations("navbar");
  const reducedMotion = useReducedMotion();
  const [activeWeek, setActiveWeek] = useState<GalleryWeekKey>("week-1");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allWeeks = getAllWeekKeys();
  const weekNumber = Number(activeWeek.replace("week-", ""));
  const photos: GalleryPhoto[] = getWeekPhotos(activeWeek).map((photo) => ({
    ...photo,
    alt: t("photoAlt", { week: weekNumber, photo: photo.id }),
  }));

  const weekLabel = (key: GalleryWeekKey) => {
    return t("week", { n: Number(key.replace("week-", "")) });
  };

  return (
    <Tabs
      value={activeWeek}
      onValueChange={(value) => {
        if (value) setActiveWeek(value);
      }}
      className="gap-0"
    >
      <section className="relative">
        <div className="relative flex min-h-[80svh] flex-col justify-end px-4 pb-6 md:px-8">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/gallery/cover.webp"
              alt={t("hero.imageAlt")}
              fill
              preload
              className="pointer-events-none h-full w-full object-cover select-none"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/40" />
          </div>

          <h1 className="z-10 mt-auto mb-4 text-center font-serif text-5xl tracking-tighter text-white text-shadow-2xs">
            {t("hero.heading")}
          </h1>

          <TabsList
            variant="line"
            className="z-10 mx-auto flex-wrap gap-4 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
          >
            {allWeeks.map((key) => (
              <TabsTrigger
                key={key}
                value={key}
                className="flex-none rounded-none border-none px-0 py-0 text-sm font-medium text-white/80 uppercase after:hidden hover:text-white data-[selected]:bg-transparent data-[selected]:text-white data-[selected]:underline dark:text-white/80 dark:data-[selected]:text-white"
              >
                {weekLabel(key)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </section>

      <section className="bg-background">
        <Container className="pt-8">
          <PageBreadcrumb
            ariaLabel={tNav("accessibility.breadcrumb")}
            homeLabel={tNav("links.home")}
            currentLabel={tNav("links.gallery")}
          />
          {allWeeks.map((key) => {
            const isActive = key === activeWeek;
            return (
              <TabsContent
                key={key}
                value={key}
                keepMounted
                className="min-h-[40svh]"
              >
                <AnimatePresence mode="wait">
                  {isActive &&
                    (photos.length === 0 ? (
                      <m.div
                        key={`${activeWeek}-empty`}
                        initial={reducedMotion ? undefined : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reducedMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mx-auto max-w-md rounded-xs"
                      >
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
                      </m.div>
                    ) : (
                      <m.div
                        key={activeWeek}
                        className="columns-1 gap-3 *:mb-3 sm:columns-2 lg:columns-4"
                        initial={reducedMotion ? undefined : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reducedMotion ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                      >
                        {photos.map((photo, i) => (
                          <button
                            key={`${activeWeek}-${photo.id}`}
                            type="button"
                            onClick={() => setLightboxIndex(i)}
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
                              className="pointer-events-none object-cover transition-transform duration-500 ease-out select-none group-hover:scale-105 motion-reduce:transition-none"
                            />
                            <div className="absolute inset-0 bg-black/0 transition-colors duration-200" />
                          </button>
                        ))}
                      </m.div>
                    ))}
                </AnimatePresence>
              </TabsContent>
            );
          })}
        </Container>
      </section>

      <Lightbox
        weekKey={activeWeek}
        photos={photos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </Tabs>
  );
}
