import { motion, useReducedMotion } from 'framer-motion';
import { techStackItems } from '../data/portfolioData';
import { EDITORIAL_EASE, VIEWPORT_CONFIG } from '../data/motionConfig';
import { TechGlyph } from './BrandIcons';
import { Reveal, SectionHeader } from './MotionPrimitives';

const firstRowItems = techStackItems.slice(0, 9);
const secondRowItems = techStackItems.slice(9);

function TechMarqueeCard({ tech, index, staggerEntrance }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={staggerEntrance && !shouldReduceMotion ? { opacity: 0, y: 16 } : false}
      whileInView={staggerEntrance && !shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.045, 0.36),
        ease: EDITORIAL_EASE,
      }}
      className="tech-marquee-item group editorial-card rounded-2xl px-5 py-4 min-w-[146px] sm:min-w-[162px] flex items-center gap-3.5 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-zinc-300 group-hover:text-[#e2c07d] group-hover:border-[#d4af37]/40 group-hover:bg-[#d4af37]/10 transition-all duration-300 shrink-0">
        <TechGlyph
          id={tech.id}
          className="w-5 h-5 transition-transform duration-300 ease-out group-hover:scale-115"
        />
      </div>
      <div className="text-left min-w-0">
        <p className="font-display font-bold text-sm text-white tracking-wide whitespace-nowrap">
          {tech.name}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mt-0.5 whitespace-nowrap">
          {tech.category}
        </p>
      </div>
    </motion.div>
  );
}

function TechMarqueeRow({ items, direction = 'rtl' }) {
  const trackClass = direction === 'ltr' ? 'marquee-track-ltr' : 'marquee-track-rtl';

  return (
    <div className="marquee-viewport py-1.5">
      <div className={`marquee-track ${trackClass}`}>
        <div className="marquee-group-primary flex shrink-0 items-center gap-4 pr-4">
          {items.map((tech, idx) => (
            <TechMarqueeCard
              key={`primary-${tech.id}`}
              tech={tech}
              index={idx}
              staggerEntrance
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="marquee-group-clone flex shrink-0 items-center gap-4 pr-4"
        >
          {items.map((tech, idx) => (
            <TechMarqueeCard
              key={`clone-${tech.id}`}
              tech={tech}
              index={idx}
              staggerEntrance={false}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TechStackSection() {
  return (
    <section
      id="stack"
      className="py-24 sm:py-28 relative border-t border-white/[0.06] bg-[#060608] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <SectionHeader
          eyebrow="02 / TECHNOLOGY STACK"
          title="TOOLS & TECHNOLOGIES"
          subtitle="Core languages, full-stack MERN architecture, styling systems, and version control tools I build with."
        />

        {/* Dual-row seamless infinite marquee */}
        <Reveal delay={0.1} className="space-y-4">
          <TechMarqueeRow items={firstRowItems} direction="rtl" />
          <TechMarqueeRow items={secondRowItems} direction="ltr" />
        </Reveal>
      </div>
    </section>
  );
}
