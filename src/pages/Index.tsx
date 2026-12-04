import { useState } from 'react';
import { Snowflake } from 'lucide-react';
import SnowCanvas, { SnowMode } from '@/components/SnowCanvas';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import { ProjectCaseStudy } from '@/data/portfolio';

const SNOW_CYCLE: SnowMode[] = ['calm', 'blizzard', 'off'];

const Index = () => {
  const [snowMode, setSnowMode] = useState<SnowMode>('calm');
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const cycleSnow = () => {
    setSnowMode((prev) => SNOW_CYCLE[(SNOW_CYCLE.indexOf(prev) + 1) % SNOW_CYCLE.length]);
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* 3-layer interactive falling snow canvas */}
      <SnowCanvas mode={snowMode} />

      {/* Main content */}
      <div className="relative z-10">
        <Navbar
          onOpenCommand={() => setCommandOpen(true)}
          snowMode={snowMode}
          onCycleSnow={cycleSnow}
        />
        <main>
          <Hero
            onOpenCommand={() => setCommandOpen(true)}
            onSelectProject={setSelectedProject}
          />
          <Projects
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
          <Experience />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Floating bottom-right Snowfall intensity switcher */}
      <div className="fixed bottom-5 right-5 z-30 hidden sm:flex items-center gap-1 p-1 rounded-full border border-white/12 bg-card/85 backdrop-blur-md shadow-lg shadow-black/40">
        <span className="pl-2.5 pr-1 text-primary" aria-hidden="true">
          <Snowflake className="w-3.5 h-3.5" />
        </span>
        {(['calm', 'blizzard', 'off'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setSnowMode(mode)}
            aria-pressed={snowMode === mode}
            className={`px-2.5 py-1 rounded-full font-mono text-[11px] capitalize transition-colors ${
              snowMode === mode
                ? 'bg-primary text-primary-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      {/* Ctrl+K Quick Command Palette */}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectProject={setSelectedProject}
        snowMode={snowMode}
        onChangeSnowMode={setSnowMode}
      />
    </div>
  );
};

export default Index;
