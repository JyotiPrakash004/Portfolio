import { useEffect, useState } from 'react';
import { ArrowUpRight, Command, Menu, Snowflake, X } from 'lucide-react';
import Shuffle from './Shuffle';
import { contactDetails } from '@/data/portfolio';
import { SnowMode } from './SnowCanvas';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Background', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenCommand: () => void;
  snowMode: SnowMode;
  onCycleSnow: () => void;
}

const Navbar = ({ onOpenCommand, snowMode, onCycleSnow }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const snowLabel = snowMode === 'calm' ? 'Calm' : snowMode === 'blizzard' ? 'Blizzard' : 'Off';

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-white/10'
          : 'bg-background/40 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="winter-container h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display font-bold text-xl tracking-[-0.03em] text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          aria-label="Jyoti Prakash — Back to top"
        >
          <Shuffle
            text="JP."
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
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleNavClick(link.href)}
              className="winter-link text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCycleSnow}
            title={`Snowfall: ${snowLabel} (click to switch)`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-card/70 text-xs font-mono text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Snowflake
              className={`w-3.5 h-3.5 ${snowMode === 'off' ? 'opacity-40' : 'text-primary'}`}
            />
            <span>{snowLabel}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-card/70 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Open quick command palette"
          >
            <Command className="w-3.5 h-3.5 text-primary" />
            <span>K</span>
          </button>

          <a
            href={contactDetails.resumeUrl}
            download
            className="frost-button text-xs uppercase tracking-[0.08em] px-4 py-2"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className="p-2 rounded-lg border border-white/10 bg-card/80 text-muted-foreground hover:text-foreground"
            aria-label="Open command palette"
          >
            <Command className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="p-2 text-foreground border border-white/10 bg-card/80 rounded-lg hover:bg-secondary/60"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-card/95 backdrop-blur-xl">
          <div className="winter-container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="text-left py-2 text-sm font-medium text-foreground border-b border-white/5 last:border-b-0"
              >
                {link.label}
              </button>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={onCycleSnow}
                className="slate-button flex-1 text-xs font-mono"
              >
                <Snowflake className="w-3.5 h-3.5 text-primary" />
                Snow: {snowLabel}
              </button>
              <a
                href={contactDetails.resumeUrl}
                download
                className="frost-button flex-1 text-xs uppercase tracking-[0.08em]"
              >
                Resume
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
