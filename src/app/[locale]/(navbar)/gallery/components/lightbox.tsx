"use client";

import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useShortcut } from "@ui-sdk/react/shortcuts";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  galleryImagePath,
  type GalleryPhoto,
  type GalleryWeekKey,
} from "@/lib/gallery";

type LightboxProps = {
  weekKey: GalleryWeekKey;
  photos: GalleryPhoto[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function Lightbox({
  weekKey,
  photos,
  index,
  onClose,
  onIndexChange,
}: LightboxProps) {
  const t = useTranslations("gallery.lightbox");
  const reducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const isOpen = index !== null && index >= 0 && index < photos.length;
  const currentPhoto = isOpen && index !== null ? photos[index] : null;
  const currentSrc =
    isOpen && currentPhoto ? galleryImagePath(weekKey, currentPhoto.id) : null;

  const goPrev = () => {
    if (index === null || photos.length === 0) return;
    onIndexChange((index - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (index === null || photos.length === 0) return;
    onIndexChange((index + 1) % photos.length);
  };

  useShortcut("ArrowLeft", goPrev, {
    when: () => isOpen && photos.length > 1,
    layer: panelRef,
  });

  useShortcut("ArrowRight", goNext, {
    when: () => isOpen && photos.length > 1,
    layer: panelRef,
  });

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DialogContent
        fullscreen
        showCloseButton={false}
        className="items-center justify-center bg-black/90 pt-[calc(env(safe-area-inset-top)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)] pl-[calc(env(safe-area-inset-left)+1rem)]"
      >
        {currentPhoto && currentSrc && (
          <div
            ref={panelRef}
            className="relative flex h-full w-full items-center justify-center"
          >
            <DialogTitle className="sr-only">{currentPhoto.alt}</DialogTitle>

            <m.div
              key={currentSrc}
              onContextMenu={(e) => e.preventDefault()}
              initial={reducedMotion ? undefined : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="relative h-full w-full max-w-5xl select-none"
              style={{ aspectRatio: currentPhoto.aspect }}
            >
              <Image
                src={currentSrc}
                alt={currentPhoto.alt}
                fill
                sizes="100vw"
                draggable={false}
                className="pointer-events-none object-contain select-none"
                priority
              />
            </m.div>

            <DialogClose
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  aria-label={t("close")}
                  className="absolute top-2 right-2 z-10 rounded-none"
                />
              }
            >
              <HugeiconsIcon icon={Cancel01Icon} className="size-5" />
            </DialogClose>

            {photos.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon-lg"
                  onClick={goPrev}
                  aria-label={t("previous")}
                  className="absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-none"
                >
                  <HugeiconsIcon icon={ArrowLeft01Icon} className="size-6" />
                </Button>
                <Button
                  variant="outline"
                  size="icon-lg"
                  onClick={goNext}
                  aria-label={t("next")}
                  className="absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-none"
                >
                  <HugeiconsIcon icon={ArrowRight01Icon} className="size-6" />
                </Button>
              </>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
