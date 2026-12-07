"use client";

import { useEffect, useRef } from "react";
import { startImages, stopImages } from "@/lib/gl/images";
import { useReducedMotion } from "@/lib/hooks";

/** The one canvas every WebGL image is drawn on. Off for reduced motion. */
export function GLCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    if (!startImages(ref.current)) return;
    return () => stopImages();
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
