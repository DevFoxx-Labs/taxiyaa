"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Sidebar collapsed/expanded preference, persisted in `localStorage`.
 *
 * Reads through `useSyncExternalStore` rather than "`useState` plus an effect
 * that copies localStorage into it". localStorage *is* an external store, so
 * this is the API built for it: the server snapshot is `false` (expanded), the
 * client snapshot is the real value, and no setState ever runs inside an
 * effect — which keeps the component pure for the React Compiler.
 *
 * The value is mirrored in a module-level variable so the toggle still works
 * when writing to localStorage throws (private mode, storage-blocking
 * extension); it just stops surviving a reload.
 */

const KEY = "taxiyaa-admin-sidebar";

const listeners = new Set<() => void>();

/** `undefined` until first read, so the initial value comes from storage. */
let current: boolean | undefined;

function read(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "collapsed";
  } catch {
    return false;
  }
}

function notify(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  // Keep two open admin tabs in step.
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      current = read();
      notify();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): boolean {
  if (current === undefined) current = read();
  return current;
}

/** The server has no localStorage, so it always renders the expanded sidebar. */
function getServerSnapshot(): boolean {
  return false;
}

export function useSidebarCollapsed(): [boolean, (next: boolean) => void] {
  const collapsed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setCollapsed = useCallback((next: boolean) => {
    current = next;
    try {
      window.localStorage.setItem(KEY, next ? "collapsed" : "expanded");
    } catch {
      // Not persisted, but the in-memory value still drives this page view.
    }
    notify();
  }, []);

  return [collapsed, setCollapsed];
}
