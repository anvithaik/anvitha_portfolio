"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";
import { setLenis } from "@/lib/scroll";

/** Drives Lenis from GSAP's ticker so ScrollTrigger and smooth scroll share one clock. */
function LenisBridge() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;
    setLenis(lenis);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", onScroll);
      setLenis(null);
    };
  }, [lenis]);

  // New route: start at the top (or at the hash), then re-measure triggers.
  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash.slice(1);
    const target = hash ? document.getElementById(hash) : null;
    if (target) lenis.scrollTo(target, { immediate: true, force: true });
    else lenis.scrollTo(0, { immediate: true, force: true });
    // Pins add their scroll length only when triggers are measured, which moves
    // everything below them: aim at the section again once that has happened.
    const reaim = () =>
      requestAnimationFrame(() => {
        if (!target?.isConnected) return;
        const y = target.getBoundingClientRect().top + window.scrollY;
        lenis.scrollTo(y, { immediate: true, force: true });
      });
    ScrollTrigger.addEventListener("refresh", reaim);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    const stop = window.setTimeout(() => ScrollTrigger.removeEventListener("refresh", reaim), 1500);
    return () => {
      window.clearTimeout(id);
      window.clearTimeout(stop);
      ScrollTrigger.removeEventListener("refresh", reaim);
    };
  }, [pathname, lenis]);

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  // Sections are built at different moments (a pin added after hydration, an
  // image that loads late), so the page can grow after triggers below it were
  // measured. Re-measure whenever the page's height really changes.
  useEffect(() => {
    let measured = document.documentElement.scrollHeight;
    let id = 0;
    const onRefresh = () => (measured = document.documentElement.scrollHeight);
    ScrollTrigger.addEventListener("refresh", onRefresh);
    const ro = new ResizeObserver(() => {
      window.clearTimeout(id);
      id = window.setTimeout(() => {
        if (Math.abs(document.documentElement.scrollHeight - measured) > 1) ScrollTrigger.refresh();
      }, 150);
    });
    ro.observe(document.body);
    return () => {
      window.clearTimeout(id);
      ro.disconnect();
      ScrollTrigger.removeEventListener("refresh", onRefresh);
    };
  }, []);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: reduced ? 1 : 0.085,
        smoothWheel: !reduced,
        wheelMultiplier: 0.95,
        anchors: true,
        // An inner scroller (console output, a long message) takes the wheel
        // only while it can still scroll that way; otherwise the page scrolls.
        allowNestedScroll: true,
      }}
    >
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}
