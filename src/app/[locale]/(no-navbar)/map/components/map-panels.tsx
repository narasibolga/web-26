"use client";

import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  RefreshIcon,
  SearchRemoveIcon,
  WifiError01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { cn } from "cn";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Spinner } from "@/components/ui/spinner";
import type { LocationCategory } from "@/lib/location-meta";

import {
  hazardColor,
  type HazardItem,
  type MapItem,
  type Severity,
  type TourismItem,
} from "../lib/hazard";
import { LocationCard, LocationCardSkeleton } from "./location-card";

type PanelEmptyProps = {
  icon: IconSvgElement;
  title: string;
  description: string;
  action?: React.ReactNode;
};

function PanelEmpty({ icon, title, description, action }: PanelEmptyProps) {
  return (
    <Empty className="px-6 py-10 font-sans">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <HugeiconsIcon icon={icon} />
        </EmptyMedia>
        <EmptyTitle className="font-sans text-base">{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  );
}

function ItemList({
  items,
  selectedId,
  onSelect,
}: {
  items: MapItem[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <div className="flex flex-col px-2 pb-2">
      {items.map((item) => (
        <LocationCard
          key={item.id}
          item={item}
          selected={item.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

type TourismPanelProps = {
  filteredTourism: TourismItem[];
  totalCount: number;
  activeCategories: LocationCategory[];
  hasActiveFilters: boolean;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onRemoveCategory: (category: LocationCategory) => void;
  onResetFilters: () => void;
};

export function TourismPanel({
  filteredTourism,
  totalCount,
  activeCategories,
  hasActiveFilters,
  selectedId,
  onSelect,
  onRemoveCategory,
  onResetFilters,
}: TourismPanelProps) {
  const t = useTranslations("map");

  if (filteredTourism.length === 0) {
    return (
      <PanelEmpty
        icon={SearchRemoveIcon}
        title={t("noMatchesTitle")}
        description={t("noMatchesDescription")}
        action={
          <Button
            variant="outline-foreground"
            size="sm"
            onClick={onResetFilters}
          >
            {t("resetFilter")}
          </Button>
        }
      />
    );
  }

  return (
    <>
      <div className="flex items-center justify-between gap-2 px-4 pt-1 pb-2 font-sans text-xs text-muted-foreground">
        <span aria-live="polite" className="tabular-nums">
          {hasActiveFilters
            ? t("filteredPlacesCount", {
                shown: filteredTourism.length,
                total: totalCount,
              })
            : t("placesCount", { total: totalCount })}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="rounded-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-primary"
          >
            {t("clear")}
          </button>
        )}
      </div>
      {activeCategories.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-4 pb-2 lg:hidden">
          {activeCategories.map((category) => {
            const label = t(`kategori.${category}`);
            return (
              <button
                key={category}
                type="button"
                aria-label={t("removeFilter", { category: label })}
                onClick={() => onRemoveCategory(category)}
                className="inline-flex items-center gap-1 rounded-full border border-primary/15 bg-surface-tint px-3 py-1 font-sans text-[11px] font-medium tracking-[0.08em] text-primary uppercase transition-colors outline-none hover:bg-primary/15 focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>{label}</span>
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  className="size-3"
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      )}
      <ItemList
        items={filteredTourism}
        selectedId={selectedId}
        onSelect={onSelect}
      />
    </>
  );
}

const HAZARD_SKELETON_ROWS = 6;
const SEVERITY_ORDER: Severity[] = ["red", "yellow", "green"];

type HazardPanelProps = {
  isPending: boolean;
  isError: boolean;
  isFetching: boolean;
  hazardItems: HazardItem[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onRetry: () => void;
};

export function HazardPanel({
  isPending,
  isError,
  isFetching,
  hazardItems,
  selectedId,
  onSelect,
  onRetry,
}: HazardPanelProps) {
  const t = useTranslations("map");

  if (isError) {
    return (
      <PanelEmpty
        icon={WifiError01Icon}
        title={t("hazardsErrorTitle")}
        description={t("hazardsErrorDescription")}
        action={
          <Button
            variant="outline-foreground"
            size="sm"
            disabled={isFetching}
            onClick={onRetry}
          >
            {isFetching && <Spinner aria-hidden="true" />}
            {t("hazardsRetry")}
          </Button>
        }
      />
    );
  }

  if (isPending) {
    return (
      <div
        aria-busy="true"
        aria-label={t("hazardsLoading")}
        className="flex flex-col px-2 pb-2"
      >
        {Array.from({ length: HAZARD_SKELETON_ROWS }, (_, i) => (
          <LocationCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-2 px-4 pt-1 pb-2 font-sans text-xs text-muted-foreground">
        <div className="flex items-center justify-between gap-2">
          <span aria-live="polite" className="tabular-nums">
            {t("hazardsCount", { count: hazardItems.length })}
          </span>
          <Button
            variant="ghost"
            size="icon-xs"
            disabled={isFetching}
            aria-label={t("hazardsRefresh")}
            onClick={onRetry}
            className="rounded-full"
          >
            <HugeiconsIcon
              icon={RefreshIcon}
              className={cn(isFetching && "animate-spin")}
              aria-hidden="true"
            />
          </Button>
        </div>
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem]">
          {SEVERITY_ORDER.map((level) => (
            <li key={level} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: hazardColor[level] }}
              />
              <span>{t(`legend.${level}`)}</span>
            </li>
          ))}
        </ul>
      </div>

      {hazardItems.length === 0 ? (
        <PanelEmpty
          icon={CheckmarkCircle02Icon}
          title={t("noQuakesTitle")}
          description={t("noQuakesDescription")}
        />
      ) : (
        <ItemList
          items={hazardItems}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      )}
    </>
  );
}
