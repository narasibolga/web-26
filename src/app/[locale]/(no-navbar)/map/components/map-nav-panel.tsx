"use client";

import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Input as InputPrimitive } from "@ui-sdk/react/input";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  type SnapPoint,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMediaQuery } from "@/hooks/use-media-query";

export type NavSnap = "collapsed" | "middle" | "full";

type MapNavPanelProps = {
  children: React.ReactNode;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  showSearch: boolean;
  snap: NavSnap;
  onSnapChange: (snap: NavSnap) => void;
  collapsedHeight: number;
  onCollapsedHeightChange: (height: number) => void;
  homeButton: React.ReactNode;
  modeSwitch: React.ReactNode;
};

export const DESKTOP_QUERY = "(min-width: 1024px)";
export const MIDDLE_SNAP_POINT = 0.5;
// Collapsed drawer height before its header is measured.
export const INITIAL_COLLAPSED_HEIGHT = 128;
// left-4 + w-[360px] of the desktop panel below.
export const DESKTOP_PANEL_INSET = 376;

const SNAPS: NavSnap[] = ["collapsed", "middle", "full"];

export function MapNavPanel({
  children,
  searchQuery,
  onSearchChange,
  showSearch,
  snap,
  onSnapChange,
  collapsedHeight,
  onCollapsedHeightChange,
  homeButton,
  modeSwitch,
}: MapNavPanelProps) {
  const t = useTranslations("map");
  // Wait for client viewport before choosing desktop sidebar vs mobile drawer,
  // avoiding mounting and immediately tearing down the mobile Drawer on desktop.
  const isDesktop = useMediaQuery(DESKTOP_QUERY, null);

  if (isDesktop === null) return null;

  const snapPoints: SnapPoint[] = [
    `${collapsedHeight}px`,
    MIDDLE_SNAP_POINT,
    1,
  ];

  // The collapsed drawer shows exactly its header (handle, mode switch and
  // search), whichever of them the current mode renders.
  const measureHeader = (header: HTMLDivElement | null) => {
    const popup = header?.closest('[role="dialog"]');
    if (!header || !popup) return;
    const observer = new ResizeObserver(() => {
      const height =
        header.getBoundingClientRect().bottom -
        popup.getBoundingClientRect().top;
      onCollapsedHeightChange(Math.ceil(height));
    });
    observer.observe(header);
    return () => observer.disconnect();
  };

  const searchInput = showSearch && (
    <div className="relative flex h-9 w-full min-w-0 items-center rounded-4xl border border-foreground/30 bg-background shadow-xs transition-[border-color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
      <HugeiconsIcon
        icon={Search01Icon}
        aria-hidden="true"
        className="pointer-events-none ml-3 size-4 shrink-0 text-muted-foreground"
      />
      <InputPrimitive
        type="search"
        value={searchQuery}
        onChange={(e) => {
          onSearchChange(e.target.value);
          if (!isDesktop && snap === "collapsed") onSnapChange("middle");
        }}
        onFocus={() => {
          if (!isDesktop && snap === "collapsed") onSnapChange("middle");
        }}
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchPlaceholder")}
        className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-base outline-none placeholder:text-muted-foreground md:text-sm [&::-webkit-search-cancel-button]:hidden"
      />
      {searchQuery && (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          data-drawer-no-drag
          aria-label={t("clearSearch")}
          onClick={() => onSearchChange("")}
          className="mr-1.5 shrink-0 rounded-full"
        >
          <HugeiconsIcon icon={Cancel01Icon} />
        </Button>
      )}
    </div>
  );

  if (isDesktop) {
    return (
      <div className="pointer-events-none absolute top-4 bottom-4 left-4 z-20 w-[360px]">
        <div className="pointer-events-auto flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/15 bg-background shadow-md">
          <div className="flex shrink-0 items-center justify-between gap-2 p-3">
            {homeButton}
            {modeSwitch}
          </div>
          {searchInput && (
            <div className="shrink-0 px-3 pb-3">{searchInput}</div>
          )}
          <ScrollArea className="min-h-0 flex-1 mask-b-from-[calc(100%-2.5rem)]">
            {children}
          </ScrollArea>
        </div>
      </div>
    );
  }

  return (
    // The drawer fixes itself to the screen just after its first paint. Until
    // then this parks it below the map, or it would push the map up.
    <div className="absolute inset-x-0 top-full">
      <Drawer
        defaultOpen
        onOpenChange={(next, details) => {
          if (!next) {
            details.cancel();
          }
        }}
        dismissible={false}
        swipeDirection="down"
        snapPoints={snapPoints}
        snapPoint={snapPoints[SNAPS.indexOf(snap)]}
        onSnapPointChange={(point) => {
          const next = SNAPS[snapPoints.indexOf(point)];
          if (next) onSnapChange(next);
        }}
        showSwipeHandle
        modal={false}
        // "auto" picks native scroll-snap on touch screens, which lays a
        // full-screen scroll layer over the map and blocks panning and filters.
        driver="pointer"
      >
        <DrawerContent
          className="border-border bg-background text-foreground"
          handleLabel={t("resizeDrawer")}
          // Rendered open beside the map, so it shouldn't pull focus (and a
          // focus ring) onto its handle.
          initialFocus="none"
          dragArea={
            <DrawerHeader ref={measureHeader} className="gap-2 pt-2 pb-3">
              <div className="flex">{modeSwitch}</div>
              {searchInput}
            </DrawerHeader>
          }
        >
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
            {children}
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
