"use client";

import { Home01Icon, Loading01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useQuery } from "@tanstack/react-query";
import { cn } from "cn";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { SnapPoint } from "@/components/ui/drawer";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@/components/ui/segmented-control";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Link, useTypedLocale } from "@/i18n/navigation";
import { useUpdateSearchParams } from "@/i18n/search-params";
import type { Earthquake } from "@/lib/bmkg";
import {
  categoryColor,
  categoryIcon,
  categoryOrder,
  type LocationCategory,
  locations,
} from "@/lib/locations";

import {
  type MapMode,
  normalizeLocations,
  normalizeQuakes,
} from "../lib/hazard";
import { LocationDetail } from "./location-detail";
import { MapNavPanel } from "./map-nav-panel";
import { HazardPanel, TourismPanel } from "./map-panels";

const COLLAPSED_SNAP_POINT = "110px";
const MIDDLE_SNAP_POINT = 0.5;

const MapView = dynamic(() => import("./map-view").then((m) => m.MapView), {
  ssr: false,
  loading: () => <MapLoading />,
});

export function MapPageClient() {
  const locale = useTypedLocale();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("location");
  const updateSearchParams = useUpdateSearchParams();
  const [activeCategories, setActiveCategories] = useState<
    Set<LocationCategory>
  >(new Set());
  const [mode, setMode] = useState<MapMode>("tourism");
  const [searchQuery, setSearchQuery] = useState("");
  const [navSnapPoint, setNavSnapPoint] = useState<SnapPoint | null>(
    COLLAPSED_SNAP_POINT,
  );

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["bmkg-hazards"],
    queryFn: async () => {
      const res = await fetch("/api/bmkg/hazards");
      if (!res.ok) {
        const body: unknown = await res.json().catch(() => null);
        const errorMessage =
          typeof body === "object" &&
          body !== null &&
          "error" in body &&
          typeof body.error === "string"
            ? body.error
            : "unknown";
        throw new Error(`bmkg upstream ${res.status}: ${errorMessage}`);
      }
      return (await res.json()) as { earthquakes: Earthquake[] };
    },
    enabled: mode === "hazard",
    staleTime: 5 * 60 * 1000,
  });

  const selectLocation = (id: string | null) => {
    updateSearchParams((params) => {
      if (id) params.set("location", id);
      else params.delete("location");
    });
  };

  const selectLocationFromPanel = (id: string | null) => {
    selectLocation(id);
    if (id) setNavSnapPoint(MIDDLE_SNAP_POINT);
  };

  const switchMode = (next: MapMode) => {
    if (next === mode) return;
    updateSearchParams((params) => params.delete("location"));
    setMode(next);
    setSearchQuery("");
  };

  const setCategories = (next: LocationCategory[]) => {
    setActiveCategories(new Set(next));
  };

  const resetCategories = () => setActiveCategories(new Set());

  const tourismItems = useMemo(() => normalizeLocations(locations), []);
  const filteredTourism = useMemo(() => {
    let items = tourismItems;
    if (activeCategories.size > 0) {
      items = items.filter(
        (i) => i.category && activeCategories.has(i.category),
      );
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLocaleLowerCase(locale);
      items = items.filter((i) =>
        `${i.label[locale]} ${i.address ?? ""}`
          .toLocaleLowerCase(locale)
          .includes(q),
      );
    }
    return items;
  }, [tourismItems, activeCategories, searchQuery, locale]);

  const hazardItems = normalizeQuakes(data?.earthquakes ?? []);

  const items = mode === "tourism" ? filteredTourism : hazardItems;
  const selectedItem = items.find((i) => i.id === selectedId) ?? null;

  return (
    <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <MapView
        items={items}
        mode={mode}
        selectedId={selectedId}
        onSelect={selectLocation}
        locale={locale}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center gap-2 pt-[calc(env(safe-area-inset-top)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] pl-[calc(env(safe-area-inset-left)+1rem)]">
        <BackHomeButton />
        <FilterBar
          activeCategories={activeCategories}
          onChangeCategories={setCategories}
        />
      </div>

      <MapNavPanel
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showSearch={mode === "tourism" && !selectedItem}
        snapPoint={navSnapPoint}
        onSnapPointChange={setNavSnapPoint}
      >
        <div className="flex h-full min-w-0 flex-col bg-background text-foreground">
          {selectedItem ? (
            <LocationDetail
              key={selectedItem.id}
              item={selectedItem}
              onBack={() => selectLocation(null)}
              locale={locale}
            />
          ) : (
            <div className="flex-1 overflow-y-auto">
              {mode === "tourism" ? (
                <TourismPanel
                  filteredTourism={filteredTourism}
                  selectedId={selectedId}
                  onSelect={selectLocationFromPanel}
                  locale={locale}
                  onResetCategories={resetCategories}
                />
              ) : (
                <HazardPanel
                  isPending={isPending}
                  isError={isError}
                  hazardItems={hazardItems}
                  selectedId={selectedId}
                  onSelect={selectLocationFromPanel}
                  locale={locale}
                  onRetry={() => refetch()}
                />
              )}
            </div>
          )}
        </div>
      </MapNavPanel>

      <ModeSwitch mode={mode} onSwitch={switchMode} />
    </main>
  );
}

function BackHomeButton() {
  const t = useTranslations("map");
  return (
    <Button
      variant="secondary"
      size="icon"
      aria-label={t("backHome")}
      render={<Link href="/" />}
      className="pointer-events-auto size-10 shrink-0 rounded-full bg-background text-foreground shadow-md"
    >
      <HugeiconsIcon icon={Home01Icon} size={18} />
    </Button>
  );
}

type FilterBarProps = {
  activeCategories: Set<LocationCategory>;
  onChangeCategories: (categories: LocationCategory[]) => void;
};

function FilterBar({ activeCategories, onChangeCategories }: FilterBarProps) {
  const t = useTranslations("map");
  return (
    <ToggleGroup
      multiple
      spacing={1}
      value={Array.from(activeCategories)}
      onValueChange={onChangeCategories}
      className="pointer-events-auto touch-pan-x overflow-x-auto overscroll-x-contain p-1 lg:ml-auto lg:flex-none"
    >
      {categoryOrder.map((cat) => {
        const isActive = activeCategories.has(cat);
        return (
          <ToggleGroupItem
            key={cat}
            value={cat}
            aria-label={t(`kategori.${cat}`)}
            className={cn(
              "h-9 shrink-0 gap-1 rounded-full border border-border bg-background px-2.5 text-xs font-medium text-foreground uppercase shadow-sm hover:bg-muted aria-pressed:bg-background sm:h-7 sm:px-2",
              isActive && "ring-1",
            )}
            style={
              isActive
                ? {
                    boxShadow: `0 0 0 2px ${categoryColor[cat]}, 0 1px 2px 0 rgb(0 0 0 / 0.05)`,
                  }
                : undefined
            }
          >
            <span
              aria-hidden="true"
              className="mr-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-background"
              style={{ backgroundColor: categoryColor[cat] }}
            >
              <HugeiconsIcon icon={categoryIcon[cat]} size={10} />
            </span>
            {t(`kategori.${cat}`)}
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}

type ModeSwitchProps = {
  mode: MapMode;
  onSwitch: (mode: MapMode) => void;
};

function ModeSwitch({ mode, onSwitch }: ModeSwitchProps) {
  const t = useTranslations("map");
  return (
    <div className="absolute z-30 max-lg:top-[calc(env(safe-area-inset-top)+4rem)] max-lg:left-1/2 max-lg:-translate-x-1/2 lg:right-[calc(env(safe-area-inset-right)+1rem)] lg:bottom-[calc(env(safe-area-inset-bottom)+1rem)]">
      <SegmentedControl
        value={mode}
        onValueChange={(value) => onSwitch(value as MapMode)}
        aria-label={t("mode.label")}
      >
        <SegmentedControlIndicator />
        {(["tourism", "hazard"] as const).map((m) => (
          <SegmentedControlItem key={m} value={m}>
            {t(`mode.${m}`)}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  );
}

function MapLoading() {
  const t = useTranslations("map");
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-muted text-muted-foreground">
      <HugeiconsIcon icon={Loading01Icon} className="animate-spin" />
      <p className="font-sans text-sm text-muted-foreground uppercase">
        {t("mapLoading")}
      </p>
    </div>
  );
}
