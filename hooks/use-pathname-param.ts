"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

const emptySubscribe = () => () => {};

/**
 * Extracts the first path segment after any matching prefix from `usePathname()`.
 * Returns `null` on the server and during initial hydration so static shell
 * pages rewritten via `next.config.ts` never trigger hydration mismatches.
 */
export function usePathnameParam(prefixes: string | string[]): {
  param: string | null;
  isHydrated: boolean;
} {
  const pathname = usePathname();
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!isHydrated) {
    return { param: null, isHydrated: false };
  }

  const prefixList = Array.isArray(prefixes) ? prefixes : [prefixes];
  for (const prefix of prefixList) {
    if (pathname.startsWith(prefix)) {
      const rest = pathname.slice(prefix.length);
      const segment = rest.split("/")[0];
      if (segment) {
        try {
          return { param: decodeURIComponent(segment), isHydrated: true };
        } catch {
          return { param: segment, isHydrated: true };
        }
      }
    }
  }

  return { param: null, isHydrated: true };
}
