import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail, MapPin } from 'lucide-react';
import { personalProfile } from '../data/portfolioData';
import { EDITORIAL_EASE } from '../data/motionConfig';
import { TextReveal } from './MotionPrimitives';

const frameModules = import.meta.glob('../assets/photoframes/ezgif-frame-*.jpg', {
  eager: true,
  import: 'default',
});

const FRAME_URLS = Object.entries(frameModules)
  .sort(([pathA], [pathB]) => {
    const numA = Number(pathA.match(/ezgif-frame-(\d+)/)?.[1] ?? 0);
    const numB = Number(pathB.match(/ezgif-frame-(\d+)/)?.[1] ?? 0);
    return numA - numB;
  })
  .map(([, url]) => url);

const TOTAL_FRAMES = FRAME_URLS.length;

export default function HeroSection() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef(0);
  const rafRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [displayFrame, setDisplayFrame] = useState(1);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  const drawFrame = useCallback((targetIndex) => {
    const canvas = canvasRef.current;
    if (!canvas || TOTAL_FRAMES === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, targetIndex));
    let img = imagesRef.current[clamped];

    // Fallback to nearest loaded frame if user scrubs ahead of progressive preload
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
        const before = imagesRef.current[clamped - offset];
        if (before && before.complete && before.naturalWidth > 0) {
          img = before;
          break;
        }
        const after = imagesRef.current[clamped + offset];
        if (after && after.complete && after.naturalWidth > 0) {
          img = after;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const isWideDesktop = rect.width >= 768 && rect.width >= rect.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(rect.width / iw, rect.height / ih);
    const dw = iw * scale;
    const dh = ih * scale;

    let drawX;
    let drawY;

    if (isWideDesktop) {
      // Desktop wide view: keep full cinematic width and shift subject cleanly rightward
      // so the left-aligned hero typography sits over clean dark studio backdrop.
      const rightShift = Math.min(rect.width * 0.17, 230);
      drawX = (rect.width - dw) * 0.5 + rightShift;
      drawY = (rect.height - dh) * 0.22;
    } else {
      // Mobile portrait view: fill height cleanly and center on Anvitha's face/upper torso.
      drawX = (rect.width - dw) * 0.5;
      drawY = (rect.height - dh) * 0.12;
    }

    ctx.fillStyle = '#060608';
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.drawImage(img, drawX, drawY, dw, dh);
  }, []);

  const scheduleDraw = useCallback(
    (index) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        drawFrame(index);
      });
    },
    [drawFrame]
  );

  // Progressive preload: frame 0 immediately, then remaining frames in small batches
  useEffect(() => {
    if (TOTAL_FRAMES === 0) return undefined;
    let cancelled = false;

    const loadSingle = (idx) =>
      new Promise((resolve) => {
        if (imagesRef.current[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (!cancelled) {
            imagesRef.current[idx] = img;
            if (idx === 0) {
              setFirstFrameReady(true);
              scheduleDraw(currentFrameRef.current);
            } else if (idx === currentFrameRef.current) {
              scheduleDraw(idx);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = FRAME_URLS[idx];
      });

    const runPreload = async () => {
      const initialIndex = shouldReduceMotion ? TOTAL_FRAMES - 1 : 0;
      currentFrameRef.current = initialIndex;
      await loadSingle(initialIndex);
      if (initialIndex !== 0) await loadSingle(0);

      if (shouldReduceMotion || cancelled) return;

      const batchSize = 8;
      for (let start = 1; start < TOTAL_FRAMES; start += batchSize) {
        if (cancelled) break;
        const batch = [];
        for (let i = start; i < Math.min(start + batchSize, TOTAL_FRAMES); i += 1) {
          batch.push(loadSingle(i));
        }
        await Promise.all(batch);
      }
    };

    runPreload();

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scheduleDraw, shouldReduceMotion]);

  // Redraw canvas cleanly on viewport resize or orientation change
  useEffect(() => {
    const handleResize = () => scheduleDraw(currentFrameRef.current);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [scheduleDraw]);

  // Scrub frames 0 -> 239 smoothly across the 220vh hero runway
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (shouldReduceMotion || TOTAL_FRAMES === 0) return;
    const nextIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(latest * (TOTAL_FRAMES - 1)))
    );
    if (nextIndex !== currentFrameRef.current) {
      currentFrameRef.current = nextIndex;
      setDisplayFrame(nextIndex + 1);
      scheduleDraw(nextIndex);
    }
  });

  const frameProgressPercent =
    TOTAL_FRAMES > 1 ? Math.round(((displayFrame - 1) / (TOTAL_FRAMES - 1)) * 100) : 100;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-[220vh] bg-[#060608]"
    >
      {/* Sticky full-bleed viewport locked for the 240-frame scroll runway */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-end md:justify-center">
        {/* Background Canvas + Instant Fallback Poster */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#060608]">
          {!firstFrameReady && (
            <img
              src={personalProfile.profileImage}
              alt=""
              className="w-full h-full object-cover object-top md:object-[62%_24%] opacity-90"
            />
          )}
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
          />

          {/* Desktop wide left-to-right scrim for crisp headline legibility */}
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#060608] via-[#060608]/85 via-35% to-transparent" />
          {/* Mobile portrait bottom-to-top scrim keeping her face clear above */}
          <div className="md:hidden absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/80 to-[#060608]/20" />
          {/* Subtle top & bottom edge polish */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#060608]/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060608] to-transparent" />
          {/* Ambient gold & violet studio glow */}
          <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#d4af37]/[0.08] blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 right-0 w-[440px] h-[440px] rounded-full bg-purple-700/[0.08] blur-[140px]" />
        </div>

        {/* Overlaid Hero Content (Left on Desktop, Bottom-Anchored on Mobile Portrait) */}
        <div className="relative z-10 max-w-7xl mx-auto w-full min-w-0 px-5 sm:px-8 lg:px-12 pb-16 pt-24 md:py-0">
          <div className="max-w-xl lg:max-w-3xl min-w-0 space-y-4 sm:space-y-6">
            {/* Small professional introduction */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.12] bg-black/45 backdrop-blur-md text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-zinc-200 max-w-full"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse shrink-0" />
              <span className="truncate">{personalProfile.greeting}</span>
            </motion.div>

            {/* Name + Large Headline + Subtitle */}
            <div className="space-y-2 sm:space-y-3 min-w-0">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
                className="font-display text-sm sm:text-lg lg:text-xl font-bold uppercase tracking-[0.24em] text-zinc-200"
              >
                {personalProfile.name}
              </motion.p>

              <h1 className="font-display text-[clamp(1.3rem,6vw,3rem)] sm:text-[clamp(2.25rem,5.4vw,3.5rem)] lg:text-[clamp(3rem,4.4vw,4rem)] font-extrabold uppercase tracking-tight leading-[1] text-white">
                <TextReveal delay={0.14}>CREATIVE</TextReveal>
                <TextReveal delay={0.24}>
                  <span className="inline-block pr-[0.06em] bg-gradient-to-r from-white via-[#f3df9b] to-[#d4af37] bg-clip-text text-transparent">
                    DEVELOPER
                  </span>
                </TextReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
                className="pt-1 font-mono text-[11px] sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#e2c07d]"
              >
                {personalProfile.heroSubtitle}
              </motion.p>
            </div>

            {/* Short professional introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: EDITORIAL_EASE }}
              className="text-sm sm:text-base lg:text-lg text-zinc-300 max-w-lg leading-relaxed"
            >
              {personalProfile.heroDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e6c767] text-[#08080a] font-semibold text-xs sm:text-sm tracking-wide shadow-[0_12px_36px_-10px_rgba(212,175,55,0.55)] hover:shadow-[0_16px_44px_-8px_rgba(212,175,55,0.75)] transition-shadow duration-300"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/20 bg-black/45 backdrop-blur-md hover:bg-white/[0.1] hover:border-[#d4af37]/60 text-zinc-100 font-medium text-xs sm:text-sm tracking-wide transition-colors duration-300"
              >
                <Mail className="w-4 h-4 text-[#d4af37]" />
                <span>Contact Me</span>
              </motion.a>
            </motion.div>

            {/* Minimal meta row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.62 }}
              className="pt-3 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1.5 text-[11px] sm:text-xs font-mono text-zinc-400 border-t border-white/[0.1] max-w-lg"
            >
              <span>{personalProfile.currentStatus}</span>
              <span className="text-zinc-600 hidden sm:inline">/</span>
              <span>MERN Intern · RISS Technologies</span>
              <span className="text-zinc-600 hidden sm:inline">/</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                {personalProfile.location}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Scroll Cue & Subtle Frame Progress Pill */}
        <div className="pointer-events-none absolute bottom-4 sm:bottom-6 inset-x-5 sm:inset-x-8 lg:inset-x-12 z-10 max-w-7xl mx-auto flex items-center justify-between gap-4">
          <a
            href="#about"
            aria-label="Scroll to explore"
            className="pointer-events-auto inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-400 hover:text-[#e2c07d] transition-colors group"
          >
            <span className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#d4af37]/60 transition-colors">
              <ArrowDown className="w-3 h-3 animate-bounce" />
            </span>
            <span>Scroll to animate</span>
          </a>

          {!shouldReduceMotion && (
            <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
              <div className="w-16 h-1 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#d4af37] transition-[width] duration-75"
                  style={{ width: `${frameProgressPercent}%` }}
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 tabular-nums">
                {String(displayFrame).padStart(3, '0')} / {String(TOTAL_FRAMES).padStart(3, '0')}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
