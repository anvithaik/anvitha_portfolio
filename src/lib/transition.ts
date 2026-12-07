"use client";

/**
 * Page transitions: a laterite curtain falls over the page, the route
 * changes underneath it, and the curtain keeps falling to reveal the new one.
 */

export type CurtainApi = {
  cover: (label: string) => Promise<void>;
};

let curtain: CurtainApi | null = null;
let busy = false;

export function registerCurtain(api: CurtainApi | null) {
  curtain = api;
}

export function canTransition() {
  return !!curtain && !busy && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Cover the page, then navigate. The curtain lifts itself when the new route renders. */
export async function navigateWithCurtain(href: string, label: string, push: (href: string) => void) {
  if (!curtain || busy) {
    push(href);
    return;
  }
  busy = true;
  try {
    await curtain.cover(label);
  } finally {
    busy = false;
  }
  push(href);
}
