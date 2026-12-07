"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ArrowDown } from "@/components/icons";
import { Shore } from "@/components/ui/Shore";
import { contact, profile } from "@/content/profile";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToSection } from "@/lib/scroll";
import { Signature } from "./footer/Signature";

/** The page closes on the red earth: a sign-off, her signature, the line it sits on. */
export function Footer() {
  const root = useRef<HTMLElement>(null);
  const rule = useRef<HTMLDivElement>(null);
  // On the home page the contact section already rises out of the water.
  const home = usePathname() === "/";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(rule.current, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: rule.current, start: "top 92%", toggleActions: "play none none none", refreshPriority: -1 },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <footer ref={root} className={`relative bg-laterite text-cream ${home ? "" : "mt-24 md:mt-36"}`}>
      {!home && <Shore />}
      <div className="mx-auto max-w-[1440px] px-5 pb-8 pt-16 sm:px-8 md:pt-20 lg:px-12">
        <div className={home ? "border-t border-cream/25 pt-16 md:pt-20" : ""}>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[26ch] font-display text-[clamp(1.75rem,3vw,2.625rem)] leading-[1.15] tracking-[-0.015em]">
              Thanks for reading this far. If you have a role in mind, I’d like to hear about it.
            </p>
            <a href={`mailto:${contact.email}`} className="link-draw self-start text-[1.0625rem] md:self-auto">
              {contact.email}
            </a>
          </div>

          <Signature className="-mb-[1.5%] mt-12 w-[min(100%,58rem)] md:mt-16" />
          <div ref={rule} className="h-px bg-cream/60" />
          <div className="mt-3 flex items-baseline justify-between gap-6 text-[0.9375rem]">
            <p>
              {profile.name}
              <span lang="ml" className="ml-3 text-on-laterite-soft">
                {profile.nameMl}
              </span>
            </p>
            <p className="text-on-laterite-soft">{profile.location}</p>
          </div>

          <div className="mt-20 flex flex-col gap-4 text-[0.875rem] text-on-laterite-soft md:mt-28 md:flex-row md:items-center md:justify-between">
            <p>© 2026 {profile.name}. Designed and built in Kannur with Next.js, WebGL and GSAP.</p>
            <Link
              href="/#top"
              onClick={(e) => {
                if (scrollToSection("top")) e.preventDefault();
              }}
              className="flex items-center gap-1.5 self-start hover:text-cream md:self-auto"
            >
              <ArrowDown size={13} className="rotate-180" />
              Back to top
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
