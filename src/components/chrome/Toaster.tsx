"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { TOAST_EVENT } from "@/lib/toast";

export function Toaster() {
  const [item, setItem] = useState<{ id: number; text: string } | null>(null);

  useEffect(() => {
    let timer = 0;
    const onToast = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      setItem({ id: Date.now(), text });
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setItem(null), 2600);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-8 z-[80] flex justify-center px-4"
    >
      <AnimatePresence mode="wait">
        {item && (
          <motion.p
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-full border border-line-strong bg-surface px-5 py-2.5 text-sm text-ink"
          >
            {item.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
