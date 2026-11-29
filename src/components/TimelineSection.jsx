import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Briefcase, Calendar, Clock, GraduationCap, MapPin, X } from 'lucide-react';
import { educationTimeline, internshipExperience } from '../data/portfolioData';
import { EDITORIAL_EASE } from '../data/motionConfig';
import {
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

export default function TimelineSection() {
  const [certPreview, setCertPreview] = useState(null);

  return (
    <section
      id="timeline"
      className="py-24 sm:py-32 relative border-t border-white/[0.06] bg-[#08080b]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        <SectionHeader
          eyebrow="05 / EDUCATION & EXPERIENCE"
          title="ACADEMIC & PRACTICAL TIMELINE"
          subtitle="Structured progression from foundational science into Computer Applications and hands-on MERN Stack industry training."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Education */}
          <div className="lg:col-span-6 min-w-0 space-y-6">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
              <GraduationCap className="w-4 h-4 text-[#d4af37]" />
              <span>Education</span>
            </div>

            <StaggerGroup className="relative pl-6 border-l border-white/10 space-y-6" stagger={0.1}>
              {educationTimeline.map((edu, index) => (
                <StaggerItem key={edu.id} className="relative">
                  <span
                    className={`absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full ring-4 ring-[#08080b] ${
                      index === 0 ? 'bg-[#d4af37]' : 'bg-zinc-500'
                    }`}
                  />
                  <div className="editorial-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#e2c07d]">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        {edu.status}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-zinc-300 mt-1">
                      {edu.institution}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mt-0.5">
                      {edu.affiliation}
                    </p>
                    <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                      {edu.details}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Right Column: Internship Experience */}
          <div className="lg:col-span-6 min-w-0 space-y-6">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
              <Briefcase className="w-4 h-4 text-[#d4af37]" />
              <span>Internship Experience</span>
            </div>

            <StaggerGroup className="relative pl-6 border-l border-[#d4af37]/30 space-y-6" stagger={0.1}>
              {internshipExperience.map((exp) => (
                <StaggerItem key={exp.id} className="relative">
                  <span className="absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full bg-[#d4af37] ring-4 ring-[#08080b]" />

                  <div className="editorial-card rounded-2xl p-6 sm:p-7 space-y-5 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1.5 text-[#e2c07d]">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300">
                          <Clock className="w-3 h-3 text-[#d4af37]" />
                          {exp.totalHours}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                        <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                        {exp.location}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 mb-1">
                        {exp.registerNote}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#e2c07d] mt-1">
                        {exp.company} · {exp.location}
                      </p>
                      <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.skillsCovered.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/[0.07] text-zinc-300 transition-colors duration-200 hover:border-[#d4af37]/40 hover:text-[#e2c07d]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {exp.certificateImage && (
                      <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[11px] text-zinc-400">
                          Verified Internship Completion Certificate
                        </span>
                        <motion.button
                          type="button"
                          whileHover={{ y: -1, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                          onClick={() => setCertPreview(exp)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 hover:bg-[#d4af37] text-[#f0d57d] hover:text-[#08080a] text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </motion.button>
                      </div>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {certPreview && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setCertPreview(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full rounded-2xl border border-white/10 bg-[#0d0d12] p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                <div>
                  <h4 className="font-display font-bold text-white">
                    {certPreview.company} — Internship Certificate
                  </h4>
                  <p className="font-mono text-[11px] text-[#e2c07d]">
                    {certPreview.duration} · {certPreview.totalHours}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCertPreview(null)}
                  aria-label="Close certificate preview"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <img
                src={certPreview.certificateImage}
                alt={`${certPreview.company} Internship Completion Certificate`}
                className="w-full max-h-[78vh] object-contain rounded-lg bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
