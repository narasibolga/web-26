"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import type { FeatureCollection } from "geojson";
import {
  type Map as MapLibreMap,
  type PaddingOptions,
  setWorkerUrl,
} from "maplibre-gl";
import { useTranslations } from "next-intl";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Layer,
  type LayerProps,
  Map as MapGL,
  type MapRef,
  Marker,
  type MarkerEvent,
  NavigationControl,
  Source,
  TerrainControl,
} from "react-map-gl/maplibre";

import { useMediaQuery } from "@/hooks/use-media-query";
import { BAY_CENTER, categoryColor, categoryIcon } from "@/lib/locations";

import {
  hazardColor,
  hazardIcon,
  type MapItem,
  type MapMode,
} from "../lib/hazard";
import {
  COLLAPSED_SNAP_POINT,
  DESKTOP_PANEL_INSET,
  DESKTOP_QUERY,
  MIDDLE_SNAP_POINT,
} from "./map-nav-panel";

// MapLibre builds its worker URL from its own module URL at runtime, which the
// bundler cannot follow, so point it at the worker file the bundler emits.
setWorkerUrl(
  new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href,
);

const OPENFREEMAP_STYLE = "https://tiles.openfreemap.org/styles/liberty";
// Liberty's periwinkle water and grey land fight the cream panels; these sit
// closer to the site palette.
const WATER_COLOR = "#b7d5dc";
const LAND_COLOR = "#f6f1e6";
// Basemap POIs, hamlet/island names and road shields crowd our own markers.
const HIDDEN_LAYERS = [
  "poi_r1",
  "poi_r7",
  "poi_r20",
  "label_other",
  "label_village",
  "highway-shield-non-us",
  "highway-shield-us-interstate",
  "road_shield_us",
];
const TERRAIN_SOURCE_ID = "terrarium-dem";
const TERRAIN_TILES = [
  "https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png",
];
const TERRARIUM_ATTR = "© Amazon Web Services — Terrarium elevation";
const TERRAIN_EXAGGERATION = 1.5;
const DEFAULT_PITCH = 55;
const DEFAULT_BEARING = 30;
const MAX_PITCH = 70;
const RESTING_ZOOM = 13;
const FOCUS_ZOOM = 15;
const ENTRANCE_START_BEARING = -120;
const ENTRANCE_DURATION = 2400;
const FOCUS_DURATION = 900;
const REDUCE_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
// Home button, category filters and mode switch stacked at the top on mobile.
const MOBILE_TOP_CHROME = 112;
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

function overviewPadding(isDesktop: boolean): PaddingOptions {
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
    bottom: COLLAPSED_SNAP_POINT + OVERVIEW_MARGIN / 2,
    left: OVERVIEW_MARGIN,
    right: OVERVIEW_MARGIN,
  };
}

// Markers closer than this many pixels merge into one count bubble, until
// CLUSTER_MAX_ZOOM, where every place gets its own marker again.
const CLUSTER_RADIUS = 56;
const CLUSTER_MAX_ZOOM = 15;

type MarkerGroup = { key: string; lng: number; lat: number; items: MapItem[] };

// Markers are DOM elements, so basemap labels can't see them and would draw
// underneath. An invisible symbol at each marker takes part in label
// collision instead, so overlapping basemap labels give way. Single markers
// sit above their point (anchor bottom), clusters on it.
const OCCLUDER_LAYER: LayerProps = {
  id: "marker-occluders",
  type: "symbol",
  layout: {
    "text-field": "O",
    "text-font": ["Noto Sans Regular"],
    "text-size": 30,
    "text-padding": 4,
    "text-allow-overlap": true,
    "text-offset": [
      "case",
      ["get", "single"],
      ["literal", [0, -0.55]],
      ["literal", [0, 0]],
    ],
  },
  paint: { "text-opacity": 0 },
};

function occluderData(groups: MarkerGroup[]): FeatureCollection {
  return {
    type: "FeatureCollection",
    features: groups.map((g) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [g.lng, g.lat] },
      properties: { single: g.items.length === 1 },
    })),
  };
}

function singleGroups(items: MapItem[]): MarkerGroup[] {
  return items.map((i) => ({ key: i.id, lng: i.lng, lat: i.lat, items: [i] }));
}

// Greedy screen-space clustering; the selected place always stays on its own.
function groupMarkers(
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

function subscribeToReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCE_MOTION_QUERY);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCE_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

type MapViewProps = {
  items: MapItem[];
  mode: MapMode;
  selectedId: string | null;
  onSelect: (id: string) => void;
  locale: "en" | "id";
};

export function MapView({
  items,
  mode,
  selectedId,
  onSelect,
  locale,
}: MapViewProps) {
  const t = useTranslations("map");
  const mapRef = useRef<MapRef>(null);
  // Mode whose items the camera last framed; null until the map has loaded.
  const framedMode = useRef<MapMode | null>(null);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const [groups, setGroups] = useState<MarkerGroup[] | null>(null);

  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const selected = items.find((i) => i.id === selectedId) ?? null;

  const initialView = (() => {
    const base =
      items.length === 1
        ? {
            longitude: items[0].lng,
            latitude: items[0].lat,
            zoom: RESTING_ZOOM,
          }
        : {
            longitude: BAY_CENTER.lng,
            latitude: BAY_CENTER.lat,
            zoom: RESTING_ZOOM - 4,
          };
    if (reduceMotion) {
      return { ...base, pitch: 0, bearing: 0 };
    }
    return {
      ...base,
      pitch: 0,
      bearing: ENTRANCE_START_BEARING,
    };
  })();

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
      // Leave framedMode alone so hazard items still get framed on arrival.
      map.flyTo({
        center: [BAY_CENTER.lng, BAY_CENTER.lat],
        zoom: RESTING_ZOOM - 2,
        pitch: reduceMotion ? 0 : DEFAULT_PITCH,
        bearing: reduceMotion ? 0 : DEFAULT_BEARING,
        padding: overviewPadding(isDesktop),
        duration: reduceMotion ? 0 : duration,
        essential: true,
      });
      return;
    }
    framedMode.current = mode;
    map.fitBounds(itemBounds(items), {
      padding: overviewPadding(isDesktop),
      absolutePadding: true,
      maxZoom: items.length === 1 ? RESTING_ZOOM : RESTING_ZOOM - 2,
      pitch: reduceMotion ? 0 : DEFAULT_PITCH,
      bearing: reduceMotion ? 0 : DEFAULT_BEARING,
      duration: reduceMotion ? 0 : duration,
      curve: 1.4,
      essential: true,
    });
  }

  function regroup() {
    const map = mapRef.current?.getMap();
    if (map) setGroups(groupMarkers(map, items, selectedId));
  }

  function zoomInto(group: MarkerGroup) {
    const map = mapRef.current?.getMap();
    if (!map) return;
    map.fitBounds(itemBounds(group.items), {
      padding: overviewPadding(isDesktop),
      absolutePadding: true,
      maxZoom: CLUSTER_MAX_ZOOM + 1,
      pitch: map.getPitch(),
      bearing: map.getBearing(),
      duration: reduceMotion ? 0 : FOCUS_DURATION,
      essential: true,
    });
  }

  const onGroupInputsChange = useEffectEvent(regroup);

  useEffect(() => {
    onGroupInputsChange();
  }, [items, selectedId]);

  function handleLoad() {
    const map = mapRef.current?.getMap();
    map?.setPaintProperty("water", "fill-color", WATER_COLOR);
    map?.setPaintProperty("background", "background-color", LAND_COLOR);
    for (const id of HIDDEN_LAYERS)
      map?.setLayoutProperty(id, "visibility", "none");
    regroup();
    framedMode.current = mode;
    if (selected) focusOn(selected);
    else frameItems(ENTRANCE_DURATION);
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
  }, [mode, items]);

  const visibleGroups = groups ?? singleGroups(items);

  function markerColor(item: MapItem): string {
    if (mode === "hazard" && item.severity) return hazardColor[item.severity];
    if (item.category) return categoryColor[item.category];
    return categoryColor["sejarah-rekreasi"];
  }

  return (
    <MapGL
      ref={mapRef}
      initialViewState={initialView}
      mapStyle={OPENFREEMAP_STYLE}
      attributionControl={{ compact: true }}
      locale={locale === "id" ? idMapLocale : undefined}
      maxPitch={reduceMotion ? 0 : MAX_PITCH}
      onLoad={handleLoad}
      onMoveEnd={regroup}
      terrain={
        reduceMotion
          ? undefined
          : {
              source: TERRAIN_SOURCE_ID,
              exaggeration: TERRAIN_EXAGGERATION,
            }
      }
    >
      {isDesktop && (
        <NavigationControl
          position="bottom-right"
          showCompass={!reduceMotion}
        />
      )}
      {!reduceMotion && (
        <>
          <Source
            id={TERRAIN_SOURCE_ID}
            type="raster-dem"
            tiles={TERRAIN_TILES}
            encoding="terrarium"
            tileSize={256}
            maxzoom={15}
            attribution={TERRARIUM_ATTR}
          />
          {isDesktop && (
            <TerrainControl
              position="bottom-right"
              source={TERRAIN_SOURCE_ID}
              exaggeration={TERRAIN_EXAGGERATION}
            />
          )}
        </>
      )}

      <Source type="geojson" data={occluderData(visibleGroups)}>
        <Layer {...OCCLUDER_LAYER} />
      </Source>

      {visibleGroups.map((group) => {
        if (group.items.length > 1) {
          return (
            <Marker
              key={group.key}
              longitude={group.lng}
              latitude={group.lat}
              anchor="center"
              onClick={(e: MarkerEvent<MouseEvent>) => {
                e.originalEvent.stopPropagation();
                zoomInto(group);
              }}
            >
              <button
                type="button"
                className="flex size-11 cursor-pointer items-center justify-center"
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
        const color = markerColor(item);
        const icon =
          mode === "hazard"
            ? hazardIcon
            : item.category
              ? categoryIcon[item.category]
              : categoryIcon["sejarah-rekreasi"];
        return (
          <Marker
            key={item.id}
            longitude={item.lng}
            latitude={item.lat}
            anchor="bottom"
            style={isActive ? { zIndex: 1 } : undefined}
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
              className="group relative flex size-11 cursor-pointer items-center justify-center"
              aria-label={item.label[locale]}
            >
              <span
                aria-hidden="true"
                style={{
                  backgroundColor: color,
                  boxShadow: isActive
                    ? `0 0 0 3px var(--background), 0 0 0 8px color-mix(in oklch, ${color} 20%, transparent), 0 4px 12px rgb(0 0 0 / 0.25)`
                    : undefined,
                }}
                className={`flex size-8 items-center justify-center rounded-full text-background ring-1 ring-background transition-transform duration-150 ease-out motion-reduce:transition-none ${
                  isActive
                    ? "scale-110"
                    : "scale-75 group-hover:scale-[0.875] group-hover:ring-2"
                }`}
              >
                <HugeiconsIcon icon={icon} size={16} />
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-full mt-2 max-w-48 truncate rounded-full border border-foreground/10 bg-background px-2.5 py-1 font-sans text-[0.8125rem] font-semibold text-foreground shadow-md"
                >
                  {mode === "hazard" && item.quake
                    ? `M${item.quake.magnitude.toFixed(1)}`
                    : item.label[locale]}
                </span>
              )}
            </button>
          </Marker>
        );
      })}
    </MapGL>
  );
}

const idMapLocale: Record<string, string> = {
  "NavigationControl.ResetBearing": "Putar utara",
  "NavigationControl.ZoomIn": "Perbesar",
  "NavigationControl.ZoomOut": "Perkecil",
  "AttributionControl.ToggleAttribution": "Beralih atribusi",
  "FullscreenControl.Enter": "Layar penuh",
  "FullscreenControl.Exit": "Keluar layar penuh",
};
