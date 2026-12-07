"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/scroll";

/**
 * A band of words that drifts on its own and runs with the scroll:
 * faster as you scroll, backwards when you scroll back.
 */
export function Marquee({
  items,
  className = "",
  base = 60,
}: {
  items: string[];
  className?: string;
  /** Resting speed in px per second. */
  base?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = track.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let x = 0;
        let dir = -1;
        let skew = 0;
        const setX = gsap.quickSetter(el, "x", "px");
        const setSkew = gsap.quickSetter(el, "skewX", "deg");
        const tick = (_: number, dt: number) => {
          const run = el.scrollWidth / 3;
          const v = getLenis()?.velocity ?? 0;
          if (Math.abs(v) > 0.5) dir = v > 0 ? -1 : 1;
          x += dir * (base + Math.abs(v) * 28) * (dt / 1000);
          if (x <= -run) x += run;
          if (x > 0) x -= run;
          skew += (Math.max(-8, Math.min(8, -v * 0.35)) - skew) * 0.1;
          setX(x);
          setSkew(skew);
        };
        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const run = (key: number) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={key > 0 || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-[0.35em]">{t}</span>
          <Drop />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={root} className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {[0, 1, 2].map(run)}
      </div>
    </div>
  );
}

/** A raindrop, the separator between phrases. */
function Drop() {
  return (
    <svg viewBox="0 0 20 28" className="mx-[0.25em] h-[0.42em] w-auto shrink-0 text-accent" aria-hidden="true">
      <path d="M10 1 C10 1 2 12 2 18 a8 8 0 0 0 16 0 C18 12 10 1 10 1 Z" fill="currentColor" />
    </svg>
  );
}
