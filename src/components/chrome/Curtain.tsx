"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { gsap } from "@/lib/gsap";
import { markRevealed } from "@/lib/reveal";
import { lockScroll } from "@/lib/scroll";
import { registerCurtain } from "@/lib/transition";

/** Full cover, in a 100 × 100 box stretched over the viewport. */
const FULL = "M0 0 L100 0 L100 100 L0 100 Z";
const EMPTY = "M0 0 L100 0 L100 0 L0 0 Z";

/** The falling edge: a sheet whose middle leads, like water running down glass. */
const coverPath = (b: number, sag: number) => `M0 0 L100 0 L100 ${b} Q50 ${b + sag} 0 ${b} Z`;
const uncoverPath = (t: number, sag: number) => `M0 ${t} Q50 ${t + sag} 100 ${t} L100 100 L0 100 Z`;

/**
 * A laterite curtain. On a first visit it opens the site; between pages
 * it falls over the old one and keeps falling to show the new one.
 */
export function Curtain() {
  const pathname = usePathname();
  const path = useRef<SVGPathElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [boot, setBoot] = useState(true);
  const [text, setText] = useState(profile.name);
  const covered = useRef(true);
  const lastPath = useRef(pathname);

  const uncover = (onHalf?: () => void) => {
    const p = path.current;
    if (!p) return;
    const s = { t: 0, sag: 0 };
    gsap
      .timeline({
        onComplete: () => {
          p.setAttribute("d", EMPTY);
          covered.current = false;
          lockScroll(false);
        },
      })
      .to(label.current, { autoAlpha: 0, y: -24, duration: 0.45, ease: "power2.in" }, 0)
      .to(
        s,
        {
          keyframes: { t: [0, 100], sag: [0, 22, 0], easeEach: "none" },
          duration: 1.1,
          ease: "power3.inOut",
          onUpdate: () => p.setAttribute("d", uncoverPath(s.t, s.sag)),
        },
        0.15,
      )
      .call(() => onHalf?.(), [], 0.55);
  };

  // Opening: the name, a hairline that fills, then the curtain falls away.
  useEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute("data-preloaded")) {
      path.current?.setAttribute("d", EMPTY);
      covered.current = false;
      gsap.set(label.current, { autoAlpha: 0 });
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the boot overlay is known only on the client
      setBoot(false);
      markRevealed();
      return;
    }
    lockScroll(true);
    const ready = Promise.all([
      document.fonts?.ready,
      new Promise((r) => window.setTimeout(r, 1500)),
    ]);
    const tl = gsap.timeline();
    tl.fromTo(label.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out" })
      .fromTo(bar.current, { scaleX: 0 }, { scaleX: 0.86, duration: 1.4, ease: "power2.out" }, 0.1);
    let cancelled = false;
    ready.then(() => {
      if (cancelled) return;
      gsap.to(bar.current, {
        scaleX: 1,
        duration: 0.35,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(bar.current, { autoAlpha: 0, duration: 0.3 });
          setBoot(false);
          uncover(() => {
            try {
              sessionStorage.setItem("aik-seen", "1");
            } catch {}
            root.setAttribute("data-preloaded", "");
            markRevealed();
          });
        },
      });
    });
    return () => {
      cancelled = true;
      tl.kill();
      lockScroll(false);
    };
     
  }, []);

  // Between pages.
  useEffect(() => {
    registerCurtain({
      cover: (next) =>
        new Promise<void>((resolve) => {
          const p = path.current;
          if (!p) return resolve();
          setText(next);
          lockScroll(true);
          covered.current = true;
          const s = { b: 0, sag: 0 };
          gsap
            .timeline({ onComplete: () => resolve() })
            .to(s, {
              keyframes: { b: [0, 100], sag: [0, 24, 0], easeEach: "none" },
              duration: 0.9,
              ease: "power3.inOut",
              onUpdate: () => p.setAttribute("d", coverPath(s.b, s.sag)),
            })
            .fromTo(
              label.current,
              { autoAlpha: 0, y: 30 },
              { autoAlpha: 1, y: 0, duration: 0.7, ease: "expo.out" },
              0.45,
            );
          // Never leave the page covered if the route doesn't change.
          window.setTimeout(() => {
            if (covered.current && lastPath.current === window.location.pathname) uncover();
          }, 5000);
        }),
    });
    return () => registerCurtain(null);
     
  }, []);

  // The new route has rendered under the curtain: let it fall away.
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (!covered.current || boot) return;
    const id = window.setTimeout(() => uncover(), 180);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none fixed inset-0 z-[90] ${boot ? "curtain-boot" : ""}`}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={path} d={FULL} fill="var(--laterite-lit)" />
      </svg>
      <div className="absolute inset-0 grid place-items-center px-6">
        <div className="flex flex-col items-center">
          <p
            ref={label}
            className="font-display text-center text-[clamp(3rem,9vw,8rem)] leading-none text-cream"
          >
            {text}
          </p>
          {boot && <span ref={bar} className="mt-8 block h-px w-[min(60vw,18rem)] origin-left bg-cream/70" />}
        </div>
      </div>
    </div>
  );
}
