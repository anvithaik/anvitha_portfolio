"use client";

import type Lenis from "lenis";

let instance: Lenis | null = null;
let pendingLock = false;

export function setLenis(l: Lenis | null) {
  instance = l;
  if (l && pendingLock) l.stop();
}

export function getLenis() {
  return instance;
}

/** Smooth-scroll to a section on the home page. Returns false if it isn't on this page. */
export function scrollToSection(id: string) {
  const el = id === "top" ? document.body : document.getElementById(id);
  if (!el) return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (instance) {
    instance.scrollTo(id === "top" ? 0 : el, {
      offset: 0,
      duration: reduced ? 0 : 1.6,
      immediate: reduced,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  if (window.location.pathname === "/") {
    history.replaceState(null, "", id === "top" ? "/" : `/#${id}`);
  }
  return true;
}

export function lockScroll(locked: boolean) {
  pendingLock = locked;
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
