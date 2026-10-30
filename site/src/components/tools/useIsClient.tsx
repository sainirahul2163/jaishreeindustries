"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True once running in the browser, false during server render.
 *
 * Uses useSyncExternalStore rather than an effect so that a component can
 * read window.location / localStorage in a lazy useState initialiser without
 * setting state inside an effect and without a hydration mismatch.
 */
export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

/** Placeholder with the same footprint as a tool, shown during server render. */
export function ToolSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-12" aria-hidden="true">
      <div className="lg:col-span-5 xl:col-span-4">
        <div className="h-[520px] animate-pulse rounded-xl border border-border bg-surface" />
      </div>
      <div className="lg:col-span-7 xl:col-span-8">
        <div className="h-[520px] animate-pulse rounded-xl border border-border bg-surface" />
      </div>
    </div>
  );
}
