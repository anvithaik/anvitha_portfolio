"use client";

import { type ReactNode, useRef, useState } from "react";
import * as THREE from "three";
import { ArrowUpRight } from "@/components/icons";
import { GLImage } from "@/components/gl/GLImage";
import { Kinetic } from "@/components/ui/Kinetic";
import { Lightbox } from "@/components/ui/Lightbox";
import { SocialIcons } from "@/components/ui/SocialLinks";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { journey, profile, projects } from "@/content/profile";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";
import { onRevealed } from "@/lib/reveal";
import { getLenis } from "@/lib/scroll";
import { type Chapter, chapters, F, finale, opening } from "./chapters";
import * as shapes from "./formations";
import { createStoryScene } from "./scene";

const cert = journey.find((s) => s.certificate)?.certificate;

function Extra({ kind, onCertificate }: { kind: Chapter["extra"]; onCertificate: () => void }) {
  if (kind === "certificate" && cert) {
    return (
      <button type="button" onClick={onCertificate} className="mt-8 flex items-center gap-4 text-left" aria-label="Open the internship certificate">
        <GLImage
          src={cert.src}
          alt={cert.alt}
          width={cert.width}
          height={cert.height}
          sizes="120px"
          className="block h-full w-full object-cover"
          frameClassName="h-[7.5rem] w-[5.4rem] shrink-0 rounded-[2px]"
          cursor="Open"
        />
        <span className="text-[0.9375rem] text-ink-soft">
          Internship certificate
          <span className="block text-muted">RISS Technologies, 120 hours</span>
        </span>
      </button>
    );
  }
  if (kind === "portrait") {
    return (
      <div className="mt-8 w-[min(40vw,11rem)]">
        <GLImage
          src={profile.portrait}
          alt="Portrait of Anvitha I K"
          width={576}
          height={720}
          sizes="180px"
          className="block h-auto w-full"
          frameClassName="aspect-[4/5] rounded-[2px]"
          cursor="Hello"
        />
      </div>
    );
  }
  const p = projects.find((x) => x.slug === kind);
  if (!p) return null;
  return (
    <div className="mt-8">
      <TransitionLink href={`/work/${p.slug}`} label={p.title} className="hidden lg:block" aria-label={`Read the ${p.title} case study`}>
        <GLImage
          src={p.cover.src}
          alt={p.cover.alt}
          width={p.cover.width}
          height={p.cover.height}
          sizes="(min-width: 1024px) 34vw, 90vw"
          className="block h-full w-full object-cover"
          frameClassName="aspect-[16/10] w-full rounded-[3px] bg-surface"
          cursor="View"
        />
      </TransitionLink>
      {p.cover.placeholder && <p className="caption mt-2 hidden lg:block">Placeholder image. Screenshots are coming soon.</p>}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-6">
        <TransitionLink
          href={`/work/${p.slug}`}
          label={p.title}
          className="inline-flex h-11 items-center rounded-full bg-cream px-5 text-[0.9375rem] text-forest transition-colors duration-300 hover:bg-accent"
        >
          Read the case study
        </TransitionLink>
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5 text-[0.9375rem] text-ink">
            Source on GitHub
            <ArrowUpRight size={13} />
          </a>
        )}
      </div>
    </div>
  );
}

function ChapterSection({
  chapter,
  index,
  total,
  onCertificate,
}: {
  chapter: Chapter;
  index: number;
  total: number;
  onCertificate: () => void;
}) {
  const right = chapter.side === "right";
  return (
    <section
      id={chapter.id}
      data-chapter
      aria-labelledby={`${chapter.id}-title`}
      className="relative min-h-[185svh]"
    >
      <div className="sticky top-0 flex min-h-svh items-end px-5 pb-12 pt-28 sm:px-8 lg:items-center lg:px-12 lg:pb-0">
        <div className={`mx-auto flex w-full max-w-[1440px] ${right ? "lg:justify-end" : ""}`}>
          <div data-words className="w-full max-w-[34rem] lg:w-[min(40vw,34rem)]">
            <p className="flex items-baseline gap-4 text-[0.9375rem]">
              <span className="numerals text-muted">
                {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <span style={{ color: chapter.color }}>{chapter.kicker}</span>
            </p>
            <Kinetic
              id={`${chapter.id}-title`}
              start="top 96%"
              className="mt-4 font-display text-[clamp(2.75rem,5.4vw,5.75rem)] leading-[0.95] text-ink"
              lang={chapter.titleLang}
            >
              {chapter.title}
            </Kinetic>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-[1.65] text-ink-soft md:text-[1.125rem]">
              {chapter.body.map((b) => (
                <p key={b}>{b}</p>
              ))}
            </div>
            {chapter.extra && <Extra kind={chapter.extra} onCertificate={onCertificate} />}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The home page as one story. A single cloud of particles stays on screen
 * the whole way down; each chapter that scrolls in pours it into a new shape.
 */
export function Story({ interlude }: { interlude?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [now, setNow] = useState(-1);
  const [certOpen, setCertOpen] = useState(false);
  const [inStory, setInStory] = useState(true);
  const all = [...chapters, finale];

  useGSAP(
    (_, contextSafe) => {
      const cv = canvas.current;
      const el = root.current;
      if (!cv || !el || !contextSafe) return;
      let alive = true;
      let cleanup = () => {};
      const rise = hero.current!.querySelectorAll("[data-rise]");
      if (!reduced) gsap.set(rise, { autoAlpha: 0, y: 18 });

      const family = getComputedStyle(document.body).getPropertyValue("--font-anek").trim() || "Anek Malayalam, sans-serif";
      Promise.all([
        document.fonts.load(`800 200px ${family}`, "Anvitha C++ Java"),
        document.fonts.load(`800 200px ${family}`, profile.nameMl),
      ]).then(
        contextSafe(() => {
          if (!alive) return;
          const small = window.innerWidth < 768;
          const count = small ? 14000 : 26000;
          const scene = createStoryScene(cv, count, { reduced });
          if (!scene) {
            gsap.set(rise, { autoAlpha: 1, y: 0 });
            return;
          }
          const vw = scene.viewWidth();
          const nameW = Math.min(vw * (small ? 0.86 : 0.8), 9.5);
          const list: shapes.Formation[] = [];
          list[F.rain] = shapes.rain(count, vw);
          list[F.name] = shapes.text(count, 11, profile.firstName, family, nameW);
          list[F.drop] = shapes.drop(count);
          list[F.leaf] = shapes.leaf(count);
          list[F.code] = shapes.text(count, 14, "C  C++  Java", family, Math.min(vw * (small ? 0.8 : 0.46), 5.6));
          list[F.river] = shapes.river(count);
          list[F.network] = shapes.network(count);
          list[F.table] = shapes.table(count);
          list[F.neural] = shapes.neural(count);
          list[F.ml] = shapes.text(count, 19, profile.nameMl, family, Math.min(vw * (small ? 0.8 : 0.42), 6));
          scene.setFormations(list);

          // ---------- Where the story is ----------
          const stops = [opening, ...all];
          const sections = gsap.utils.toArray<HTMLElement>("[data-chapter]", el);
          let triggers: ScrollTrigger[] = [];
          const intro = { v: reduced ? 1 : 0 };
          const bgA = new THREE.Color();
          const bgB = new THREE.Color();
          const cA = new THREE.Color();
          const cB = new THREE.Color();
          const bg = new THREE.Color();
          let shown = -2;

          const place = (s: (typeof stops)[number]): [number, number] => {
            if (!small) return s.offset;
            // On a phone the shape floats in the upper half, above the words.
            return [0, s === opening ? 0.06 : 0.25];
          };

          function compute() {
            let stage = 0;
            let mix = intro.v;
            for (let i = triggers.length - 1; i >= 0; i--) {
              const p = triggers[i].progress;
              if (p > 0) {
                stage = i + 1;
                mix = reduced ? (p > 0.5 ? 1 : 0) : p;
                break;
              }
            }
            const b = stops[stage];
            const a = stage === 0 ? opening : stops[stage - 1];
            const e = mix * mix * (3 - 2 * mix);
            const pa = place(a);
            const pb = place(b);
            bgA.set(a.bg);
            bgB.set(b.bg);
            bg.lerpColors(bgA, bgB, e);
            cA.set(stage === 0 ? "#cfe3dc" : a.color);
            cB.set(b.color);
            document.documentElement.style.setProperty("--story-bg", `#${bg.getHexString()}`);
            scene!.update({
              from: stage === 0 ? F.rain : a.formation,
              to: b.formation,
              mix,
              offset: [pa[0] + (pb[0] - pa[0]) * e, pa[1] + (pb[1] - pa[1]) * e],
              turn: a.turn + (b.turn - a.turn) * e,
              scale: (a.scale + (b.scale - a.scale) * e) * (small ? 0.84 : 1),
              bg,
              colorFrom: cA,
              colorTo: cB,
              rainFrom: stage === 0 ? 1 : 0,
              rainTo: 0,
            });
            const label = mix > 0.55 ? stage : stage - 1;
            if (label !== shown) {
              shown = label;
              setNow(label);
            }
          }
          triggers = sections.map((s) =>
            ScrollTrigger.create({
              trigger: s,
              start: "top bottom",
              end: "top 15%",
              onUpdate: compute,
            }),
          );
          ScrollTrigger.addEventListener("refresh", compute);
          compute();

          // ---------- Life ----------
          const io = new IntersectionObserver(([e]) => {
            setInStory(e.isIntersecting);
            if (e.isIntersecting) scene.start();
            else scene.stop();
          });
          io.observe(el);
          const onMove = (e: PointerEvent) =>
            scene.pointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
          window.addEventListener("pointermove", onMove, { passive: true });
          const onScroll = () => scene.stir((getLenis()?.velocity ?? 0) * 0.03);
          const lenis = getLenis();
          lenis?.on("scroll", onScroll);
          const onResize = () => {
            scene.resize();
            compute();
          };
          window.addEventListener("resize", onResize);

          // The rain gathers into her name once the page is open.
          let unsub = () => {};
          if (reduced) {
            gsap.set(rise, { autoAlpha: 1, y: 0 });
          } else {
            unsub = onRevealed(
              contextSafe(() => {
                gsap
                  .timeline()
                  .to(intro, { v: 1, duration: 3.2, ease: "power2.inOut", onUpdate: compute }, 0.1)
                  .to(rise, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08, ease: "expo.out" }, 1.6);
              }),
            );
          }

          // Words leave by drifting up and fading, as the next chapter pours in.
          if (!reduced) {
            sections.forEach((s) => {
              gsap.to(s.querySelector("[data-words]"), {
                autoAlpha: 0,
                y: -60,
                ease: "none",
                scrollTrigger: { trigger: s, start: "bottom 85%", end: "bottom 35%", scrub: true },
              });
            });
            gsap.to(hero.current, {
              autoAlpha: 0,
              y: -80,
              ease: "none",
              scrollTrigger: { trigger: hero.current, start: "top top", end: "bottom 30%", scrub: true },
            });
          }

          cleanup = () => {
            io.disconnect();
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("resize", onResize);
            lenis?.off("scroll", onScroll);
            ScrollTrigger.removeEventListener("refresh", compute);
            triggers.forEach((t) => t.kill());
            unsub();
            scene.destroy();
          };
        }),
      );

      return () => {
        alive = false;
        cleanup();
      };
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  const current = now >= 1 ? all[now - 1] : null;

  return (
    <div ref={root} className="relative">
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />

      {/* Opening: the rain becomes her name, drawn by the particles behind. */}
      <section id="top" aria-labelledby="hero-name" className="relative min-h-[130svh]">
        <div ref={hero} className="sticky top-0 flex min-h-svh flex-col px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pb-10">
          <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
            <div className="flex items-baseline justify-between gap-6">
              <h1 id="hero-name" data-rise className="text-[1rem] leading-snug text-ink md:text-[1.0625rem]">
                {profile.name}
                <span className="text-muted">, full-stack developer in {profile.city}, Kerala</span>
              </h1>
              <p data-rise lang="ml" className="text-[1.125rem] leading-none text-accent">
                {profile.nameMl}
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
              <p data-rise className="max-w-[40ch] text-[1.0625rem] leading-[1.55] text-ink-soft md:col-span-5">
                {profile.intro}
              </p>
              <p data-rise className="max-w-[26ch] text-[1.0625rem] leading-snug text-ink md:col-span-4">
                {profile.seeking}
              </p>
              <div data-rise className="flex items-center justify-between gap-6 md:col-span-3 md:flex-col md:items-end">
                <SocialIcons />
                <p className="text-[0.9375rem] text-muted">Scroll to follow the story</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {chapters.map((c, i) => (
        <ChapterSection key={c.id} chapter={c} index={i + 1} total={all.length} onCertificate={() => setCertOpen(true)} />
      ))}

      {interlude}

      <ChapterSection chapter={finale} index={all.length} total={all.length} onCertificate={() => setCertOpen(true)} />

      {/* Where you are in the story. */}
      <p
        aria-hidden="true"
        className="no-print pointer-events-none fixed bottom-6 left-5 z-20 hidden text-[0.875rem] text-muted transition-opacity duration-500 sm:left-8 md:block lg:left-12"
        style={{ opacity: current && inStory ? 1 : 0 }}
      >
        <span className="numerals text-ink">{String(Math.max(now, 1)).padStart(2, "0")}</span>
        <span className="mx-2">/</span>
        <span className="numerals">{String(all.length).padStart(2, "0")}</span>
        <span className="ml-4">{current?.label}</span>
      </p>

      {cert && (
        <Lightbox
          open={certOpen}
          onClose={() => setCertOpen(false)}
          src={cert.src}
          alt={cert.alt}
          width={cert.width}
          height={cert.height}
          caption="Internship certificate, RISS Technologies, Kannur"
        />
      )}
    </div>
  );
}
