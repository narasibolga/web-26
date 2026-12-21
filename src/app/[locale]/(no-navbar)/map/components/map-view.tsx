"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import type { FeatureCollection } from "geojson";
import { setWorkerUrl } from "maplibre-gl";
import { useLocale } from "next-intl";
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
  NavigationControl,
  Source,
  TerrainControl,
} from "react-map-gl/maplibre";

import { useMediaQuery } from "@/hooks/use-media-query";
import { BAY_CENTER } from "@/lib/locations";

import type { MapItem, MapMode } from "../lib/hazard";
import {
  groupMarkers,
  MapMarkers,
  type MarkerGroup,
  singleGroups,
} from "./map-markers";
import { DESKTOP_QUERY } from "./map-nav-panel";
import { RESTING_ZOOM, useMapCamera } from "./use-map-camera";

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
// The tiles sit on AWS, but the credit their license asks for is to the
// elevation sources (SRTM/GMTED2010 from USGS, ETOPO1 from NOAA).
const TERRARIUM_ATTR = "Terrain data courtesy of USGS & NOAA";
const TERRAIN_EXAGGERATION = 1.5;
const MAX_PITCH = 70;
const ENTRANCE_START_BEARING = -120;
const REDUCE_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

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
  // Height of the collapsed mobile drawer covering the bottom of the map.
  bottomInset: number;
};

export function MapView({
  items,
  mode,
  selectedId,
  onSelect,
  bottomInset,
}: MapViewProps) {
  const locale = useLocale();
  const mapRef = useRef<MapRef>(null);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const [groups, setGroups] = useState<MarkerGroup[] | null>(null);

  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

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
  const initialView = {
    ...base,
    pitch: 0,
    bearing: reduceMotion ? 0 : ENTRANCE_START_BEARING,
  };

  function regroup() {
    const map = mapRef.current?.getMap();
    if (map) setGroups(groupMarkers(map, items, selectedId));
  }

  const onGroupInputsChange = useEffectEvent(regroup);

  useEffect(() => {
    onGroupInputsChange();
  }, [items, selectedId]);

  const camera = useMapCamera({
    mapRef,
    items,
    mode,
    selectedId,
    isDesktop,
    reduceMotion,
    bottomInset,
  });

  function handleLoad() {
    const map = mapRef.current?.getMap();
    map?.setPaintProperty("water", "fill-color", WATER_COLOR);
    map?.setPaintProperty("background", "background-color", LAND_COLOR);
    for (const id of HIDDEN_LAYERS)
      map?.setLayoutProperty(id, "visibility", "none");
    regroup();
    camera.onLoaded();
  }

  const visibleGroups = groups ?? singleGroups(items);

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

      <MapMarkers
        groups={visibleGroups}
        selectedId={selectedId}
        onSelect={onSelect}
        onZoomInto={camera.zoomInto}
      />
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
