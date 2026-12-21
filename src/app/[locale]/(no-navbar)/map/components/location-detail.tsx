"use client";

import {
  ArrowLeft01Icon,
  ExternalLinkIcon,
  Navigation03Icon,
  Share08Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CarouselIndicator,
  CarouselIndicatorGroup,
} from "@ui-sdk/react/carousel";
import { cn } from "cn";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

import { LocationImagePlaceholder } from "@/components/location-image-placeholder";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import { formatLocaleDate } from "@/lib/datetime";
import { formatCoord, type LocalizedText } from "@/lib/locations";

import { type MapItem } from "../lib/hazard";

type LocationDetailProps = {
  item: MapItem;
  onBack: () => void;
  locale: "en" | "id";
};

const ACTION_TILE =
  "h-auto flex-col gap-1.5 rounded-xl py-3 [&_svg:not([class*='size-'])]:size-5";

export function LocationDetail({ item, onBack, locale }: LocationDetailProps) {
  const t = useTranslations("map");
  const [copied, setCopied] = useState(false);
  const destination = `${item.lat},${item.lng}`;

  const heading =
    item.mode === "hazard" && item.quake
      ? `M${item.quake.magnitude.toFixed(1)}`
      : item.label[locale];

  const tag = item.category
    ? t(`kategori.${item.category}`)
    : item.severity
      ? t(`severity.${item.severity}`)
      : undefined;

  function share() {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      // Rejects when the user dismisses the share sheet; nothing to do then.
      navigator.share({ title: heading, url }).catch(() => {});
      return;
    }
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="flex h-full min-w-0 flex-col bg-background text-foreground">
      <div className="shrink-0 px-4 pt-1 pb-3">
        <Button variant="link" size="none" className="w-fit" onClick={onBack}>
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
          {t("backToList")}
        </Button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 pb-6">
        {item.mode === "tourism" && <DetailMedia item={item} locale={locale} />}

        <header className="flex flex-col gap-2">
          <h2 className="font-serif text-3xl leading-tight wrap-break-word text-foreground tabular-nums">
            {heading}
          </h2>
          {tag && (
            <span className="font-sans text-sm text-foreground/80">{tag}</span>
          )}
        </header>

        <div className="grid grid-cols-2 gap-2">
          {item.mode === "hazard" ? (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${destination}`}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ size: "none" }), ACTION_TILE)}
            >
              <HugeiconsIcon icon={ExternalLinkIcon} />
              {t("viewInGoogleMaps")}
            </a>
          ) : (
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${destination}`}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ size: "none" }), ACTION_TILE)}
            >
              <HugeiconsIcon icon={Navigation03Icon} />
              {t("directions")}
            </a>
          )}
          <Button
            variant="ghost"
            size="none"
            className={cn(
              ACTION_TILE,
              "bg-foreground/5 hover:bg-foreground/10",
            )}
            onClick={share}
          >
            <HugeiconsIcon icon={Share08Icon} />
            {copied ? t("linkCopied") : t("share")}
          </Button>
        </div>

        {item.mode === "hazard" && item.quake ? (
          <HazardDetailBody quake={item.quake} locale={locale} />
        ) : (
          <TourismDetailBody item={item} locale={locale} />
        )}
      </div>
    </div>
  );
}

function DetailMedia({ item, locale }: { item: MapItem; locale: "en" | "id" }) {
  const t = useTranslations("map");
  if (item.images && item.images.length > 0) {
    return (
      <div className="shrink-0 overflow-hidden rounded-xl bg-muted">
        <Carousel loop aria-label={item.label[locale]}>
          <CarouselContent className="me-0">
            {item.images.map((src, i) => (
              <CarouselItem key={src} className="pe-0">
                <div className="relative aspect-4/3 w-full overflow-hidden">
                  <Image
                    src={src}
                    alt={`${item.label[locale]}, photo ${i + 1}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 340px"
                    className="object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          {item.images.length > 1 && (
            <>
              <CarouselPrevious
                label={t("carousel.previous")}
                variant="secondary"
                className="left-2 border-border bg-background text-foreground shadow-md hover:bg-muted"
              />
              <CarouselNext
                label={t("carousel.next")}
                variant="secondary"
                className="right-2 border-border bg-background text-foreground shadow-md hover:bg-muted"
              />
              <CarouselIndicatorGroup className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-2 py-1.5 backdrop-blur-sm">
                {item.images.map((src, i) => (
                  <CarouselIndicator
                    key={src}
                    page={i + 1}
                    aria-label={`${i + 1}`}
                    className="h-1.5 w-1.5 rounded-full bg-white/60 transition-[width] duration-200 aria-selected:w-4 aria-selected:bg-white motion-reduce:transition-none"
                  />
                ))}
              </CarouselIndicatorGroup>
            </>
          )}
        </Carousel>
      </div>
    );
  }
  if (!item.category) return null;
  return (
    <LocationImagePlaceholder
      category={item.category}
      name={item.label[locale]}
      className="aspect-4/3 w-full shrink-0 overflow-hidden rounded-xl"
    />
  );
}

function HazardDetailBody({
  quake,
  locale,
}: {
  quake: NonNullable<MapItem["quake"]>;
  locale: "en" | "id";
}) {
  const t = useTranslations("map");
  return (
    <dl className="flex flex-col gap-3 font-sans text-base text-muted-foreground tabular-nums">
      <Row label={t("quake.region")} value={quake.region} />
      <Row label={t("quake.magnitude")} value={quake.magnitude.toFixed(1)} />
      <Row label={t("quake.depth")} value={`${quake.depth} km`} />
      <Row
        label={t("quake.coordinates")}
        value={formatCoord(quake.lat, quake.lng)}
      />
      <Row
        label={t("quake.datetime")}
        value={formatLocaleDate(quake.datetime, locale, "quakeDateTime")}
      />
      <Row
        label={t("quake.tsunami")}
        value={
          quake.tsunamiPotential ? t("quake.tsunamiYes") : t("quake.tsunamiNo")
        }
      />
      {quake.felt && <Row label={t("quake.felt")} value={quake.felt} />}
    </dl>
  );
}

function TourismDetailBody({
  item,
  locale,
}: {
  item: MapItem;
  locale: "en" | "id";
}) {
  const t = useTranslations("map");
  return (
    <>
      {item.description && (
        <p className="font-sans text-base leading-relaxed text-foreground/80">
          {item.description[locale]}
        </p>
      )}

      {item.address && (
        <DetailSection title={t("detail.address")}>
          <p className="font-sans text-base leading-relaxed text-foreground">
            {item.address}
          </p>
        </DetailSection>
      )}

      {item.visitInfo && (
        <VisitInfoSection visitInfo={item.visitInfo} locale={locale} />
      )}

      {item.activities && item.activities.length > 0 && (
        <ChipList
          title={t("detail.activities")}
          items={item.activities}
          locale={locale}
        />
      )}

      {item.facilities && item.facilities.length > 0 && (
        <ChipList
          title={t("detail.facilities")}
          items={item.facilities}
          locale={locale}
        />
      )}

      {item.notes && item.notes.length > 0 && (
        <DetailSection title={t("detail.notes")}>
          <ul className="flex flex-col gap-2">
            {item.notes.map((note) => (
              <li
                key={`${note.en}-${note.id}`}
                className="flex gap-2 font-sans text-sm leading-relaxed text-foreground/80"
              >
                <span aria-hidden="true" className="text-foreground/50">
                  —
                </span>
                {note[locale]}
              </li>
            ))}
          </ul>
        </DetailSection>
      )}
    </>
  );
}

const visitInfoKeys = [
  "admission",
  "openingHours",
  "bestTime",
  "visitDuration",
  "checkIn",
  "checkOut",
  "priceRange",
  "suitableFor",
  "menu",
  "flavor",
  "featuredProduct",
  "products",
  "advantages",
] as const;

function VisitInfoSection({
  visitInfo,
  locale,
}: {
  visitInfo: NonNullable<MapItem["visitInfo"]>;
  locale: "en" | "id";
}) {
  const t = useTranslations("map");
  return (
    <DetailSection title={t("detail.plan")}>
      <dl className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
        {visitInfoKeys.map((key) => (
          <LocalizedRow
            key={key}
            label={t(`detail.${key}`)}
            value={visitInfo[key]}
            locale={locale}
          />
        ))}
        {visitInfo.contact && (
          <Row label={t("detail.contact")} value={visitInfo.contact} />
        )}
      </dl>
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
      <Separator />
      <div className="flex flex-col gap-3">
        <h3 className="font-serif text-lg text-foreground">{title}</h3>
        {children}
      </div>
    </section>
  );
}

function ChipList({
  title,
  items,
  locale,
}: {
  title: string;
  items: LocalizedText[];
  locale: "en" | "id";
}) {
  return (
    <DetailSection title={title}>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={`${item.en}-${item.id}`}
            className="rounded-2xl bg-muted px-3 py-1.5 font-sans text-sm leading-snug text-foreground"
          >
            {item[locale]}
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}

function LocalizedRow({
  label,
  value,
  locale,
}: {
  label: string;
  value?: LocalizedText;
  locale: "en" | "id";
}) {
  if (!value) return null;
  return <Row label={label} value={value[locale]} />;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="font-sans text-xs font-medium tracking-tight text-foreground/75 uppercase">
        {label}
      </dt>
      <dd className="font-sans text-foreground">{value}</dd>
    </div>
  );
}
