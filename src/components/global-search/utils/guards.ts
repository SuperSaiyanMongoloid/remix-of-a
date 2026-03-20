import type { GlobalSearchItem, GlobalSearchResolver } from "../types";

export function isPromiseResolver<T>(
  resolver: GlobalSearchResolver<T>
): resolver is () => Promise<T[]> {
  return typeof resolver === "function";
}

export function isStaticResolver<T>(
  resolver: GlobalSearchResolver<T>
): resolver is T[] {
  return Array.isArray(resolver);
}

export function isFunctionResolver<T>(
  resolver: GlobalSearchResolver<T>
): resolver is (() => T[]) | (() => Promise<T[]>) {
  return typeof resolver === "function";
}

export function isGlobalSearchItem(item: unknown): item is GlobalSearchItem {
  return (
    typeof item === "object" &&
    item !== null &&
    "id" in item &&
    "label" in item
  );
}
