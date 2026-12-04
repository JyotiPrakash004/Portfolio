import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Award, Command, Github, Linkedin, Mail } from 'lucide-react';
import Shuffle from './Shuffle';
import SpotlightCard from './SpotlightCard';
import { ProjectCaseStudy, contactDetails, projectsData } from '@/data/portfolio';

interface HeroProps {
  onOpenCommand: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const Hero = ({ onOpenCommand, onSelectProject }: HeroProps) => {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const teraFarm = projectsData[0];

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 12,
      rotateY: (px - 0.5) * 12,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handlePortraitLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="pt-12 pb-20 md:pt-20 md:pb-28 border-b border-white/10">
      <div className="winter-container">
        {/* Top info bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 md:mb-14 border-b border-white/10">
          <p className="winter-kicker">
            Chennai, India · B.Tech CS (AI &amp; Data Science)
          </p>
          <div className="flex items-center gap-5 text-xs font-mono">
            <a
              href={contactDetails.github}
              target="_blank"
              rel="noopener noreferrer"
              className="winter-link"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={contactDetails.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="winter-link"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a href={`mailto:${contactDetails.email}`} className="winter-link">
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
          </div>
        </div>

        {/* Asymmetric 12-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left 7 cols: Bold display statement & actions */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h1 className="winter-heading text-5xl sm:text-6xl md:text-7xl lg:text-[4.75rem]">
                <Shuffle
                  text="Jyoti Prakash"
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
              </h1>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.02em] text-muted-foreground leading-[1.15]">
                Building <span className="text-foreground">applied AI pipelines</span>,{' '}
                <span className="text-foreground">3D automation</span> &amp;{' '}
                <span className="text-primary">mobile products</span>.
              </p>
            </div>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Computer Science Engineering student specializing in AI &amp; Data Science at HITS, Chennai.
              I work where machine learning meets usable software—turning natural language into Blender
              scripts, screening X-rays and hand landmarks with computer vision, and shipping
              offline-first Flutter apps.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="frost-button"
              >
                Explore Case Studies
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="slate-button"
              >
                Get in Touch
              </button>
              <button
                type="button"
                onClick={onOpenCommand}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-mono text-muted-foreground border border-white/10 bg-card/50 hover:text-foreground hover:border-white/20 transition-colors"
              >
                <Command className="w-3.5 h-3.5 text-primary" />
                <span>Press Ctrl+K</span>
              </button>
            </div>

            {/* Compact interactive stats/highlights row (grounded facts, zero vanity bars) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <SpotlightCard className="p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary mb-1">
                  Focus
                </p>
                <p className="text-sm font-medium text-foreground">AI / Computer Vision</p>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary mb-1">
                  Shipping
                </p>
                <p className="text-sm font-medium text-foreground">Flutter · Python · Blender</p>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gold mb-1">
                  2025 Award
                </p>
                <p className="text-sm font-medium text-foreground">Infosys Hackathon Winner</p>
              </SpotlightCard>
            </div>
          </div>

          {/* Right 5 cols: 3D Tactile Tilt Portrait + Flagship Jump Card */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{ perspective: '1000px' }}
              className="w-full"
            >
              <div
                style={{
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transition: tilt.active
                    ? 'transform 0.12s ease-out'
                    : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                  transformStyle: 'preserve-3d',
                }}
                className="relative rounded-2xl border border-white/12 bg-card/90 p-3 overflow-hidden shadow-2xl shadow-black/60"
              >
                {/* Frost specular glare following cursor */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                  style={{
                    opacity: tilt.active ? 1 : 0,
                    background: `radial-gradient(320px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(125, 211, 252, 0.16), transparent 60%)`,
                  }}
                />
                <div className="aspect-[4/4.3] rounded-xl overflow-hidden bg-secondary">
                  <img
                    src="/profile.jpg"
                    alt="Portrait of Jyoti Prakash"
                    className="w-full h-full object-cover object-[50%_55%]"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  <span>Jyoti Prakash</span>
                  <span className="text-primary">Chennai · IN</span>
                </div>
              </div>
            </div>

            {/* Flagship Hackathon Winner card */}
            <SpotlightCard
              onClick={() => onSelectProject(teraFarm)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(teraFarm);
                }
              }}
              className="group p-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
                  <Award className="w-3.5 h-3.5" />
                  National Level Infosys Hackathon 2025
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </div>
              <p className="font-display text-lg font-semibold text-foreground mb-1">
                TeraFarm — 1st Place Winner
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Offline-first Flutter + Gemma advisory platform for crop monitoring and farmer collaboration.
                Click to inspect full architecture.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
