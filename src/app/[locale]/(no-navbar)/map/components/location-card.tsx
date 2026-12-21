"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";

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
      ? `M${item.quake.magnitude.toFixed(1)} — ${item.quake.region}`
      : item.label[locale];

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={item.label[locale]}
      onClick={() => onSelect(item.id)}
      className={`group relative w-full py-3 pr-3 pl-4 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        selected ? "bg-muted" : "bg-background hover:bg-muted/50"
      }`}
    >
      <span className="flex flex-row items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-background"
          style={{ backgroundColor: color }}
        >
          <HugeiconsIcon icon={icon} size={22} />
        </span>
        <span className="flex min-w-0 flex-col">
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
              <span className="font-sans text-sm text-muted-foreground">
                {t(`kategori.${item.category}`)}
              </span>
            )
          )}
        </span>
      </span>
    </button>
  );
}
