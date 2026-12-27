"use client";

import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Copy01Icon,
  ExternalLinkIcon,
  FullScreenIcon,
  Navigation03Icon,
  Share08Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CarouselIndicator,
  CarouselIndicatorGroup,
} from "@ui-sdk/react/carousel";
import { useShortcut } from "@ui-sdk/react/shortcuts";
import { cn } from "cn";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { LocationImagePlaceholder } from "@/components/location-image-placeholder";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useShare } from "@/hooks/use-share";
import type { Earthquake } from "@/lib/bmkg";
import { formatLocaleDate } from "@/lib/datetime";
import {
  BAY_CENTER,
  formatCoord,
  type LocalizedVisitInformation,
  VISIT_INFO_LOCALIZED_KEYS,
} from "@/lib/location-meta";

import {
  formatDistance,
  formatMagnitude,
  haversineKm,
  hazardColor,
  type MapItem,
  quakeMagnitude,
  type TourismItem,
} from "../lib/hazard";

type LocationDetailProps = {
  item: MapItem;
  allTourism?: TourismItem[];
  onSelectLocation?: (id: string) => void;
  onBack: () => void;
};

const ACTION_TILE = "flex-auto gap-2 rounded-full";

const WIDE_VISIT_INFO_KEYS = new Set<string>([
  "menu",
  "products",
  "advantages",
  "suitableFor",
  "flavor",
]);

function normalizeIndonesianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length >= 10) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("62") && digits.length >= 11) {
    return digits;
  }
  return null;
}

export function LocationDetail({
  item,
  allTourism = [],
  onSelectLocation,
  onBack,
}: LocationDetailProps) {
  const t = useTranslations("map");
  const locale = useLocale();
  const { share, copied } = useShare();
  const [viewerOpen, setViewerOpen] = useState(false);
  const destination = `${item.lat},${item.lng}`;
  const isHazard = item.mode === "hazard";

  const heading = isHazard ? quakeMagnitude(item.quake, locale) : item.label;
  const tag = isHazard
    ? t(`severity.${item.severity}`)
    : t(`kategori.${item.category}`);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented && !viewerOpen) onBack();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onBack, viewerOpen]);

  return (
    <div className="flex min-w-0 flex-col bg-background text-foreground">
      <div className="sticky top-0 z-10 shrink-0 bg-background/95 px-4 pt-1 pb-3 backdrop-blur-sm">
        <Button variant="link" size="none" className="w-fit" onClick={onBack}>
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
          {t("backToList")}
        </Button>
      </div>

      <div className="flex min-w-0 flex-col gap-4 px-4 pb-6">
        {!isHazard && (
          <DetailMedia item={item} onViewerOpenChange={setViewerOpen} />
        )}

        <header className="flex flex-col gap-1.5">
          <span className="font-sans text-[11px] font-medium tracking-[0.14em] text-primary/80 uppercase">
            {tag}
          </span>
          <h2 className="font-serif text-3xl leading-tight wrap-break-word text-primary tabular-nums">
            {heading}
          </h2>
        </header>

        <div className="flex flex-wrap gap-2.5">
          <a
            href={
              isHazard
                ? `https://www.google.com/maps/search/?api=1&query=${destination}`
                : `https://www.google.com/maps/dir/?api=1&destination=${destination}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), ACTION_TILE)}
          >
            <HugeiconsIcon
              icon={isHazard ? ExternalLinkIcon : Navigation03Icon}
              aria-hidden="true"
            />
            {t(isHazard ? "viewInGoogleMaps" : "directions")}
          </a>
          <Button
            variant="outline-foreground"
            className={ACTION_TILE}
            onClick={() => share({ title: heading, url: window.location.href })}
          >
            <HugeiconsIcon icon={Share08Icon} aria-hidden="true" />
            <span aria-live="polite">
              {copied ? t("linkCopied") : t("share")}
            </span>
          </Button>
        </div>

        {isHazard ? (
          <HazardDetailBody quake={item.quake} />
        ) : (
          <TourismDetailBody
            item={item}
            allTourism={allTourism}
            onSelectLocation={onSelectLocation}
          />
        )}
      </div>
    </div>
  );
}

function CopyButton({ value }: { value: string }) {
  const t = useTranslations("map");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleCopy() {
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopied(true);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => {});
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      aria-label={copied ? t("copied") : t("copy")}
      onClick={handleCopy}
      className="shrink-0 rounded-full text-primary/65 hover:text-primary"
    >
      <HugeiconsIcon
        icon={copied ? Tick02Icon : Copy01Icon}
        aria-hidden="true"
      />
    </Button>
  );
}

function DetailMedia({
  item,
  onViewerOpenChange,
}: {
  item: TourismItem;
  onViewerOpenChange: (open: boolean) => void;
}) {
  const t = useTranslations("map");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const viewerOpen = viewerIndex !== null;
  const activeIndex = viewerIndex ?? 0;
  const total = item.images.length;

  function setViewer(next: number | null) {
    setViewerIndex(next);
    onViewerOpenChange(next !== null);
  }

  useShortcut(
    "ArrowLeft",
    () => setViewerIndex((i) => (i === null ? null : (i - 1 + total) % total)),
    { when: () => viewerOpen && total > 1 },
  );

  useShortcut(
    "ArrowRight",
    () => setViewerIndex((i) => (i === null ? null : (i + 1) % total)),
    { when: () => viewerOpen && total > 1 },
  );

  if (total > 0) {
    return (
      <>
        <div className="shrink-0 overflow-hidden rounded-xl bg-surface-tint">
          <Carousel loop aria-label={item.label}>
            <CarouselContent className="me-0">
              {item.images.map((src, i) => (
                <CarouselItem key={src} className="pe-0">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`${t("carousel.openFull")}: ${t("photoAlt", { name: item.label, index: i + 1 })}`}
                    onClick={() => setViewer(i)}
                    className="group relative block aspect-4/3 w-full overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                  >
                    <Image
                      src={src}
                      alt={t("photoAlt", { name: item.label, index: i + 1 })}
                      fill
                      sizes="(max-width: 1024px) 100vw, 340px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[0.7rem] font-medium text-white tabular-nums backdrop-blur-sm"
                    >
                      {total > 1 && (
                        <span>
                          {i + 1} / {total}
                        </span>
                      )}
                      <HugeiconsIcon
                        icon={FullScreenIcon}
                        className="size-3.5 opacity-85 transition-opacity group-hover:opacity-100"
                      />
                    </span>
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
            {total > 1 && (
              <>
                <CarouselPrevious
                  label={t("carousel.previous")}
                  variant="secondary"
                  className="left-2 border-primary/20 bg-background text-primary shadow-md hover:bg-surface-tint"
                />
                <CarouselNext
                  label={t("carousel.next")}
                  variant="secondary"
                  className="right-2 border-primary/20 bg-background text-primary shadow-md hover:bg-surface-tint"
                />
                <CarouselIndicatorGroup className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-2 py-1.5 backdrop-blur-sm">
                  {item.images.map((src, i) => (
                    <CarouselIndicator
                      key={src}
                      page={i + 1}
                      aria-label={t("carousel.goTo", {
                        n: i + 1,
                        total,
                      })}
                      className="h-1.5 w-1.5 rounded-full bg-white/60 transition-[width] duration-200 aria-selected:w-4 aria-selected:bg-white motion-reduce:transition-none"
                    />
                  ))}
                </CarouselIndicatorGroup>
              </>
            )}
          </Carousel>
        </div>

        <Dialog
          open={viewerOpen}
          onOpenChange={(open) => {
            if (!open) setViewer(null);
          }}
        >
          <DialogContent
            showCloseButton={false}
            className="inset-0 top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col items-center justify-center rounded-none border-none bg-black/90 p-4 shadow-none ring-0 backdrop-blur-sm"
          >
            <DialogTitle className="sr-only">
              {t("photoAlt", { name: item.label, index: activeIndex + 1 })}
            </DialogTitle>

            <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between p-4">
              <span className="rounded-full bg-black/55 px-3 py-1.5 font-sans text-xs font-medium text-white tabular-nums backdrop-blur-sm">
                {item.label}
                {total > 1 ? ` · ${activeIndex + 1} / ${total}` : ""}
              </span>
              <DialogClose
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={t("carousel.closeFull")}
                    className="pointer-events-auto rounded-full border-white/25 bg-black/55 text-white backdrop-blur-sm hover:bg-black/80 hover:text-white"
                  />
                }
              >
                <HugeiconsIcon icon={Cancel01Icon} />
              </DialogClose>
            </div>

            {total > 1 && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={t("carousel.previous")}
                  onClick={() =>
                    setViewerIndex((activeIndex - 1 + total) % total)
                  }
                  className="fixed top-1/2 left-4 z-20 -translate-y-1/2 rounded-full border-white/25 bg-black/55 text-white backdrop-blur-sm hover:bg-black/80 hover:text-white"
                >
                  <HugeiconsIcon icon={ArrowLeft01Icon} />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={t("carousel.next")}
                  onClick={() => setViewerIndex((activeIndex + 1) % total)}
                  className="fixed top-1/2 right-4 z-20 -translate-y-1/2 rounded-full border-white/25 bg-black/55 text-white backdrop-blur-sm hover:bg-black/80 hover:text-white"
                >
                  <HugeiconsIcon icon={ArrowRight01Icon} />
                </Button>
              </>
            )}

            <div className="relative h-[80dvh] w-full max-w-4xl">
              <Image
                src={item.images[activeIndex]}
                alt={t("photoAlt", {
                  name: item.label,
                  index: activeIndex + 1,
                })}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }
  return (
    <LocationImagePlaceholder
      category={item.category}
      name={item.label}
      className="aspect-4/3 w-full shrink-0 overflow-hidden rounded-xl"
    />
  );
}

function HazardDetailBody({ quake }: { quake: Earthquake }) {
  const t = useTranslations("map");
  const locale = useLocale();
  const formattedDateTime = formatLocaleDate(
    quake.datetime,
    locale,
    "quakeDateTime",
  );
  const coordsText = formatCoord(quake.lat, quake.lng);
  const distanceText = formatDistance(haversineKm(quake, BAY_CENTER), locale);
  return (
    <dl className="flex flex-col gap-3 font-sans text-base text-muted-foreground tabular-nums">
      <Row label={t("quake.region")} value={quake.region} />
      <Row
        label={t("quake.distanceFromSibolga")}
        value={t("quake.distanceValue", { distance: distanceText })}
      />
      <Row
        label={t("quake.magnitude")}
        value={formatMagnitude(quake.magnitude, locale)}
      />
      <Row label={t("quake.depth")} value={`${quake.depth} km`} />
      <div className="flex flex-col gap-1">
        <dt className="font-sans text-[11px] font-medium tracking-[0.12em] text-primary/80 uppercase">
          {t("quake.coordinates")}
        </dt>
        <dd className="flex items-center justify-between gap-2 font-sans text-foreground">
          <span>{coordsText}</span>
          <CopyButton value={`${quake.lat}, ${quake.lng}`} />
        </dd>
      </div>
      {formattedDateTime && (
        <Row label={t("quake.datetime")} value={formattedDateTime} />
      )}
      <div className="flex flex-col gap-1">
        <dt className="font-sans text-[11px] font-medium tracking-[0.12em] text-primary/80 uppercase">
          {t("quake.tsunami")}
        </dt>
        <dd className="font-sans text-foreground">
          {quake.tsunamiPotential ? (
            <span
              className="inline-flex items-center gap-2 font-medium"
              style={{ color: hazardColor.red }}
            >
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: hazardColor.red }}
              />
              {t("quake.tsunamiYes")}
            </span>
          ) : (
            t("quake.tsunamiNo")
          )}
        </dd>
      </div>
      {quake.felt && <Row label={t("quake.felt")} value={quake.felt} />}
    </dl>
  );
}

function TourismDetailBody({
  item,
  allTourism,
  onSelectLocation,
}: {
  item: TourismItem;
  allTourism: TourismItem[];
  onSelectLocation?: (id: string) => void;
}) {
  const t = useTranslations("map");
  const locale = useLocale();
  const nearby = onSelectLocation
    ? allTourism
        .filter((other) => other.id !== item.id)
        .map((other) => ({
          other,
          km: haversineKm(item, other),
        }))
        .sort((a, b) => a.km - b.km)
        .slice(0, 3)
    : [];
  return (
    <>
      <p className="font-sans text-base leading-relaxed text-foreground/80">
        {item.description}
      </p>

      {item.address && (
        <DetailSection title={t("detail.address")}>
          <div className="flex items-start justify-between gap-2">
            <p className="font-sans text-base leading-relaxed text-foreground">
              {item.address}
            </p>
            <CopyButton value={item.address} />
          </div>
        </DetailSection>
      )}

      {item.visitInfo && <VisitInfoSection visitInfo={item.visitInfo} />}

      {item.activities && item.activities.length > 0 && (
        <ChipList title={t("detail.activities")} items={item.activities} />
      )}

      {item.facilities && item.facilities.length > 0 && (
        <ChipList title={t("detail.facilities")} items={item.facilities} />
      )}

      {item.notes && item.notes.length > 0 && (
        <DetailSection title={t("detail.notes")}>
          <ul className="flex flex-col gap-2">
            {item.notes.map((note) => (
              <li
                key={note}
                className="flex gap-2 font-sans text-sm leading-relaxed text-foreground/80"
              >
                <span aria-hidden="true" className="text-foreground/50">
                  —
                </span>
                {note}
              </li>
            ))}
          </ul>
        </DetailSection>
      )}

      {nearby.length > 0 && onSelectLocation && (
        <DetailSection title={t("detail.nearby")}>
          <ul className="flex flex-col gap-1">
            {nearby.map(({ other, km }) => (
              <li key={other.id}>
                <button
                  type="button"
                  onClick={() => onSelectLocation(other.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-surface-tint/55 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate font-serif text-base text-primary">
                      {other.label}
                    </span>
                    <span className="font-sans text-[11px] font-medium tracking-[0.1em] text-primary/80 uppercase">
                      {t(`kategori.${other.category}`)}
                    </span>
                  </span>
                  <span className="shrink-0 font-sans text-xs text-muted-foreground tabular-nums">
                    {formatDistance(km, locale)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </DetailSection>
      )}
    </>
  );
}

function VisitInfoSection({
  visitInfo,
}: {
  visitInfo: LocalizedVisitInformation;
}) {
  const t = useTranslations("map");
  const normalizedPhone = visitInfo.contact
    ? normalizeIndonesianPhone(visitInfo.contact)
    : null;
  const hasEstimate = VISIT_INFO_LOCALIZED_KEYS.some((key) =>
    visitInfo[key]?.includes("*"),
  );

  return (
    <DetailSection title={t("detail.plan")}>
      <dl className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
        {VISIT_INFO_LOCALIZED_KEYS.map((key) => {
          const value = visitInfo[key];
          return value ? (
            <Row
              key={key}
              label={t(`detail.${key}`)}
              value={value}
              className={
                WIDE_VISIT_INFO_KEYS.has(key) ? "sm:col-span-2" : undefined
              }
            />
          ) : null;
        })}
        {visitInfo.contact && (
          <div className="flex flex-col gap-1 sm:col-span-2">
            <dt className="font-sans text-[11px] font-medium tracking-[0.12em] text-primary/80 uppercase">
              {t("detail.contact")}
            </dt>
            <dd className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-foreground tabular-nums">
              {normalizedPhone ? (
                <>
                  <a
                    href={`tel:+${normalizedPhone}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {visitInfo.contact}
                  </a>
                  <a
                    href={`https://wa.me/${normalizedPhone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t("whatsapp")}
                    <HugeiconsIcon
                      icon={ExternalLinkIcon}
                      size={12}
                      aria-hidden="true"
                    />
                  </a>
                </>
              ) : (
                visitInfo.contact
              )}
            </dd>
          </div>
        )}
      </dl>
      {hasEstimate && (
        <p className="font-sans text-xs text-muted-foreground">
          {t("detail.estimateNote")}
        </p>
      )}
    </DetailSection>
  );
}

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <Separator className="bg-primary/15" />
      <div className="flex flex-col gap-3">
        <h3 className="font-serif text-xl text-primary">{title}</h3>
        {children}
      </div>
    </section>
  );
}

function ChipList({ title, items }: { title: string; items: string[] }) {
  return (
    <DetailSection title={title}>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-primary/15 bg-surface-tint px-3.5 py-1.5 font-sans text-xs font-medium leading-snug text-primary"
          >
            {item}
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}

function Row({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <dt className="font-sans text-[11px] font-medium tracking-[0.12em] text-primary/80 uppercase">
        {label}
      </dt>
      <dd className="font-sans text-foreground">{value}</dd>
    </div>
  );
}
