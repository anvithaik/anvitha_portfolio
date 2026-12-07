"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef } from "react";
import { registerImage } from "@/lib/gl/images";

/**
 * An image the shared WebGL canvas draws: it ripples under the cursor and
 * bends with the scroll. The <img> stays in place for layout and screen
 * readers, and shows itself wherever WebGL isn't running.
 */
export function GLImage({
  className = "",
  frameClassName = "",
  cursor,
  alt,
  ...image
}: ImageProps & { frameClassName?: string; cursor?: string }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    const img = el?.querySelector("img");
    if (!el || !img) return;
    return registerImage(el, img);
  }, []);

  return (
    <div ref={frame} data-gl-image data-cursor={cursor} className={`relative overflow-hidden ${frameClassName}`}>
      <Image {...image} alt={alt} className={`transition-opacity duration-500 ${className}`} />
    </div>
  );
}
