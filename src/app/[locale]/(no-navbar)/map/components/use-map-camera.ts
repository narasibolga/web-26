import type { Map as MapLibreMap, PaddingOptions } from "maplibre-gl";
import { type RefObject, useEffect, useEffectEvent, useRef } from "react";
import type { MapRef } from "react-map-gl/maplibre";

import { BAY_CENTER } from "@/lib/location-meta";

import type { MapItem, MapMode } from "../lib/hazard";
import { CLUSTER_MAX_ZOOM, type MarkerGroup } from "./map-markers";
import { DESKTOP_PANEL_INSET, MIDDLE_SNAP_POINT } from "./map-nav-panel";

export const RESTING_ZOOM = 13;
const FOCUS_ZOOM = 15;
const DEFAULT_PITCH = 55;
const DEFAULT_BEARING = 30;
const FOCUS_DURATION = 900;
const ENTRANCE_DURATION = 2400;
// Home button and category filters along the top on mobile.
const MOBILE_TOP_CHROME = 72;
const OVERVIEW_MARGIN = 40;

// Keeps a focused place in the part of the map the nav panel leaves visible;
// on mobile, selecting a place opens the drawer to its middle snap point.
function focusPadding(map: MapLibreMap, isDesktop: boolean): PaddingOptions {
  if (isDesktop) {
    return { top: 96, bottom: 16, left: DESKTOP_PANEL_INSET, right: 16 };
  }
  return {
    top: MOBILE_TOP_CHROME,
    bottom: map.getContainer().clientHeight * MIDDLE_SNAP_POINT,
    left: 0,
    right: 0,
  };
}

function overviewPadding(
  isDesktop: boolean,
  bottomInset: number,
): PaddingOptions {
  if (isDesktop) {
    return {
      top: 96 + OVERVIEW_MARGIN,
      bottom: OVERVIEW_MARGIN,
      left: DESKTOP_PANEL_INSET + OVERVIEW_MARGIN,
      right: OVERVIEW_MARGIN,
    };
  }
  return {
    top: MOBILE_TOP_CHROME + OVERVIEW_MARGIN / 2,
    bottom: bottomInset + OVERVIEW_MARGIN / 2,
    left: OVERVIEW_MARGIN,
    right: OVERVIEW_MARGIN,
  };
}

function itemBounds(items: MapItem[]): [number, number, number, number] {
  const lngs = items.map((i) => i.lng);
  const lats = items.map((i) => i.lat);
  return [
    Math.min(...lngs),
    Math.min(...lats),
    Math.max(...lngs),
    Math.max(...lats),
  ];
}

type UseMapCameraOptions = {
  mapRef: RefObject<MapRef | null>;
  items: MapItem[];
  mode: MapMode;
  isPending: boolean;
  selectedId: string | null;
  isDesktop: boolean;
  reduceMotion: boolean;
  bottomInset: number;
};

export function useMapCamera({
  mapRef,
  items,
  mode,
  isPending,
  selectedId,
  isDesktop,
  reduceMotion,
  bottomInset,
}: UseMapCameraOptions) {
  // Mode whose items the camera last framed; null until the map has loaded.
  const framedMode = useRef<MapMode | null>(null);
  const selected = items.find((i) => i.id === selectedId) ?? null;

  function focusOn(item: MapItem) {
    const map = mapRef.current?.getMap();
    if (!map) return;
    map.flyTo({
      center: [item.lng, item.lat],
      zoom: FOCUS_ZOOM,
      pitch: reduceMotion ? 0 : DEFAULT_PITCH,
      bearing: reduceMotion ? 0 : DEFAULT_BEARING,
      padding: focusPadding(map, isDesktop),
      duration: reduceMotion ? 0 : FOCUS_DURATION,
      essential: true,
    });
  }

  function frameItems(duration: number) {
    const map = mapRef.current?.getMap();
    if (!map) return;
    if (items.length === 0) {
      // Leave framedMode alone while hazard items are still loading so they
      // get framed on arrival; once settled empty, mark framed so refetches
      // don't hijack the user's pan/zoom.
      if (!isPending) framedMode.current = mode;
      map.flyTo({
        center: [BAY_CENTER.lng, BAY_CENTER.lat],
        zoom: RESTING_ZOOM - 2,
        pitch: reduceMotion ? 0 : DEFAULT_PITCH,
        bearing: reduceMotion ? 0 : DEFAULT_BEARING,
        padding: overviewPadding(isDesktop, bottomInset),
        duration: reduceMotion ? 0 : duration,
        essential: true,
      });
      return;
    }
    framedMode.current = mode;
    map.fitBounds(itemBounds(items), {
      padding: overviewPadding(isDesktop, bottomInset),
      absolutePadding: true,
      maxZoom: items.length === 1 ? RESTING_ZOOM : RESTING_ZOOM - 2,
      pitch: reduceMotion ? 0 : DEFAULT_PITCH,
      bearing: reduceMotion ? 0 : DEFAULT_BEARING,
      duration: reduceMotion ? 0 : duration,
      curve: 1.4,
      essential: true,
    });
  }

  function zoomInto(group: MarkerGroup) {
    const map = mapRef.current?.getMap();
    if (!map) return;
    map.fitBounds(itemBounds(group.items), {
      padding: overviewPadding(isDesktop, bottomInset),
      absolutePadding: true,
      maxZoom: CLUSTER_MAX_ZOOM + 1,
      pitch: map.getPitch(),
      bearing: map.getBearing(),
      duration: reduceMotion ? 0 : FOCUS_DURATION,
      essential: true,
    });
  }

  // Runs when the basemap loads: flies to the selection, or frames all items.
  function onLoaded() {
    if (selected) {
      framedMode.current = mode;
      focusOn(selected);
    } else {
      frameItems(ENTRANCE_DURATION);
    }
  }

  const onSelectedChange = useEffectEvent(() => {
    if (framedMode.current === null || !selected) return;
    focusOn(selected);
  });

  useEffect(() => {
    onSelectedChange();
  }, [selectedId]);

  // Hazard items arrive after the switch, so this waits until there are some.
  const onItemsChange = useEffectEvent(() => {
    if (framedMode.current === null || framedMode.current === mode) return;
    if (!selected) frameItems(FOCUS_DURATION);
  });

  useEffect(() => {
    onItemsChange();
  }, [mode, items, isPending]);

  return { onLoaded, zoomInto };
}
