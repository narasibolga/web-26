"use client";

import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  type SnapPoint,
} from "@/components/ui/drawer";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMediaQuery } from "@/hooks/use-media-query";

type MapNavPanelProps = {
  children: React.ReactNode;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  showSearch: boolean;
  snapPoint: SnapPoint | null;
  onSnapPointChange: (snapPoint: SnapPoint) => void;
  desktopHeader: React.ReactNode;
};

export const DESKTOP_QUERY = "(min-width: 1024px)";
export const COLLAPSED_SNAP_POINT = 110;
export const MIDDLE_SNAP_POINT = 0.5;
// left-4 + w-[360px] of the desktop panel below.
export const DESKTOP_PANEL_INSET = 376;

const SNAP_POINTS: SnapPoint[] = [
  `${COLLAPSED_SNAP_POINT}px`,
  MIDDLE_SNAP_POINT,
  1,
];

export function MapNavPanel({
  children,
  searchQuery,
  onSearchChange,
  showSearch,
  snapPoint,
  onSnapPointChange,
  desktopHeader,
}: MapNavPanelProps) {
  const t = useTranslations("map");
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  const searchInput = showSearch && (
    <InputGroup className="border-foreground/30 bg-background shadow-xs">
      <InputGroupAddon>
        <HugeiconsIcon icon={Search01Icon} className="text-muted-foreground" />
      </InputGroupAddon>
      <InputGroupInput
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={t("searchPlaceholder")}
      />
      {searchQuery && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            data-drawer-no-drag
            aria-label={t("clearSearch")}
            onClick={() => onSearchChange("")}
          >
            <HugeiconsIcon icon={Cancel01Icon} />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  );

  if (isDesktop) {
    return (
      <div className="pointer-events-none absolute top-4 bottom-4 left-4 z-20 w-[360px]">
        <div className="pointer-events-auto flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/15 bg-background shadow-md">
          <div className="flex shrink-0 items-center justify-between gap-2 p-3">
            {desktopHeader}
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
    <Drawer
      defaultOpen
      onOpenChange={(next, details) => {
        if (!next) {
          details.cancel();
        }
      }}
      dismissible={false}
      swipeDirection="down"
      snapPoints={SNAP_POINTS}
      snapPoint={snapPoint}
      onSnapPointChange={onSnapPointChange}
      showSwipeHandle
      modal={false}
    >
      <DrawerContent
        className="border-border bg-background text-foreground"
        handleLabel={t("resizeDrawer")}
        dragArea={
          searchInput ? (
            <DrawerHeader className="pb-2 text-left">
              {searchInput}
            </DrawerHeader>
          ) : (
            <div className="h-2" />
          )
        }
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          {children}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
