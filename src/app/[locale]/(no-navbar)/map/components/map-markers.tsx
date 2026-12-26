"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import type { Map as MapLibreMap } from "maplibre-gl";
import { useTranslations } from "next-intl";
import { Marker, type MarkerEvent } from "react-map-gl/maplibre";

import {
  itemColor,
  itemIcon,
  type MapItem,
  quakeMagnitude,
} from "../lib/hazard";

export type MarkerGroup = {
  key: string;
  lng: number;
  lat: number;
  items: MapItem[];
};

// Markers closer than this many pixels merge into one count bubble, until
// CLUSTER_MAX_ZOOM, where every place gets its own marker again.
const CLUSTER_RADIUS = 56;
export const CLUSTER_MAX_ZOOM = 15;

export function singleGroups(items: MapItem[]): MarkerGroup[] {
  return items.map((i) => ({ key: i.id, lng: i.lng, lat: i.lat, items: [i] }));
}

// Greedy screen-space clustering; the selected place always stays on its own.
export function groupMarkers(
  map: MapLibreMap,
  items: MapItem[],
  selectedId: string | null,
): MarkerGroup[] {
  if (map.getZoom() >= CLUSTER_MAX_ZOOM) return singleGroups(items);
  const groups: { x: number; y: number; items: MapItem[] }[] = [];
  for (const item of items) {
    const { x, y } = map.project([item.lng, item.lat]);
    const near =
      item.id === selectedId
        ? undefined
        : groups.find(
            (g) =>
              g.items[0].id !== selectedId &&
              Math.hypot(g.x - x, g.y - y) < CLUSTER_RADIUS,
          );
    if (near) near.items.push(item);
    else groups.push({ x, y, items: [item] });
  }
  return groups.map((g) => ({
    key: g.items.map((i) => i.id).join("|"),
    lng: g.items.reduce((sum, i) => sum + i.lng, 0) / g.items.length,
    lat: g.items.reduce((sum, i) => sum + i.lat, 0) / g.items.length,
    items: g.items,
  }));
}

const PLACE_DOT = { className: "size-8", iconSize: 16 };

// Bigger quakes get bigger dots, so the map reads without opening the list.
function quakeDot(magnitude: number) {
  if (magnitude >= 5) return { className: "size-11", iconSize: 22 };
  if (magnitude >= 4) return { className: "size-9", iconSize: 18 };
  return { className: "size-7", iconSize: 14 };
}

type MapMarkersProps = {
  groups: MarkerGroup[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onZoomInto: (group: MarkerGroup) => void;
};

export function MapMarkers({
  groups,
  selectedId,
  onSelect,
  onZoomInto,
}: MapMarkersProps) {
  const t = useTranslations("map");

  return groups.map((group) => {
    if (group.items.length > 1) {
      return (
        <Marker
          key={group.key}
          longitude={group.lng}
          latitude={group.lat}
          anchor="center"
          onClick={(e: MarkerEvent<MouseEvent>) => {
            e.originalEvent.stopPropagation();
            onZoomInto(group);
          }}
        >
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={t("clusterLabel", { count: group.items.length })}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex items-center justify-center rounded-full bg-foreground/85 px-2 font-sans text-sm font-semibold text-background tabular-nums shadow-md ring-2 ring-background transition-transform duration-150 ease-out hover:scale-110 motion-reduce:transition-none",
                group.items.length >= 25
                  ? "h-12 min-w-12 text-base"
                  : group.items.length >= 10
                    ? "h-10 min-w-10"
                    : "h-8 min-w-8",
              )}
            >
              {group.items.length}
            </span>
          </button>
        </Marker>
      );
    }
    const item = group.items[0];
    const isActive = item.id === selectedId;
    const color = itemColor(item);
    const dot =
      item.mode === "hazard" ? quakeDot(item.quake.magnitude) : PLACE_DOT;
    const icon = itemIcon(item);
    return (
      <Marker
        key={item.id}
        longitude={item.lng}
        latitude={item.lat}
        anchor="bottom"
        style={isActive ? { zIndex: 2 } : undefined}
        // The 44px hit area is taller than the 32px dot; shift it so the
        // dot still sits on the point.
        offset={[0, 6]}
        onClick={(e: MarkerEvent<MouseEvent>) => {
          e.originalEvent.stopPropagation();
          onSelect(item.id);
        }}
      >
        <button
          type="button"
          className="group relative flex size-11 items-center justify-center rounded-full outline-none hover:z-10 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-primary"
          aria-pressed={isActive}
          aria-label={item.label}
        >
          <span
            aria-hidden="true"
            style={{
              backgroundColor: color,
              boxShadow: isActive
                ? `0 0 0 3px var(--background), 0 0 0 8px color-mix(in oklch, ${color} 20%, transparent), 0 4px 12px rgb(0 0 0 / 0.25)`
                : undefined,
            }}
            className={`flex ${dot.className} items-center justify-center rounded-full text-background ring-1 ring-background transition-transform duration-150 ease-out motion-reduce:transition-none ${
              isActive
                ? "scale-110"
                : "scale-75 group-hover:scale-[0.875] group-hover:ring-2"
            }`}
          >
            <HugeiconsIcon icon={icon} size={dot.iconSize} />
          </span>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-full mt-2 max-w-48 truncate rounded-full border border-foreground/10 bg-background px-2.5 py-1 font-sans text-[0.8125rem] font-semibold text-foreground shadow-md transition-opacity duration-150 motion-reduce:transition-none ${
              isActive
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            }`}
          >
            {item.mode === "hazard" ? quakeMagnitude(item.quake) : item.label}
          </span>
        </button>
      </Marker>
    );
  });
}
