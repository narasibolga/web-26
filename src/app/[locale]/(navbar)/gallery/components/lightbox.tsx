"use client";

import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useShortcut } from "@ui-sdk/react/shortcuts";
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

export type LightboxPhoto = GalleryPhoto & { alt: string };

const SWIPE_THRESHOLD_PX = 48;

type LightboxProps = {
  weekKey: GalleryWeekKey;
  photos: LightboxPhoto[];
  open: boolean;
  /** Kept while closing, so the photo fades out with the backdrop. */
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function Lightbox({
  weekKey,
  photos,
  open,
  index,
  onClose,
  onIndexChange,
}: LightboxProps) {
  const t = useTranslations("gallery.lightbox");
  const panelRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const currentPhoto = photos[index];
  const previousIndex = (index - 1 + photos.length) % photos.length;
  const nextIndex = (index + 1) % photos.length;
  const neighborIndices =
    previousIndex === nextIndex ? [previousIndex] : [previousIndex, nextIndex];
  const neighbors = neighborIndices
    .map((i) => photos[i])
    .filter((photo) => photo !== undefined && photo !== currentPhoto);

  const goPrev = () => onIndexChange(previousIndex);
  const goNext = () => onIndexChange(nextIndex);

  useShortcut("ArrowLeft", goPrev, {
    when: () => open && photos.length > 1,
    layer: panelRef,
  });

  useShortcut("ArrowRight", goNext, {
    when: () => open && photos.length > 1,
    layer: panelRef,
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DialogContent
        fullscreen
        showCloseButton={false}
        className="items-center justify-center bg-black/90 pt-[calc(env(safe-area-inset-top)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] pb-[calc(env(safe-area-inset-bottom)+1rem)] pl-[calc(env(safe-area-inset-left)+1rem)]"
      >
        {currentPhoto && (
          <div
            ref={panelRef}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null || photos.length <= 1) return;
              const delta =
                (e.changedTouches[0]?.clientX ?? touchStartX.current) -
                touchStartX.current;
              touchStartX.current = null;
              if (delta > SWIPE_THRESHOLD_PX) goPrev();
              else if (delta < -SWIPE_THRESHOLD_PX) goNext();
            }}
            className="relative flex h-full w-full items-center justify-center"
          >
            <DialogTitle className="sr-only">{currentPhoto.alt}</DialogTitle>

            <button
              type="button"
              tabIndex={-1}
              aria-label={t("close")}
              onClick={onClose}
              className="absolute inset-0 cursor-default"
            />

            <div
              onContextMenu={(e) => e.preventDefault()}
              className="pointer-events-none relative h-full w-full max-w-5xl select-none"
            >
              <Image
                key={currentPhoto.id}
                src={galleryImagePath(weekKey, currentPhoto.id)}
                alt={currentPhoto.alt}
                fill
                sizes="100vw"
                draggable={false}
                loading="eager"
                className="pointer-events-none object-contain select-none"
              />
            </div>

            {/* Loads the photos on either side, so moving on is instant. */}
            {neighbors.map((photo) => (
              <Image
                key={photo.id}
                src={galleryImagePath(weekKey, photo.id)}
                alt=""
                fill
                sizes="100vw"
                loading="eager"
                className="invisible"
              />
            ))}

            {photos.length > 1 && (
              <p
                aria-live="polite"
                className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-black/50 px-3 py-1 font-sans text-xs font-medium text-white tabular-nums"
              >
                {index + 1} / {photos.length}
              </p>
            )}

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
                  className="absolute inset-y-0 left-2 z-10 my-auto rounded-none"
                >
                  <HugeiconsIcon icon={ArrowLeft01Icon} className="size-6" />
                </Button>
                <Button
                  variant="outline"
                  size="icon-lg"
                  onClick={goNext}
                  aria-label={t("next")}
                  className="absolute inset-y-0 right-2 z-10 my-auto rounded-none"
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
