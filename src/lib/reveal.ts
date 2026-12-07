"use client";

/**
 * The preloader opens the page once per session. Components that
 * choreograph their entrance with it wait for this signal.
 */
const EVENT = "aik:revealed";

export function markRevealed() {
  document.documentElement.setAttribute("data-revealed", "");
  window.dispatchEvent(new Event(EVENT));
}

export function onRevealed(cb: () => void) {
  if (document.documentElement.hasAttribute("data-revealed")) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(EVENT, handler, { once: true });
  return () => window.removeEventListener(EVENT, handler);
}
