import SpotlightCard from './SpotlightCard';
import { technicalPractice } from '@/data/portfolio';

const Education = () => {
  return (
    <section id="education" className="scroll-mt-16 py-20 md:py-28 border-b border-white/10">
      <div className="winter-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left column: Education */}
          <div className="lg:col-span-5">
            <p className="winter-kicker text-primary mb-3">03 / Background</p>
            <h2 className="winter-heading text-4xl sm:text-5xl mb-8">
              Education &amp; <span className="text-muted-foreground">Stack</span>
            </h2>

            <SpotlightCard className="p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-4 font-mono text-xs">
                <span className="text-primary">Sep 2022 — Present</span>
                <span className="text-muted-foreground">Chennai, India</span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-foreground leading-snug">
                  B.Tech in Computer Science Engineering
                </h3>
                <p className="text-sm font-medium text-primary/90 mt-1">
                  Specialization in Artificial Intelligence &amp; Data Science
                </p>
                <p className="text-xs font-mono text-muted-foreground mt-2">
                  Hindustan Institute of Technology and Science
                </p>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed pt-4 border-t border-white/10">
                Coursework and applied lab work centered on machine learning, computer vision, deep learning,
                data analysis, and full-stack software engineering.
              </p>
            </SpotlightCard>
          </div>

          {/* Right column: Core Stack & Tooling */}
          <div className="lg:col-span-7 flex flex-col justify-end">
            <div className="mb-4 flex items-baseline justify-between">
              <h3 className="winter-kicker text-foreground">Core Stack &amp; Tooling</h3>
              <span className="font-mono text-[11px] text-muted-foreground">Applied across shipped work</span>
            </div>

            <div className="space-y-3">
              {technicalPractice.map((row) => (
                <SpotlightCard
                  key={row.area}
                  className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.08em] text-primary">
                    {row.area}
                  </div>
                  <div className="sm:col-span-8 text-sm text-muted-foreground leading-relaxed">
                    {row.items}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
