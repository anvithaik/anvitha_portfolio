import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Mail, MapPin } from 'lucide-react';
import { personalProfile } from '../data/portfolioData';
import { EDITORIAL_EASE } from '../data/motionConfig';
import { PortraitZoomFrame, TextReveal } from './MotionPrimitives';

export default function HeroSection() {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (shouldReduceMotion) {
      videoEl.pause();
      return;
    }

    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [shouldReduceMotion]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax depth on scroll
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-24 flex flex-col justify-center overflow-hidden bg-[#060608] bg-editorial-grid"
    >
      {/* Subtle studio lighting ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#d4af37]/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-purple-700/[0.08] blur-[140px]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT SIDE */}
          <div className="lg:col-span-7 space-y-7">
            {/* Small professional introduction */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-300"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
              <span>{personalProfile.greeting}</span>
            </motion.div>

            {/* Name + Large Headline + Subtitle */}
            <div className="space-y-3">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
                className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.26em] text-zinc-300"
              >
                {personalProfile.name}
              </motion.p>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-extrabold uppercase tracking-tight leading-[0.98] text-white">
                <TextReveal delay={0.14}>CREATIVE</TextReveal>
                <TextReveal delay={0.24}>
                  <span className="bg-gradient-to-r from-white via-[#f3df9b] to-[#d4af37] bg-clip-text text-transparent">
                    DEVELOPER
                  </span>
                </TextReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
                className="pt-2 font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#e2c07d]"
              >
                {personalProfile.heroSubtitle}
              </motion.p>
            </div>

            {/* Short professional introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: EDITORIAL_EASE }}
              className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed"
            >
              {personalProfile.heroDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e6c767] text-[#08080a] font-semibold text-sm tracking-wide shadow-[0_12px_36px_-10px_rgba(212,175,55,0.55)] hover:shadow-[0_16px_44px_-8px_rgba(212,175,55,0.75)] transition-shadow duration-300"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] hover:border-[#d4af37]/50 text-zinc-100 font-medium text-sm tracking-wide transition-colors duration-300"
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
              className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-zinc-500 border-t border-white/[0.07] max-w-xl"
            >
              <span>{personalProfile.currentStatus}</span>
              <span className="text-zinc-700">/</span>
              <span>MERN Intern · RISS Technologies</span>
              <span className="text-zinc-700">/</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                {personalProfile.location}
              </span>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Studio Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: portraitY, scale: portraitScale }}
              className="relative w-full max-w-[430px]"
            >
              {/* Soft studio rim lighting behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#d4af37]/20 via-purple-600/10 to-transparent blur-2xl opacity-80"
              />

              <div className="relative rounded-[28px] border border-white/[0.1] bg-[#0c0c10] p-2.5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[4/5] rounded-[22px] overflow-hidden bg-[#121216]">
                  <PortraitZoomFrame
                    entranceMode="mount"
                    hoverScaleTarget={1.08}
                    parallaxRange={10}
                    className="w-full h-full"
                  >
                    <video
                      ref={videoRef}
                      src={personalProfile.profileVideo}
                      poster={personalProfile.profileImage}
                      autoPlay={!shouldReduceMotion}
                      loop
                      muted
                      playsInline
                      preload="auto"
                      aria-label="Anvitha I K cinematic studio portrait video"
                      className="w-full h-full object-cover object-top portrait-vignette"
                    />
                  </PortraitZoomFrame>

                  {/* Subtle bottom gradient for seamless charcoal integration */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080b] via-transparent to-black/15"
                  />

                  {/* Editorial corner tag */}
                  <div className="pointer-events-none absolute top-4 left-4 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-200">
                    Portfolio · 2026
                  </div>

                  {/* Subtle bottom caption */}
                  <div className="pointer-events-none absolute bottom-4 inset-x-4 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-zinc-300 uppercase tracking-wider">
                      {personalProfile.name}
                    </span>
                    <span className="text-[#e2c07d]">Kannur Univ.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-14 sm:mt-20 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-500 hover:text-[#e2c07d] transition-colors group"
          >
            <span>Scroll</span>
            <span className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center group-hover:border-[#d4af37]/60 transition-colors">
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
