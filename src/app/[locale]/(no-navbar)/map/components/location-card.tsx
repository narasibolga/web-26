"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

import { Skeleton } from "@/components/ui/skeleton";
import { formatLocaleDate } from "@/lib/datetime";
import { BAY_CENTER } from "@/lib/location-meta";

import {
  formatDistance,
  haversineKm,
  itemColor,
  itemIcon,
  type MapItem,
} from "../lib/hazard";

type LocationCardProps = {
  item: MapItem;
  selected: boolean;
  onSelect: (id: string) => void;
};

export function LocationCard({ item, selected, onSelect }: LocationCardProps) {
  const t = useTranslations("map");
  const locale = useLocale();
  const color = itemColor(item);
  const icon = itemIcon(item);
  const photo = item.mode === "tourism" ? item.images[0] : undefined;
  const quakeDate =
    item.mode === "hazard"
      ? formatLocaleDate(item.quake.datetime, locale, "quakeDate")
      : "";
  const quakeDistance =
    item.mode === "hazard"
      ? formatDistance(haversineKm(item.quake, BAY_CENTER), locale)
      : "";

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(item.id)}
      className={cn(
        "group relative w-full rounded-xl p-2 text-left transition-colors outline-none after:absolute after:right-2 after:bottom-0 after:left-[76px] after:h-px after:bg-foreground/[0.07] last:after:hidden focus-visible:ring-2 focus-visible:ring-primary",
        selected ? "bg-muted" : "bg-background hover:bg-muted/50",
      )}
    >
      <span className="flex flex-row items-center gap-3">
        {photo ? (
          <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted after:absolute after:inset-0 after:rounded-lg after:ring-1 after:ring-black/10 after:ring-inset">
            <Image
              src={photo}
              alt=""
              fill
              sizes="56px"
              className="object-cover"
            />
          </span>
        ) : (
          <span
            aria-hidden="true"
            className="flex size-14 shrink-0 items-center justify-center rounded-lg text-background"
            style={{ backgroundColor: color }}
          >
            <HugeiconsIcon icon={icon} size={24} />
          </span>
        )}
        <span className="flex min-w-0 flex-col gap-1">
          <span
            className={cn(
              "text-base leading-snug wrap-break-word text-foreground tabular-nums",
              item.mode === "hazard" ? "line-clamp-1" : "line-clamp-2",
            )}
          >
            {item.label}
          </span>
          {item.mode === "hazard" ? (
            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-sans text-xs text-muted-foreground tabular-nums">
              <span className="uppercase">
                {t(`severity.${item.severity}`)}
              </span>
              {quakeDistance && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{quakeDistance}</span>
                </>
              )}
              {quakeDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{quakeDate}</span>
                </>
              )}
            </span>
          ) : (
            <span className="font-sans text-sm text-foreground/80">
              {t(`kategori.${item.category}`)}
            </span>
          )}
        </span>
      </span>
    </button>
  );
}

export function LocationCardSkeleton() {
  return (
    <div className="relative flex items-center gap-3 p-2 after:absolute after:right-2 after:bottom-0 after:left-[76px] after:h-px after:bg-foreground/[0.07] last:after:hidden">
      <Skeleton className="size-14 shrink-0 rounded-lg" />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  );
}
