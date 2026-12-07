"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useFinePointer, useReducedMotion } from "@/lib/hooks";

/**
 * A small dot and a thin ring. Over anything marked data-cursor="Label"
 * the ring opens into a lens that names the action. Over data-cursor="self"
 * it steps aside: that element draws its own pointer (the hero's lens).
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [away, setAway] = useState(false);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const root = document.documentElement;
    root.setAttribute("data-custom-cursor", "");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      setHidden(false);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      const text = labelled?.dataset.cursor;
      setAway(text === "self");
      setLabel(text && text !== "none" && text !== "self" ? text : null);
      setHover(!!t?.closest("a, button, [role='button'], label, select, summary") && !text);
    };
    const leave = () => setHidden(true);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      root.removeAttribute("data-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = label ? 92 : hover ? 54 : 34;

  return (
    <div aria-hidden="true" className="no-print">
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[85]"
        style={{ opacity: hidden || away ? 0 : 1, transition: "opacity 300ms" }}
      >
        <div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          style={{
            width: size,
            height: size,
            border: label ? "1px solid transparent" : "1px solid rgba(239,232,218,0.75)",
            background: label ? "var(--text)" : "transparent",
            mixBlendMode: label ? "normal" : "difference",
            transition:
              "width 500ms cubic-bezier(0.16,1,0.3,1), height 500ms cubic-bezier(0.16,1,0.3,1), background 300ms, border-color 300ms",
          }}
        >
          <span
            className="text-[0.75rem] font-medium tracking-[0.01em]"
            style={{
              color: "var(--bg)",
              opacity: label ? 1 : 0,
              transition: "opacity 250ms",
            }}
          >
            {label}
          </span>
        </div>
      </div>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[86] mix-blend-difference"
        style={{ opacity: hidden || away || label ? 0 : 1, transition: "opacity 200ms" }}
      >
        <div className="h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream" />
      </div>
    </div>
  );
}
