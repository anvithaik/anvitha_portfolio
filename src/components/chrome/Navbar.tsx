"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Close, Menu } from "@/components/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { contact, profile, sections } from "@/content/profile";
import { useActiveSection } from "@/lib/hooks";
import { lockScroll, scrollToSection } from "@/lib/scroll";
import { navigateWithCurtain } from "@/lib/transition";
import { openPalette } from "./CommandPalette";

const ids = sections.map((s) => s.id);

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === "/";
  const active = useActiveSection(ids);
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- platform is only known on the client
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    if (menu) return;
    setHidden(y > 160 && y > prev + 2 ? true : y < prev - 2 ? false : hidden);
  });

  useEffect(() => {
    lockScroll(menu);
  }, [menu]);

  const go = (id: string) => (e: React.MouseEvent) => {
    setMenu(false);
    if (onHome) {
      e.preventDefault();
      scrollToSection(id);
    } else {
      e.preventDefault();
      const label = sections.find((s) => s.id === id)?.label ?? "Home";
      navigateWithCurtain(`/#${id}`, label, (h) => router.push(h));
    }
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="transition-[background-color,border-color] duration-500"
          style={{
            backgroundColor: solid ? "var(--bg)" : "transparent",
            borderBottom: `1px solid ${solid ? "var(--line)" : "transparent"}`,
          }}
        >
          <nav
            aria-label="Main"
            className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
          >
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (onHome) scrollToSection("top");
                else navigateWithCurtain("/", "Home", (h) => router.push(h));
              }}
              className="font-display text-[1.375rem] leading-none text-ink"
            >
              {profile.name}
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              <ul className="flex items-center">
                {sections.map((s) => {
                  const isActive = onHome && active === s.id;
                  return (
                    <li key={s.id}>
                      <a
                        href={`/#${s.id}`}
                        onClick={go(s.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative block px-3.5 py-2 text-[0.875rem] transition-colors duration-300 ${
                          isActive ? "text-ink" : "text-muted hover:text-ink"
                        }`}
                      >
                        {s.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-mark"
                            className="absolute inset-x-3.5 bottom-1 h-px bg-accent"
                            transition={{ type: "spring", stiffness: 380, damping: 34 }}
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <span className="mx-3 h-4 w-px bg-line" aria-hidden="true" />

              <button
                type="button"
                onClick={openPalette}
                className="flex h-8 items-center gap-1.5 rounded-[4px] border border-line px-2 text-[0.6875rem] text-muted transition-colors hover:border-line-strong hover:text-ink"
                aria-label="Open command menu"
              >
                <span>{isMac ? "⌘" : "Ctrl"}</span>
                <span>K</span>
              </button>
              <Magnetic className="ml-2" strength={0.3}>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-4 text-[0.8125rem] text-ink transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-forest"
                >
                  Email me
                  <ArrowUpRight size={14} />
                </a>
              </Magnetic>
            </div>

            <div className="flex items-center gap-1 md:hidden">
              <button
                type="button"
                onClick={() => setMenu((m) => !m)}
                aria-expanded={menu}
                aria-controls="mobile-menu"
                aria-label={menu ? "Close menu" : "Open menu"}
                className="grid h-10 w-10 place-items-center text-ink"
              >
                {menu ? <Close size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-bg px-5 pb-8 pt-24 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={`/#${s.id}`}
                    onClick={go(s.id)}
                    className="block py-1 font-display text-[3.25rem] leading-[1.05] tracking-[-0.02em] text-ink"
                  >
                    {s.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-ink-soft">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={contact.resume} download>
                Résumé
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
