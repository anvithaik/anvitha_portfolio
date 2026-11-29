import { motion } from 'framer-motion';
import {
  Brain,
  Cpu,
  Layout,
  MessageSquare,
  Puzzle,
  Server,
} from 'lucide-react';
import { executionRoadmap } from '../data/portfolioData';
import { SectionHeader, StaggerGroup, StaggerItem } from './MotionPrimitives';

const roadmapIcons = {
  'problem-solving': Puzzle,
  communication: MessageSquare,
  'frontend-development': Layout,
  'backend-development': Server,
  'aiml-learning': Cpu,
  'continuous-learning': Brain,
};

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="py-24 sm:py-32 relative border-t border-white/[0.06] bg-[#08080b]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <SectionHeader
          eyebrow="03 / CORE SKILLS & EXECUTION ROADMAP"
          title="CAPABILITIES & GROWTH"
          subtitle="Combining foundational computer science discipline, full-stack engineering practice, and deliberate exploration in Artificial Intelligence."
        />

        <StaggerGroup
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          stagger={0.075}
          delay={0.05}
        >
          {executionRoadmap.map((item) => {
            const Icon = roadmapIcons[item.id] || Cpu;
            return (
              <StaggerItem key={item.id}>
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="group relative editorial-card rounded-3xl p-7 h-full flex flex-col justify-between overflow-hidden transition-colors duration-300"
                >
                  {/* Subtle top-right corner spotlight on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#d4af37]/0 group-hover:bg-[#d4af37]/10 blur-2xl transition-colors duration-500"
                  />

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-7">
                      <div className="w-11 h-11 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center text-[#e2c07d] group-hover:bg-[#d4af37] group-hover:text-[#08080a] transition-all duration-300 group-hover:scale-105">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs tracking-[0.2em] text-zinc-600 group-hover:text-[#e2c07d] transition-colors">
                        {item.index}
                      </span>
                    </div>

                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e2c07d]/85 mb-2">
                      {item.tag}
                    </p>
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>Execution Pillar</span>
                    <span className="text-zinc-400 group-hover:text-[#e2c07d] transition-colors">
                      Active
                    </span>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
