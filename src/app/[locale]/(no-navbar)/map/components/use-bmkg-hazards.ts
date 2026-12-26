"use client";

import { useSyncExternalStore } from "react";

import type { Earthquake } from "@/lib/bmkg";

const STALE_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 10_000;

type HazardsSnapshot = {
  earthquakes: Earthquake[];
  isPending: boolean;
  isFetching: boolean;
  isError: boolean;
};

const INITIAL_SNAPSHOT: HazardsSnapshot = {
  earthquakes: [],
  isPending: true,
  isFetching: false,
  isError: false,
};

let snapshot: HazardsSnapshot = INITIAL_SNAPSHOT;
let fetchedAt = 0;
let inFlight: AbortController | null = null;
const subscribers = new Set<() => void>();

function notify() {
  subscribers.forEach((fn) => fn());
}

function setSnapshot(next: HazardsSnapshot) {
  snapshot = next;
  notify();
}

function loadHazards(force = false) {
  if (inFlight) return;
  if (!force && fetchedAt > 0 && Date.now() - fetchedAt < STALE_MS) return;

  const controller = new AbortController();
  inFlight = controller;
  setSnapshot({ ...snapshot, isFetching: true, isError: false });

  const signal = AbortSignal.any([
    controller.signal,
    AbortSignal.timeout(FETCH_TIMEOUT_MS),
  ]);

  fetch("/api/bmkg/hazards", { signal })
    .then((res) => {
      if (!res.ok) throw new Error(`bmkg upstream ${res.status}`);
      return res.json() as Promise<{ earthquakes: Earthquake[] }>;
    })
    .then((data) => {
      if (controller.signal.aborted) return;
      fetchedAt = Date.now();
      setSnapshot({
        earthquakes: data.earthquakes,
        isPending: false,
        isFetching: false,
        isError: false,
      });
    })
    .catch((error: unknown) => {
      if (controller.signal.aborted) return;
      console.error("useBmkgHazards:", error);
      setSnapshot({
        ...snapshot,
        isPending: false,
        isFetching: false,
        isError: true,
      });
    })
    .finally(() => {
      if (inFlight === controller) inFlight = null;
    });
}

function subscribe(onStoreChange: () => void) {
  subscribers.add(onStoreChange);
  return () => {
    subscribers.delete(onStoreChange);
  };
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return INITIAL_SNAPSHOT;
}

export function useBmkgHazards(enabled: boolean) {
  const state = useSyncExternalStore(
    (onStoreChange) => {
      const unsubscribe = subscribe(onStoreChange);
      if (enabled) loadHazards();
      return unsubscribe;
    },
    getSnapshot,
    getServerSnapshot,
  );

  return {
    ...state,
    refetch: () => loadHazards(true),
  };
}
