"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Close } from "@/components/icons";
import { lockScroll } from "@/lib/scroll";

export function Lightbox({
  open,
  onClose,
  src,
  alt,
  width,
  height,
  caption,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      prev?.focus?.();
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[96] flex flex-col items-center justify-center gap-4 bg-forest/92 p-5 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-[rgba(239,232,218,.24)] text-cream transition-colors hover:border-[#e07a52]"
            aria-label="Close"
          >
            <Close size={18} />
          </button>
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[82vh] w-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="90vw"
              className="h-auto max-h-[82vh] w-auto rounded-[2px] object-contain"
            />
          </motion.div>
          {caption && <p className="text-[0.8125rem] text-[#8c9a88]">{caption}</p>}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
