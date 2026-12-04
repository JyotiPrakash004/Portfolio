import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Award, Github, Layers, X } from 'lucide-react';
import Shuffle from './Shuffle';
import SpotlightCard from './SpotlightCard';
import { ProjectCaseStudy, projectsData } from '@/data/portfolio';

const EASE = [0.22, 1, 0.36, 1] as const;

interface FlagshipRowProps {
  project: ProjectCaseStudy;
  onInspect: (project: ProjectCaseStudy) => void;
}

const FlagshipCaseStudyRow = ({ project, onInspect }: FlagshipRowProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture'>('overview');

  return (
    <article
      id={`project-${project.id}`}
      className="scroll-mt-20 py-10 md:py-14 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8"
    >
      {/* Left rail: Metadata, Title, Award & Actions */}
      <div className="lg:col-span-4 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-primary font-medium">{project.index}</span>
            <span className="h-px w-6 bg-white/15" />
            <span className="winter-kicker">{project.category}</span>
            <span className="font-mono text-[11px] text-muted-foreground ml-auto">{project.year}</span>
          </div>

          <h3 className="winter-heading text-3xl sm:text-4xl mb-2">{project.title}</h3>
          <p className="text-sm font-medium text-muted-foreground mb-4">{project.subtitle}</p>

          {project.award && (
            <div className="inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-gold/10 px-3 py-1.5 text-xs font-medium text-gold mb-4">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span>{project.award}</span>
            </div>
          )}

          <p className="text-sm text-muted-foreground leading-relaxed">{project.summary}</p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md border border-white/10 bg-secondary/60 font-mono text-[11px] text-foreground/90"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="frost-button text-xs uppercase tracking-[0.06em] px-4 py-2"
            >
              Inspect Case Study
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="winter-link text-xs font-mono uppercase tracking-[0.06em]"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Right panel: Cursor-tracking SpotlightCard with interactive tabs */}
      <SpotlightCard className="lg:col-span-8 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-secondary/35">
          <div
            role="tablist"
            aria-label={`${project.title} view mode`}
            className="inline-flex items-center gap-1 p-1 rounded-lg border border-white/10 bg-background/80"
          >
            {(['overview', 'architecture'] as const).map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-3 py-1 text-xs font-mono uppercase tracking-[0.06em] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selected ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`tab-pill-${project.id}`}
                      transition={{ duration: 0.24, ease: EASE }}
                      className="absolute inset-0 bg-primary rounded-md"
                    />
                  )}
                  <span className="relative z-10">
                    {tab === 'overview' ? 'Overview' : 'Architecture & Notes'}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <Layers className="w-3.5 h-3.5 text-primary/80" />
            Case File {project.index}
          </span>
        </div>

        <div className="p-6 md:p-7 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === 'overview' ? (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="space-y-5"
              >
                <div>
                  <h4 className="winter-kicker text-foreground/90 mb-2">01 · Problem &amp; Constraint</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.problem}</p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h4 className="winter-kicker text-foreground/90 mb-3">
                    02 · Key Technical &amp; Design Decisions
                  </h4>
                  <ul className="space-y-2.5">
                    {project.decisions.map((decision, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="font-mono text-[11px] text-primary mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h4 className="winter-kicker text-primary mb-2">03 · Shipped Outcome</h4>
                  <p className="text-sm text-foreground font-medium leading-relaxed">{project.outcome}</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="space-y-6"
              >
                <div>
                  <h4 className="winter-kicker text-foreground/90 mb-3">System Flow</h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.architecture.flow.map((node, idx) => (
                      <div key={node} className="inline-flex items-center gap-2">
                        <span className="px-3 py-1.5 rounded-md border border-primary/25 bg-primary/10 font-mono text-xs text-foreground">
                          {node}
                        </span>
                        {idx < project.architecture.flow.length - 1 && (
                          <span className="font-mono text-xs text-muted-foreground" aria-hidden="true">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h4 className="winter-kicker text-foreground/90 mb-3">Engineering Notes</h4>
                  <ul className="space-y-2.5">
                    {project.architecture.notes.map((note, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="text-primary mt-0.5 shrink-0">—</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </SpotlightCard>
    </article>
  );
};

interface ProjectsProps {
  selectedProject: ProjectCaseStudy | null;
  onSelectProject: (project: ProjectCaseStudy | null) => void;
}

const Projects = ({ selectedProject, onSelectProject }: ProjectsProps) => {
  const featuredProjects = projectsData.filter((p) => p.featured);
  const additionalProjects = projectsData.filter((p) => !p.featured);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onSelectProject, selectedProject]);

  return (
    <section id="projects" className="scroll-mt-16 py-20 md:py-28 border-b border-white/10">
      <div className="winter-container">
        {/* Asymmetric section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="winter-kicker text-primary mb-3">01 / Selected Case Studies</p>
            <h2 className="winter-heading text-4xl sm:text-5xl md:text-6xl">
              <Shuffle
                text="Selected Work"
                effect="slide"
                shuffleDirection="right"
                duration={0.35}
                animationMode="evenodd"
                shuffleTimes={1}
                ease="power3.out"
                stagger={0.03}
                threshold={0.1}
                triggerOnce={true}
                triggerOnHover={true}
                hoverRadius={0}
                motionBlur={false}
                respectReducedMotion={true}
              />
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Flagship builds broken down by constraints, engineering trade-offs, and shipped outcomes.
              Switch between Overview and Architecture or open any case file to dig deeper.
            </p>
          </div>
        </div>

        {/* Flagship Case Studies */}
        <div>
          {featuredProjects.map((project) => (
            <FlagshipCaseStudyRow
              key={project.id}
              project={project}
              onInspect={onSelectProject}
            />
          ))}
        </div>

        {/* Additional Selected Builds — Tactile Spotlight Rows */}
        <div className="mt-10 pt-10 border-t border-white/10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <h3 className="winter-kicker text-foreground">Additional Builds (04 — 06)</h3>
            <p className="font-mono text-xs text-muted-foreground">
              Click any build to open its architecture drawer
            </p>
          </div>

          <div className="space-y-3">
            {additionalProjects.map((project) => (
              <SpotlightCard
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="group p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="md:col-span-1 font-mono text-xs text-primary">{project.index}</div>
                <div className="md:col-span-4 font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </div>
                <div className="md:col-span-4 text-sm text-muted-foreground">
                  {project.subtitle}
                </div>
                <div className="md:col-span-2 font-mono text-[11px] text-muted-foreground">
                  {project.stack.slice(0, 3).join(' · ')}
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowRight className="w-4 h-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
            <span className="font-mono text-xs text-muted-foreground">
              More experiments &amp; repositories on GitHub
            </span>
            <a
              href="https://github.com/JyotiPrakash004"
              target="_blank"
              rel="noopener noreferrer"
              className="slate-button text-xs font-mono"
            >
              <Github className="w-4 h-4" />
              github.com/JyotiPrakash004
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Accessible Slide-Over Case Study Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => onSelectProject(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative z-10 w-full max-w-2xl bg-card border-l border-white/12 h-full overflow-y-auto flex flex-col shadow-2xl"
            >
              <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                  <span className="text-primary">{selectedProject.index}</span>
                  <span>/</span>
                  <span>{selectedProject.category}</span>
                  <span>·</span>
                  <span>{selectedProject.year}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="p-2 border border-white/10 rounded-lg text-foreground hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Close case study drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-7 flex-1">
                <div>
                  <h3 id="drawer-project-title" className="winter-heading text-3xl sm:text-4xl mb-2">
                    {selectedProject.title}
                  </h3>
                  <p className="text-base text-muted-foreground">{selectedProject.subtitle}</p>
                  {selectedProject.award && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-gold/10 px-3 py-1.5 text-xs font-medium text-gold">
                      <Award className="w-3.5 h-3.5" />
                      {selectedProject.award}
                    </div>
                  )}
                </div>

                <div className="space-y-6 pt-6 border-t border-white/10">
                  <div>
                    <h4 className="winter-kicker text-foreground/90 mb-2">01 · Problem &amp; Constraint</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="winter-kicker text-foreground/90 mb-3">
                      02 · Technical &amp; Design Decisions
                    </h4>
                    <ul className="space-y-3">
                      {selectedProject.decisions.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                          <span className="font-mono text-[11px] text-primary mt-0.5 shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="winter-kicker text-primary mb-2">03 · Shipped Outcome</h4>
                    <p className="text-sm text-foreground font-medium leading-relaxed">
                      {selectedProject.outcome}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 space-y-4">
                  <h4 className="winter-kicker text-foreground/90">Architecture Pipeline</h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedProject.architecture.flow.map((step, idx) => (
                      <div key={step} className="inline-flex items-center gap-2">
                        <span className="px-3 py-1.5 rounded-md border border-primary/25 bg-primary/10 font-mono text-xs text-foreground">
                          {step}
                        </span>
                        {idx < selectedProject.architecture.flow.length - 1 && (
                          <span className="font-mono text-xs text-muted-foreground">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <ul className="space-y-2 pt-2">
                    {selectedProject.architecture.notes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <span className="text-primary">—</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h4 className="winter-kicker text-foreground/90 mb-3">Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md border border-white/10 bg-secondary/70 font-mono text-xs text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 bg-card/95 backdrop-blur-md border-t border-white/10 px-6 py-4 flex items-center justify-between gap-4">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="frost-button text-xs uppercase tracking-[0.06em]"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="slate-button text-xs font-mono"
                >
                  Close [Esc]
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
