"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The top edge of the laterite ground: a swell that settles flat as it
 * scrolls into view, as water does when the rain stops.
 */
export function Shore({ className = "" }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const p = path.current;
      if (!p) return;
      const shape = (h: number) => `M0 100 L0 ${100 - h * 0.35} Q50 ${100 - h * 1.65} 100 ${100 - h * 0.35} L100 100 Z`;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const s = { h: 60 };
        p.setAttribute("d", shape(s.h));
        gsap.to(s, {
          h: 0,
          ease: "none",
          onUpdate: () => p.setAttribute("d", shape(s.h)),
          scrollTrigger: { trigger: svg.current, start: "top bottom", end: "top 25%", scrub: 0.6 },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => p.setAttribute("d", shape(0)));
      return () => mm.revert();
    },
    { scope: svg },
  );

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-full block h-[12vw] max-h-40 w-full ${className}`}
    >
      <path ref={path} d="M0 100 L0 100 Q50 100 100 100 L100 100 Z" fill="var(--laterite)" />
    </svg>
  );
}
