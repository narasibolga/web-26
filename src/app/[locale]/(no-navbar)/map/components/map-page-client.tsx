"use client";

import {
  FilterHorizontalIcon,
  Home01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@/components/ui/segmented-control";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Link } from "@/i18n/navigation";
import { useUpdateSearchParams } from "@/i18n/search-params";
import {
  categoryMeta,
  categoryOrder,
  type LocalizedLocation,
  type LocationCategory,
} from "@/lib/location-meta";

import {
  type MapMode,
  normalizeLocations,
  normalizeQuakes,
} from "../lib/hazard";
import { LocationDetail } from "./location-detail";
import {
  INITIAL_COLLAPSED_HEIGHT,
  MapNavPanel,
  type NavSnap,
} from "./map-nav-panel";
import { HazardPanel, TourismPanel } from "./map-panels";
import { useBmkgHazards } from "./use-bmkg-hazards";

const MapView = dynamic(() => import("./map-view").then((m) => m.MapView), {
  ssr: false,
  loading: () => <MapLoading />,
});

const VALID_CATEGORIES = new Set<string>(categoryOrder);

function parseCategoryParam(raw: string | null): LocationCategory[] {
  if (!raw) return [];
  return raw
    .split(",")
    .filter((c): c is LocationCategory => VALID_CATEGORIES.has(c));
}

export function MapPageClient({
  locations,
}: {
  locations: LocalizedLocation[];
}) {
  const t = useTranslations("map");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("location");
  const mode: MapMode =
    searchParams.get("mode") === "hazard" ? "hazard" : "tourism";
  const activeCategories = parseCategoryParam(searchParams.get("category"));
  const updateSearchParams = useUpdateSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [navSnap, setNavSnap] = useState<NavSnap>("collapsed");
  const [collapsedHeight, setCollapsedHeight] = useState(
    INITIAL_COLLAPSED_HEIGHT,
  );
  const panelBodyRef = useRef<HTMLDivElement>(null);
  const savedListScrollRef = useRef(0);

  const { earthquakes, isPending, isError, isFetching, refetch } =
    useBmkgHazards(mode === "hazard");

  const setActiveCategories = (next: LocationCategory[]) => {
    updateSearchParams((params) => {
      if (next.length > 0) params.set("category", next.join(","));
      else params.delete("category");
    });
  };

  const selectLocation = (id: string | null) => {
    const scroller = panelBodyRef.current?.closest(
      "[data-scroll-viewport], .overflow-y-auto",
    );
    if (id && !selectedId && scroller) {
      savedListScrollRef.current = scroller.scrollTop;
    }
    updateSearchParams((params) => {
      if (id) params.set("location", id);
      else params.delete("location");
    });
  };

  useEffect(() => {
    const scroller = panelBodyRef.current?.closest(
      "[data-scroll-viewport], .overflow-y-auto",
    );
    if (!scroller) return;
    scroller.scrollTop = selectedId ? 0 : savedListScrollRef.current;
  }, [selectedId]);

  const selectAndExpand = (id: string | null) => {
    selectLocation(id);
    if (id) setNavSnap("middle");
  };

  const switchMode = (next: MapMode) => {
    if (next === mode) return;
    updateSearchParams((params) => {
      params.delete("location");
      if (next === "hazard") params.set("mode", "hazard");
      else params.delete("mode");
    });
    setSearchQuery("");
  };

  const resetFilters = () => {
    setActiveCategories([]);
    setSearchQuery("");
  };

  const trimmedQuery = searchQuery.trim().toLocaleLowerCase(locale);
  const hasActiveFilters =
    activeCategories.length > 0 || trimmedQuery.length > 0;
  const activeCategorySet = new Set(activeCategories);
  const tourismItems = normalizeLocations(locations);
  const filteredTourism = tourismItems.filter((item) => {
    if (activeCategorySet.size > 0 && !activeCategorySet.has(item.category)) {
      return false;
    }
    if (!trimmedQuery) return true;
    return [
      item.label,
      item.address ?? "",
      item.description,
      t(`kategori.${item.category}`),
      ...(item.activities ?? []),
    ]
      .join(" ")
      .toLocaleLowerCase(locale)
      .includes(trimmedQuery);
  });

  const hazardItems = normalizeQuakes(earthquakes, locale);
  const items = mode === "tourism" ? filteredTourism : hazardItems;
  const selectedItem = items.find((i) => i.id === selectedId) ?? null;

  return (
    <main
      // Lifts the map credits above the collapsed drawer on mobile.
      style={{ "--map-bottom-inset": `${collapsedHeight}px` }}
      className="relative flex min-h-0 flex-1 flex-col overflow-hidden [&_.maplibregl-ctrl-attrib]:mt-4! max-lg:[&_.maplibregl-ctrl-bottom-right]:bottom-(--map-bottom-inset)! [&_.maplibregl-ctrl-group]:overflow-hidden [&_.maplibregl-ctrl-group]:rounded-xl! [&_.maplibregl-ctrl-group]:border [&_.maplibregl-ctrl-group]:border-primary/15 [&_.maplibregl-ctrl-group]:bg-background! [&_.maplibregl-ctrl-group]:shadow-md! [&_.maplibregl-ctrl-group_button]:size-9!"
    >
      <h1 className="sr-only">{t("title")}</h1>
      <MapView
        items={items}
        mode={mode}
        isPending={mode === "hazard" && isPending}
        selectedId={selectedId}
        onSelect={selectAndExpand}
        bottomInset={collapsedHeight}
      />

      {/* Full-width fade under the top controls; it sits below the desktop
          panel (z-20), so it runs behind it instead of stopping at its edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[calc(env(safe-area-inset-top)+6.25rem)] bg-linear-to-b from-background from-30% via-background/80 to-transparent lg:h-[calc(env(safe-area-inset-top)+7.25rem)]"
      />

      {/* On desktop the home button lives in the panel header, so the row
          starts right of the panel (left-4 + w-[360px]). */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center gap-2 pt-[calc(env(safe-area-inset-top)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] pl-[calc(env(safe-area-inset-left)+1rem)] lg:left-[376px] lg:pt-[calc(env(safe-area-inset-top)+2rem)] lg:pl-4">
        <BackHomeButton className="lg:hidden" />
        {mode === "tourism" && (
          <>
            <FilterBar
              activeCategories={activeCategories}
              onChangeCategories={setActiveCategories}
            />
            <FilterMenu
              activeCategories={activeCategories}
              onChangeCategories={(next) => {
                setActiveCategories(next);
                if (next.length > 0 && navSnap === "collapsed") {
                  setNavSnap("middle");
                }
              }}
              onReset={() => setActiveCategories([])}
            />
          </>
        )}
      </div>

      <MapNavPanel
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showSearch={mode === "tourism" && !selectedItem}
        snap={navSnap}
        onSnapChange={setNavSnap}
        collapsedHeight={collapsedHeight}
        onCollapsedHeightChange={setCollapsedHeight}
        homeButton={<BackHomeButton />}
        modeSwitch={
          <ModeSwitch
            mode={mode}
            onSwitch={switchMode}
            className="flex-1 shadow-none [&_[role=radio]]:flex-1"
          />
        }
      >
        <div ref={panelBodyRef}>
          {selectedItem ? (
            <LocationDetail
              key={selectedItem.id}
              item={selectedItem}
              allTourism={tourismItems}
              onSelectLocation={selectAndExpand}
              onBack={() => selectLocation(null)}
            />
          ) : mode === "tourism" ? (
            <TourismPanel
              filteredTourism={filteredTourism}
              totalCount={tourismItems.length}
              activeCategories={activeCategories}
              hasActiveFilters={hasActiveFilters}
              selectedId={selectedId}
              onSelect={selectAndExpand}
              onRemoveCategory={(category) =>
                setActiveCategories(
                  activeCategories.filter((c) => c !== category),
                )
              }
              onResetFilters={resetFilters}
            />
          ) : (
            <HazardPanel
              isPending={isPending}
              isError={isError}
              isFetching={isFetching}
              hazardItems={hazardItems}
              selectedId={selectedId}
              onSelect={selectAndExpand}
              onRetry={() => refetch()}
            />
          )}
        </div>
      </MapNavPanel>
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
        "pointer-events-auto size-11 shrink-0 rounded-full border border-primary/20 bg-background text-primary shadow-sm hover:bg-surface-tint",
        className,
      )}
    >
      <HugeiconsIcon icon={Home01Icon} size={18} />
    </Button>
  );
}

function CategoryBadge({
  category,
  size = "sm",
  active = false,
}: {
  category: LocationCategory;
  size?: "sm" | "md";
  active?: boolean;
}) {
  const { color, icon } = categoryMeta[category];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full text-background",
        size === "md" ? "size-6" : "mr-1 size-5",
        active && "ring-1 ring-primary-foreground/45",
      )}
      style={{ backgroundColor: color }}
    >
      <HugeiconsIcon icon={icon} size={size === "md" ? 14 : 12} />
    </span>
  );
}

type FilterBarProps = {
  activeCategories: LocationCategory[];
  onChangeCategories: (categories: LocationCategory[]) => void;
};

// Phones get a menu instead of the chip row, which would need sideways
// scrolling to reach most categories.
function FilterMenu({
  activeCategories,
  onChangeCategories,
  onReset,
}: FilterBarProps & { onReset: () => void }) {
  const t = useTranslations("map");
  const activeSet = new Set(activeCategories);
  const count = activeCategories.length;

  return (
    <Menu
      onCheckedChange={(checked, { value }) => {
        const category = categoryOrder.find((cat) => cat === value);
        if (!category) return;
        onChangeCategories(
          checked
            ? [...activeCategories, category]
            : activeCategories.filter((cat) => cat !== category),
        );
      }}
    >
      <MenuTrigger
        render={
          <Button
            variant="outline-foreground"
            size="icon"
            aria-label={t("filterLabel", { count })}
            className="pointer-events-auto relative ml-auto size-11 shrink-0 rounded-full border-primary/20 bg-background text-primary shadow-sm hover:bg-surface-tint hover:text-primary aria-expanded:bg-surface-tint aria-expanded:text-primary lg:hidden"
          />
        }
      >
        <HugeiconsIcon icon={FilterHorizontalIcon} size={18} />
        {count > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-primary font-sans text-[0.6875rem] font-semibold text-primary-foreground tabular-nums ring-2 ring-background"
          >
            {count}
          </span>
        )}
      </MenuTrigger>
      <MenuContent align="end">
        {categoryOrder.map((cat) => (
          <MenuCheckboxItem key={cat} value={cat} checked={activeSet.has(cat)}>
            <MenuItemIcon>
              <CategoryBadge category={cat} size="md" />
            </MenuItemIcon>
            {t(`kategori.${cat}`)}
            <MenuItemIndicator>
              <HugeiconsIcon icon={Tick02Icon} size={16} />
            </MenuItemIndicator>
          </MenuCheckboxItem>
        ))}
        {count > 0 && (
          <>
            <MenuSeparator />
            <MenuItem value="reset" onSelect={onReset}>
              {t("resetFilter")}
            </MenuItem>
          </>
        )}
      </MenuContent>
    </Menu>
  );
}

function FilterBar({ activeCategories, onChangeCategories }: FilterBarProps) {
  const t = useTranslations("map");
  const activeSet = new Set(activeCategories);
  return (
    <ToggleGroup
      multiple
      spacing={1}
      aria-label={t("filterBarLabel")}
      value={activeCategories}
      onValueChange={onChangeCategories}
      className="pointer-events-auto min-w-0 touch-pan-x [scrollbar-width:none] overflow-x-auto overscroll-x-contain mask-r-from-[calc(100%-4rem)] p-1 pr-16 max-lg:hidden"
    >
      {categoryOrder.map((cat) => {
        const isActive = activeSet.has(cat);
        return (
          <ToggleGroupItem
            key={cat}
            value={cat}
            aria-label={t(`kategori.${cat}`)}
            className={cn(
              "h-8 shrink-0 gap-1.5 rounded-full border ps-1.5 pe-3.5 text-xs font-medium tracking-[0.08em] uppercase shadow-sm",
              isActive
                ? "border-primary bg-primary text-primary-foreground hover:border-primary-deep hover:bg-primary-deep hover:text-primary-foreground aria-pressed:bg-primary aria-pressed:hover:bg-primary-deep"
                : "border-primary/20 bg-background text-primary hover:bg-surface-tint hover:text-primary",
            )}
          >
            <CategoryBadge category={cat} active={isActive} />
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
      onValueChange={(value) => value && onSwitch(value)}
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
    <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
      <Spinner aria-label={t("mapLoading")} className="size-6" />
    </div>
  );
}
