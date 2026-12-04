import Shuffle from './Shuffle';
import SpotlightCard from './SpotlightCard';
import { experienceData } from '@/data/portfolio';

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-16 py-20 md:py-28 border-b border-white/10">
      <div className="winter-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Sticky left rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 self-start">
            <p className="winter-kicker text-primary mb-3">02 / Experience</p>
            <h2 className="winter-heading text-4xl sm:text-5xl md:text-6xl mb-4">
              <Shuffle
                text="Experience"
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
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Startup product engineering, campus technical leadership, and 3D digital design.
            </p>
          </div>

          {/* Right SpotlightCard ledger */}
          <div className="lg:col-span-8 space-y-4">
            {experienceData.map((exp, index) => (
              <SpotlightCard
                key={index}
                className="p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6"
              >
                <div className="sm:col-span-4 space-y-1">
                  <p className="font-mono text-xs text-primary">{exp.period}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                    {exp.location}
                  </p>
                </div>

                <div className="sm:col-span-8 space-y-3">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground mt-0.5">
                      {exp.organization}
                    </p>
                  </div>

                  <p className="text-sm text-foreground/90 leading-relaxed">{exp.summary}</p>

                  <ul className="space-y-2 pt-1">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                        <span className="text-primary mt-0.5 shrink-0">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
