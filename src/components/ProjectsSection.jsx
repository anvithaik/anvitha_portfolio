import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  FolderPlus,
  Maximize2,
  Monitor,
  X,
} from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { projectsData } from '../data/portfolioData';
import { EDITORIAL_EASE } from '../data/motionConfig';
import {
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

export default function ProjectsSection({ onPlaceholderAction }) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);

  const handleLinkClick = (e, url, title, fieldName) => {
    if (!url) {
      e.preventDefault();
      onPlaceholderAction(
        title,
        `Update ${fieldName} inside src/data/portfolioData.js when your repository or deployment URL is ready.`
      );
    }
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 relative border-t border-white/[0.06] bg-[#060608]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <SectionHeader
          eyebrow="04 / FEATURED PROJECTS"
          title="SELECTED WORK"
          subtitle="Full-stack engineering built during practical training, paired with a dedicated slot reserved for my upcoming BCA final-year project."
        />

        <StaggerGroup className="space-y-8" stagger={0.12} delay={0.05}>
          {projectsData.map((project) => {
            if (project.isPlaceholderSlot) {
              return (
                <StaggerItem key={project.id}>
                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="rounded-3xl border border-dashed border-white/15 bg-[#0a0a0e]/70 p-8 sm:p-10 lg:p-12 transition-colors duration-300 hover:border-white/25"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div className="lg:col-span-7 space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-xs tracking-[0.22em] text-zinc-500">
                            PROJECT {project.number}
                          </span>
                          <span className="px-3 py-1 rounded-full border border-dashed border-white/15 text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                            {project.status}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                          {project.title}
                        </h3>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e2c07d]/80">
                          {project.stackCategory}
                        </p>
                        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                          {project.description}
                        </p>
                      </div>

                      <div className="lg:col-span-5">
                        <div className="rounded-2xl border border-dashed border-white/15 bg-[#060608]/80 p-8 text-center space-y-3">
                          <div className="w-12 h-12 mx-auto rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-400">
                            <FolderPlus className="w-5 h-5" />
                          </div>
                          <p className="font-display font-bold text-base uppercase tracking-wide text-zinc-200">
                            Reserved for Final-Year Project
                          </p>
                          <p className="text-xs font-mono text-zinc-500">
                            Editable in src/data/portfolioData.js
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </StaggerItem>
              );
            }

            const shots = project.screenshots || [];
            const currentShot = shots[activeShotIndex] || shots[0];

            return (
              <StaggerItem key={project.id}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="editorial-card rounded-3xl p-6 sm:p-8 lg:p-10 transition-colors duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Left: Project Screenshots Showcase */}
                    <div className="lg:col-span-7 min-w-0 space-y-4">
                      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d12] group">
                        {/* Minimal browser frame header */}
                        <div className="px-4 py-2.5 border-b border-white/[0.07] bg-[#0a0a0e] flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                            <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                            {currentShot?.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => setLightboxImage(currentShot)}
                            aria-label="Expand project screenshot"
                            className="p-1 rounded-md text-zinc-400 hover:text-[#e2c07d] transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {currentShot && (
                          <div className="relative aspect-[16/9] overflow-hidden bg-[#0b0b10]">
                            <AnimatePresence mode="wait">
                              <motion.img
                                key={currentShot.src}
                                src={currentShot.src}
                                alt={currentShot.alt}
                                onClick={() => setLightboxImage(currentShot)}
                                initial={{ opacity: 0, scale: 1.02 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.99 }}
                                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                                className="w-full h-full object-cover object-top cursor-zoom-in transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                              />
                            </AnimatePresence>
                          </div>
                        )}
                      </div>

                      {/* Screenshot switcher */}
                      {shots.length > 1 && (
                        <div className="flex flex-wrap items-center gap-2">
                          {shots.map((shot, sIdx) => (
                            <motion.button
                              key={shot.label}
                              type="button"
                              whileHover={{ y: -1 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => setActiveShotIndex(sIdx)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                                activeShotIndex === sIdx
                                  ? 'bg-[#d4af37] text-[#08080a] font-semibold'
                                  : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:border-white/25'
                              }`}
                            >
                              {shot.label}
                            </motion.button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right: Details */}
                    <div className="lg:col-span-5 min-w-0 space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#e2c07d]">
                          PROJECT {project.number}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono uppercase tracking-widest text-emerald-300">
                          {project.status}
                        </span>
                      </div>

                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-1.5">
                          {project.stackCategory}
                        </p>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Key Features */}
                      <ul className="space-y-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-2.5 text-sm text-zinc-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technology Labels */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/[0.08] text-zinc-300 transition-colors duration-200 hover:border-[#d4af37]/40 hover:text-[#e2c07d]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="pt-4 border-t border-white/[0.07] flex flex-wrap gap-3">
                        <motion.a
                          href={project.githubUrl || '#project-github'}
                          target={project.githubUrl ? '_blank' : undefined}
                          rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              project.githubUrl,
                              'Project GitHub Repository',
                              'projectsData[0].githubUrl'
                            )
                          }
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#d4af37]/50 text-xs font-mono uppercase tracking-wider text-zinc-200 transition-colors"
                        >
                          <GitHubIcon className="w-4 h-4" />
                          <span>GitHub</span>
                        </motion.a>

                        <motion.a
                          href={project.liveDemoUrl || '#project-demo'}
                          target={project.liveDemoUrl ? '_blank' : undefined}
                          rel={project.liveDemoUrl ? 'noopener noreferrer' : undefined}
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              project.liveDemoUrl,
                              'Live Demo URL',
                              'projectsData[0].liveDemoUrl'
                            )
                          }
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#08080a] text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                        >
                          <Monitor className="w-4 h-4" />
                          <span>Live Demo</span>
                          {project.liveDemoUrl && <ExternalLink className="w-3.5 h-3.5" />}
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-2xl border border-white/10 bg-[#0d0d12] p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                <p className="font-mono text-xs uppercase tracking-widest text-[#e2c07d]">
                  {lightboxImage.label}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  aria-label="Close screenshot preview"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="w-full max-h-[78vh] object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
