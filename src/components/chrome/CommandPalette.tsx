"use client";

import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  Download,
  GitHubMark,
  LinkedInMark,
  Mail,
  Search,
} from "@/components/icons";
import { contact, projects, sections } from "@/content/profile";
import { lockScroll, scrollToSection } from "@/lib/scroll";
import { copyText } from "@/lib/toast";
import { navigateWithCurtain } from "@/lib/transition";

export const PALETTE_EVENT = "aik:palette";

export function openPalette() {
  window.dispatchEvent(new Event(PALETTE_EVENT));
}

function Item({
  children,
  onSelect,
  icon,
  hint,
  value,
}: {
  children: React.ReactNode;
  onSelect: () => void;
  icon: React.ReactNode;
  hint?: string;
  value: string;
}) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="group flex cursor-pointer items-center gap-3 rounded-[3px] px-4 py-2.5 text-[0.9375rem] text-ink-soft transition-colors"
    >
      <span className="text-muted group-data-[selected=true]:text-accent">{icon}</span>
      <span className="flex-1">{children}</span>
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </Command.Item>
  );
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement | null;
      lockScroll(true);
    } else {
      lockScroll(false);
      lastFocus.current?.focus?.();
    }
  }, [open]);

  const run = (fn: () => void) => {
    setOpen(false);
    window.setTimeout(fn, 60);
  };

  const goSection = (id: string) =>
    run(() => {
      if (pathname === "/" && scrollToSection(id)) return;
      const label = sections.find((x) => x.id === id)?.label ?? "Home";
      navigateWithCurtain(id === "top" ? "/" : `/#${id}`, label, (h) => router.push(h));
    });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <div className="absolute inset-0 bg-forest/80" onClick={close} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="relative w-full max-w-[560px] overflow-hidden rounded-[6px] border border-line-strong bg-surface text-ink"
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            data-cursor="none"
            data-lenis-prevent
          >
            <Command label="Command menu" loop>
              <div className="flex items-center gap-3 border-b border-line px-4">
                <Search size={17} className="text-muted" />
                <Command.Input
                  autoFocus
                  placeholder="Type a command or search"
                  className="h-14 w-full bg-transparent text-[1rem] text-ink outline-none placeholder:text-muted"
                />
                <kbd className="rounded-[3px] border border-line px-1.5 py-0.5 text-[0.6875rem] text-muted">
                  Esc
                </kbd>
              </div>
              <Command.List className="max-h-[min(60vh,440px)] overflow-y-auto overscroll-contain py-2">
                <Command.Empty className="px-4 py-8 text-center text-sm text-muted">
                  No matches. Try “work”, “email” or “résumé”.
                </Command.Empty>

                <Command.Group heading="Go to">
                  <Item value="go top home start" icon={<ArrowRight size={16} />} onSelect={() => goSection("top")}>
                    Top of the page
                  </Item>
                  {sections.map((s) => (
                    <Item
                      key={s.id}
                      value={`go ${s.label}`}
                      icon={<ArrowRight size={16} />}
                      onSelect={() => goSection(s.id)}
                    >
                      {s.label}
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Projects">
                  {projects.map((p) => (
                    <Item
                      key={p.slug}
                      value={`project ${p.title} ${p.kind}`}
                      icon={<ArrowRight size={16} />}
                      hint={p.status}
                      onSelect={() => run(() => navigateWithCurtain(`/work/${p.slug}`, p.title, (h) => router.push(h)))}
                    >
                      {p.title}
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Actions">
                  <Item
                    value="copy email address"
                    icon={<Copy size={16} />}
                    hint={contact.email}
                    onSelect={() => run(() => copyText(contact.email, "Email address copied"))}
                  >
                    Copy email address
                  </Item>
                  <Item
                    value="download resume cv pdf"
                    icon={<Download size={16} />}
                    hint="PDF"
                    onSelect={() =>
                      run(() => {
                        const a = document.createElement("a");
                        a.href = contact.resume;
                        a.download = "Anvitha_IK_Resume.pdf";
                        a.click();
                      })
                    }
                  >
                    Download résumé
                  </Item>
                </Command.Group>

                <Command.Group heading="Elsewhere">
                  <Item
                    value="github source code"
                    icon={<GitHubMark size={15} />}
                    hint={contact.githubHandle}
                    onSelect={() => run(() => window.open(contact.github, "_blank", "noopener"))}
                  >
                    GitHub
                  </Item>
                  <Item
                    value="linkedin profile"
                    icon={<LinkedInMark size={14} />}
                    hint={contact.linkedinHandle}
                    onSelect={() => run(() => window.open(contact.linkedin, "_blank", "noopener"))}
                  >
                    LinkedIn
                  </Item>
                  <Item
                    value="email write mail"
                    icon={<Mail size={16} />}
                    onSelect={() => run(() => (window.location.href = `mailto:${contact.email}`))}
                  >
                    Write an email
                  </Item>
                  <Item
                    value="resume page view"
                    icon={<ArrowUpRight size={16} />}
                    onSelect={() => run(() => window.open("/resume", "_blank", "noopener"))}
                  >
                    View the résumé page
                  </Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
