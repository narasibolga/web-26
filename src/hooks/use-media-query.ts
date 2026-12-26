"use client";

import { useSyncExternalStore } from "react";

export function useMediaQuery(query: string): boolean;
export function useMediaQuery<T>(query: string, serverSnapshot: T): boolean | T;
export function useMediaQuery<T = boolean>(
  query: string,
  serverSnapshot: T = false as T,
): boolean | T {
  return useSyncExternalStore<boolean | T>(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => serverSnapshot,
  );
}
