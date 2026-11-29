import { GraduationCap, Briefcase, Sparkles } from 'lucide-react';
import { aboutSection, personalProfile } from '../data/portfolioData';
import {
  PortraitZoomFrame,
  Reveal,
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

const cardIcons = [GraduationCap, Briefcase, Sparkles];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 relative border-t border-white/[0.06] bg-[#08080b]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          eyebrow={aboutSection.eyebrow}
          title={aboutSection.heading}
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Profile Photograph with entrance zoom, hover zoom & cursor parallax */}
          <Reveal className="lg:col-span-5 min-w-0" delay={0.1}>
            <div className="editorial-card rounded-3xl p-3 transition-colors duration-300">
              <div className="relative aspect-[4/4.6] rounded-2xl overflow-hidden bg-[#101014]">
                <PortraitZoomFrame
                  entranceMode="inView"
                  hoverScaleTarget={1.08}
                  parallaxRange={10}
                  className="w-full h-full"
                >
                  <img
                    src={personalProfile.profileImage}
                    alt={`${personalProfile.displayName} portrait`}
                    className="w-full h-full object-cover object-top"
                  />
                </PortraitZoomFrame>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080b]/85 via-transparent to-transparent"
                />
                <div className="pointer-events-none absolute bottom-5 inset-x-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e2c07d]">
                      Biology Science → BCA
                    </p>
                    <p className="font-display text-lg font-bold uppercase text-white mt-0.5">
                      {personalProfile.name}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-widest text-zinc-200">
                    3rd Year BCA
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Biography & Key Pillars */}
          <div className="lg:col-span-7 min-w-0 space-y-8">
            <Reveal delay={0.16} className="space-y-5">
              {aboutSection.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`leading-relaxed ${
                    idx === 0
                      ? 'text-lg sm:text-xl text-zinc-100 font-medium'
                      : 'text-base text-zinc-400'
                  }`}
                >
                  {para}
                </p>
              ))}
            </Reveal>

            {/* Education, Internship, Core Strengths summary cards */}
            <StaggerGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2" stagger={0.09} delay={0.15}>
              {aboutSection.cards.map((card, index) => {
                const Icon = cardIcons[index] || Sparkles;
                return (
                  <StaggerItem key={card.label}>
                    <div className="editorial-card rounded-2xl p-5 h-full transition-all duration-300 hover:-translate-y-1">
                      <div className="w-9 h-9 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center text-[#e2c07d] mb-4">
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                        {card.label}
                      </p>
                      <h3 className="font-display font-bold text-base text-white mt-1">
                        {card.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        {card.detail}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
