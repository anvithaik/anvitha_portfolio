"use client";

import { type ElementType, useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/**
 * A heading whose letters rise into place, line by line, as it scrolls
 * into view. The text itself is ordinary, so it reads the same without motion.
 */
export function Kinetic({
  as: Tag = "h2",
  children,
  className = "",
  id,
  delay = 0,
  start = "top 85%",
  lang,
}: {
  as?: ElementType;
  children: string;
  className?: string;
  id?: string;
  delay?: number;
  start?: string;
  lang?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let split: SplitText | undefined;
        let tl: gsap.core.Timeline | undefined;
        let gone = false;
        document.fonts.ready.then(() => {
          if (gone || !el.isConnected) return;
          // Scripts with conjuncts (Malayalam) must not be cut inside a word.
          const byWord = !!lang && lang !== "en";
          split = SplitText.create(el, {
            type: byWord ? "lines,words" : "lines,words,chars",
            mask: "lines",
            linesClass: "split-line",
            aria: "auto",
          });
          // Plays once. Not `once: true`: a self-removing trigger can vanish in the
          // middle of another trigger's refresh and break it.
          tl = gsap.timeline({ delay, scrollTrigger: { trigger: el, start, toggleActions: "play none none none" } });
          tl.from(byWord ? split.words : split.chars, {
            yPercent: 110,
            rotate: 4,
            duration: 1.3,
            stagger: byWord ? 0.08 : 0.022,
            ease: "expo.out",
          })
            // The letters land condensed and open out to their full width.
            .fromTo(el, { "--wdth": 75 }, { "--wdth": 112, duration: 1.8, ease: "expo.out" }, 0);
        });
        // Made after a promise, outside the context, so cleaned up by hand.
        return () => {
          gone = true;
          tl?.scrollTrigger?.kill();
          tl?.kill();
          split?.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} lang={lang} className={className}>
      {children}
    </Tag>
  );
}
