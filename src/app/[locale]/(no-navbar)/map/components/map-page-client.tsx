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
import {
  COLLAPSED_SNAP_POINT,
  MapNavPanel,
  MIDDLE_SNAP_POINT,
} from "./map-nav-panel";
import { HazardPanel, TourismPanel } from "./map-panels";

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
    `${COLLAPSED_SNAP_POINT}px`,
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

  const selectAndExpand = (id: string | null) => {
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

  const hazardItems = useMemo(
    () => normalizeQuakes(data?.earthquakes ?? []),
    [data],
  );

  const items = mode === "tourism" ? filteredTourism : hazardItems;
  const selectedItem = items.find((i) => i.id === selectedId) ?? null;

  return (
    <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden [&_.maplibregl-ctrl-attrib]:mt-4! [&_.maplibregl-ctrl-group]:overflow-hidden [&_.maplibregl-ctrl-group]:rounded-xl! [&_.maplibregl-ctrl-group]:border [&_.maplibregl-ctrl-group]:border-foreground/10 [&_.maplibregl-ctrl-group]:bg-background! [&_.maplibregl-ctrl-group]:shadow-md! [&_.maplibregl-ctrl-group_button]:size-9!">
      <MapView
        items={items}
        mode={mode}
        selectedId={selectedId}
        onSelect={selectAndExpand}
        locale={locale}
      />

      {/* On desktop the home button and mode switch live in the panel header,
          so the row starts right of the panel (left-4 + w-[360px]); its fade
          would otherwise wash over the panel header. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center gap-2 bg-linear-to-b from-background from-30% via-background/80 to-transparent pt-[calc(env(safe-area-inset-top)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] pb-10 pl-[calc(env(safe-area-inset-left)+1rem)] lg:left-[376px] lg:pt-[calc(env(safe-area-inset-top)+2rem)] lg:pl-4">
        <BackHomeButton className="lg:hidden" />
        {mode === "tourism" && (
          <FilterBar
            activeCategories={activeCategories}
            onChangeCategories={setCategories}
          />
        )}
      </div>

      <MapNavPanel
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showSearch={mode === "tourism" && !selectedItem}
        snapPoint={navSnapPoint}
        onSnapPointChange={setNavSnapPoint}
        desktopHeader={
          <>
            <BackHomeButton />
            <ModeSwitch
              mode={mode}
              onSwitch={switchMode}
              className="flex-1 [&_[role=radio]]:flex-1"
            />
          </>
        }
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
                  onSelect={selectAndExpand}
                  locale={locale}
                  onResetCategories={resetCategories}
                />
              ) : (
                <HazardPanel
                  isPending={isPending}
                  isError={isError}
                  hazardItems={hazardItems}
                  selectedId={selectedId}
                  onSelect={selectAndExpand}
                  locale={locale}
                  onRetry={() => refetch()}
                />
              )}
            </div>
          )}
        </div>
      </MapNavPanel>

      <div className="absolute top-[calc(env(safe-area-inset-top)+4rem)] left-1/2 z-30 -translate-x-1/2 lg:hidden">
        <ModeSwitch mode={mode} onSwitch={switchMode} />
      </div>
    </main>
  );
}

function BackHomeButton({ className }: { className?: string }) {
  const t = useTranslations("map");
  return (
    <Button
      variant="secondary"
      size="icon"
      aria-label={t("backHome")}
      render={<Link href="/" />}
      className={cn(
        "pointer-events-auto size-11 shrink-0 rounded-full border border-border bg-background text-foreground shadow-sm",
        className,
      )}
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
      className="pointer-events-auto min-w-0 touch-pan-x [scrollbar-width:none] overflow-x-auto overscroll-x-contain mask-r-from-[calc(100%-4rem)] p-1 pr-16"
    >
      {categoryOrder.map((cat) => {
        const isActive = activeCategories.has(cat);
        return (
          <ToggleGroupItem
            key={cat}
            value={cat}
            aria-label={t(`kategori.${cat}`)}
            className={cn(
              "h-9 shrink-0 gap-1 rounded-full border border-border bg-background px-2.5 text-sm font-medium text-foreground normal-case shadow-md hover:bg-muted aria-pressed:bg-background sm:h-8 sm:ps-1.5 sm:pe-3",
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
              className="mr-1 flex size-5 shrink-0 items-center justify-center rounded-full text-background"
              style={{ backgroundColor: categoryColor[cat] }}
            >
              <HugeiconsIcon icon={categoryIcon[cat]} size={12} />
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
  className?: string;
};

function ModeSwitch({ mode, onSwitch, className }: ModeSwitchProps) {
  const t = useTranslations("map");
  return (
    <SegmentedControl
      value={mode}
      onValueChange={(value) => onSwitch(value as MapMode)}
      aria-label={t("mode.label")}
      className={className}
    >
      <SegmentedControlIndicator />
      {(["tourism", "hazard"] as const).map((m) => (
        <SegmentedControlItem key={m} value={m}>
          {t(`mode.${m}`)}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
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
