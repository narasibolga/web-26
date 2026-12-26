import { useSyncExternalStore } from "react";

const listeners = new Map<string, Set<() => void>>();
const cache = new Map<string, { raw: string | null; value: unknown }>();

function emit(key: string) {
  listeners.get(key)?.forEach((fn) => fn());
}

function subscribe(key: string, onStoreChange: () => void) {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(onStoreChange);

  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === key) onStoreChange();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    set.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

function readCached<T>(key: string, fallback: T): T {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return fallback;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;

  let value = fallback;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fallback;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
  const storedValue = useSyncExternalStore(
    (onStoreChange) => subscribe(key, onStoreChange),
    () => readCached(key, initialValue),
    () => initialValue,
  );

  function setValue(value: T | ((prev: T) => T)) {
    const current = readCached(key, initialValue);
    const next = value instanceof Function ? value(current) : value;
    try {
      const raw = JSON.stringify(next);
      window.localStorage.setItem(key, raw);
      cache.set(key, { raw, value: next });
      emit(key);
    } catch (error) {
      console.error(`useLocalStorage: failed to write "${key}"`, error);
    }
  }

  return [storedValue, setValue];
}
