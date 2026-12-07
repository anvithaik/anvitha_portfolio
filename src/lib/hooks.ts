"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

function mediaStore(query: string) {
  return {
    subscribe(cb: () => void) {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    get: () => window.matchMedia(query).matches,
  };
}

const reducedStore = mediaStore("(prefers-reduced-motion: reduce)");
const fineStore = mediaStore("(hover: hover) and (pointer: fine)");

/** True when the visitor asked for less motion. False on the server. */
export function useReducedMotion() {
  return useSyncExternalStore(reducedStore.subscribe, reducedStore.get, () => false);
}

/** True for a mouse or trackpad. False on touch devices and on the server. */
export function useFinePointer() {
  return useSyncExternalStore(fineStore.subscribe, fineStore.get, () => false);
}

/** Which of the given section ids sits in the middle of the viewport. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        const current = ids.find((id) => visible.get(id));
        setActive(current ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}
