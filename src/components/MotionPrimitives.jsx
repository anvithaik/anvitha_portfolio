import { useCallback, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../data/motionConfig';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#d4af37] via-[#f2d680] to-[#9333ea]/80 z-[60] pointer-events-none"
    />
  );
}

export function Reveal({ children, className = '', delay = 0, y = 26 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({ children, className = '', stagger = 0.08, delay = 0.04 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : stagger,
            delayChildren: shouldReduceMotion ? 0 : delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', y = 22 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={`block overflow-hidden pr-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={shouldReduceMotion ? { opacity: 0 } : { y: '105%', opacity: 0 }}
        animate={shouldReduceMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Reveal className={`space-y-3 ${className}`}>
      <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#d4af37]">
        <motion.span
          initial={shouldReduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
          style={{ originX: 0 }}
          className="w-7 h-px bg-[#d4af37]/70"
        />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-[clamp(1.25rem,4.5vw,2.625rem)] font-bold uppercase tracking-tight text-white leading-[1.12] break-words">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

/**
 * Interactive portrait container providing a cinematic entrance zoom-in,
 * smooth cursor-hover scale (1.07), and subtle mouse parallax without distortion.
 */
export function PortraitZoomFrame({
  children,
  className = '',
  hoverScaleTarget = 1.07,
  parallaxRange = 10,
  entranceMode = 'mount',
}) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawScale = useMotionValue(1);

  const springConfig = { stiffness: 150, damping: 24, mass: 0.65 };
  const scaleSpringConfig = { stiffness: 170, damping: 26, mass: 0.7 };

  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const scale = useSpring(rawScale, scaleSpringConfig);

  const handleMouseMove = useCallback(
    (e) => {
      if (shouldReduceMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(nx * -parallaxRange * 2);
      rawY.set(ny * -parallaxRange * 2);
    },
    [parallaxRange, rawX, rawY, shouldReduceMotion]
  );

  const handleMouseEnter = useCallback(() => {
    if (shouldReduceMotion) return;
    rawScale.set(hoverScaleTarget);
  }, [hoverScaleTarget, rawScale, shouldReduceMotion]);

  const handleMouseLeave = useCallback(() => {
    rawScale.set(1);
    rawX.set(0);
    rawY.set(0);
  }, [rawScale, rawX, rawY]);

  const entranceProps =
    entranceMode === 'inView'
      ? {
          initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 },
          whileInView: shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 },
          viewport: VIEWPORT_CONFIG,
        }
      : {
          initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 },
          animate: shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 },
        };

  return (
    <motion.div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...entranceProps}
      transition={{ duration: 1.05, delay: 0.15, ease: EDITORIAL_EASE }}
      className={className}
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { x, y, scale, willChange: 'transform' }
        }
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
