"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import Image from "next/image";

import { formatLocaleDate } from "@/lib/datetime";
import { categoryColor, categoryIcon } from "@/lib/locations";

import { hazardColor, hazardIcon, type MapItem } from "../lib/hazard";

type LocationCardProps = {
  item: MapItem;
  selected: boolean;
  onSelect: (id: string) => void;
  locale: "en" | "id";
};

export function LocationCard({
  item,
  selected,
  onSelect,
  locale,
}: LocationCardProps) {
  const t = useTranslations("map");
  const isHazard = item.mode === "hazard" && item.severity && item.quake;
  const severity = item.severity;
  const color =
    isHazard && severity
      ? hazardColor[severity]
      : item.category
        ? categoryColor[item.category]
        : categoryColor["sejarah-rekreasi"];
  const icon = isHazard
    ? hazardIcon
    : item.category
      ? categoryIcon[item.category]
      : categoryIcon["sejarah-rekreasi"];
  const label =
    isHazard && item.quake
      ? `M${item.quake.magnitude.toFixed(1)} · ${item.quake.region}`
      : item.label[locale];

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={item.label[locale]}
      onClick={() => onSelect(item.id)}
      className={`group relative w-full rounded-xl p-2 text-left transition-colors outline-none after:absolute after:right-2 after:bottom-0 after:left-[76px] after:h-px after:bg-foreground/[0.07] last:after:hidden focus-visible:ring-2 focus-visible:ring-primary ${
        selected ? "bg-muted" : "bg-background hover:bg-muted/50"
      }`}
    >
      <span className="flex flex-row items-center gap-3">
        {item.images?.[0] ? (
          <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted after:absolute after:inset-0 after:rounded-lg after:ring-1 after:ring-black/10 after:ring-inset">
            <Image
              src={item.images[0]}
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
          <span className="line-clamp-2 text-base leading-snug wrap-break-word text-foreground tabular-nums">
            {label}
          </span>
          {isHazard && item.quake ? (
            <span className="flex items-center gap-1.5 font-sans text-xs text-muted-foreground uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-[1px]"
                style={{ backgroundColor: color }}
              />
              {t(`severity.${item.severity}`)}
              <span aria-hidden="true">·</span>
              <span>
                {formatLocaleDate(item.quake.datetime, locale, "quakeDate")}
              </span>
            </span>
          ) : (
            item.category && (
              <span className="font-sans text-sm text-foreground/80">
                {t(`kategori.${item.category}`)}
              </span>
            )
          )}
        </span>
      </span>
    </button>
  );
}
