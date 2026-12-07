"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { signature } from "./signature-paths";

/** Pen speed, in viewBox units per second, and the pauses between strokes. */
const SPEED = 820;
const LIFT = 0.05;
/** The i-dot and the t-bar come last, after a longer pause, as a person signs. */
const LATE = signature.strokes.length - 2;
const LATE_LIFT = 0.24;

/**
 * Her first name, written by pen when the footer comes into view.
 * Each stroke is a centre line in a mask; drawing it reveals the
 * letterforms underneath. The full letterforms fade in at the end to
 * settle the ink at the blunt ends the pen line does not reach.
 */
export function Signature({ className = "" }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = root.current;
      if (!svg) return;
      const strokes = svg.querySelectorAll<SVGPathElement>("[data-stroke]");
      const settle = svg.querySelector<SVGPathElement>("[data-settle]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(strokes, { strokeDashoffset: 1, visibility: "hidden" });
        gsap.set(settle, { opacity: 0 });
        const tl = gsap.timeline({ paused: true });
        let at = 0;
        signature.strokes.forEach((s, i) => {
          if (i === LATE) at += LATE_LIFT - LIFT;
          const duration = Math.max(0.12, s.len / SPEED);
          tl.set(strokes[i], { visibility: "visible" }, at).to(
            strokes[i],
            { strokeDashoffset: 0, duration, ease: s.len > 150 ? "power1.inOut" : "sine.inOut" },
            at,
          );
          at += duration + LIFT;
        });
        tl.to(settle, { opacity: 1, duration: 0.6, ease: "power1.out" }, at - 0.1);

        ScrollTrigger.create({
          trigger: svg,
          start: "top 82%",
          refreshPriority: -1,
          onEnter: () => tl.play(),
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(strokes, { strokeDashoffset: 0, visibility: "visible" });
        gsap.set(settle, { opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      viewBox={signature.viewBox}
      role="img"
      aria-label="Anvitha, signed"
      className={`block h-auto overflow-visible text-cream ${className}`}
    >
      <defs>
        <mask id="signature-pen" maskUnits="userSpaceOnUse">
          {signature.strokes.map((s, i) => (
            <path
              key={i}
              data-stroke
              d={s.d}
              fill="none"
              stroke="#fff"
              strokeWidth={s.w}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1 1.02"
            />
          ))}
        </mask>
      </defs>
      <path d={signature.fill} fill="currentColor" mask="url(#signature-pen)" />
      <path data-settle d={signature.fill} fill="currentColor" />
    </svg>
  );
}
