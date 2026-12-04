import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  Search,
  Snowflake,
  X,
} from 'lucide-react';
import { ProjectCaseStudy, contactDetails, projectsData } from '@/data/portfolio';
import { SnowMode } from './SnowCanvas';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  snowMode: SnowMode;
  onChangeSnowMode: (mode: SnowMode) => void;
}

interface CommandAction {
  id: string;
  group: 'Navigation' | 'Case Studies' | 'Quick Actions' | 'Atmosphere';
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

const CommandPalette = ({
  open,
  onOpenChange,
  onSelectProject,
  snowMode,
  onChangeSnowMode,
}: CommandPaletteProps) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const scrollTo = (selector: string) => {
    onOpenChange(false);
    setTimeout(() => {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Jump to Selected Work',
        hint: '#projects',
        icon: <ArrowRight className="w-4 h-4" />,
        run: () => scrollTo('#projects'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Jump to Experience',
        hint: '#experience',
        icon: <ArrowRight className="w-4 h-4" />,
        run: () => scrollTo('#experience'),
      },
      {
        id: 'nav-education',
        group: 'Navigation',
        label: 'Jump to Education & Stack',
        hint: '#education',
        icon: <ArrowRight className="w-4 h-4" />,
        run: () => scrollTo('#education'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Jump to Contact',
        hint: '#contact',
        icon: <ArrowRight className="w-4 h-4" />,
        run: () => scrollTo('#contact'),
      },
      ...projectsData.map((project) => ({
        id: `proj-${project.id}`,
        group: 'Case Studies' as const,
        label: `${project.index} · ${project.title}`,
        hint: project.category,
        icon: <Layers className="w-4 h-4 text-primary" />,
        run: () => {
          onOpenChange(false);
          onSelectProject(project);
        },
      })),
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        label: copiedEmail ? 'Email copied to clipboard!' : 'Copy Email Address',
        hint: contactDetails.email,
        icon: copiedEmail ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(contactDetails.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${contactDetails.email}`;
          }
        },
      },
      {
        id: 'action-resume',
        group: 'Quick Actions',
        label: 'Download Resume PDF',
        hint: '/resume.pdf',
        icon: <Download className="w-4 h-4" />,
        run: () => {
          const link = document.createElement('a');
          link.href = contactDetails.resumeUrl;
          link.download = 'Jyoti_Prakash_Resume.pdf';
          link.click();
          onOpenChange(false);
        },
      },
      {
        id: 'action-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: '@JyotiPrakash004',
        icon: <Github className="w-4 h-4" />,
        run: () => {
          window.open(contactDetails.github, '_blank', 'noopener,noreferrer');
          onOpenChange(false);
        },
      },
      {
        id: 'action-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'LinkedIn',
        icon: <Linkedin className="w-4 h-4" />,
        run: () => {
          window.open(contactDetails.linkedin, '_blank', 'noopener,noreferrer');
          onOpenChange(false);
        },
      },
      {
        id: 'action-email',
        group: 'Quick Actions',
        label: 'Compose Email',
        hint: 'mailto',
        icon: <Mail className="w-4 h-4" />,
        run: () => {
          window.location.href = `mailto:${contactDetails.email}`;
          onOpenChange(false);
        },
      },
      {
        id: 'snow-calm',
        group: 'Atmosphere',
        label: 'Snowfall: Calm Drift',
        hint: snowMode === 'calm' ? 'Active' : undefined,
        icon: <Snowflake className="w-4 h-4 text-primary" />,
        run: () => {
          onChangeSnowMode('calm');
          onOpenChange(false);
        },
      },
      {
        id: 'snow-blizzard',
        group: 'Atmosphere',
        label: 'Snowfall: Winter Blizzard',
        hint: snowMode === 'blizzard' ? 'Active' : undefined,
        icon: <Snowflake className="w-4 h-4 text-primary" />,
        run: () => {
          onChangeSnowMode('blizzard');
          onOpenChange(false);
        },
      },
      {
        id: 'snow-off',
        group: 'Atmosphere',
        label: 'Snowfall: Off',
        hint: snowMode === 'off' ? 'Active' : undefined,
        icon: <Snowflake className="w-4 h-4 text-muted-foreground" />,
        run: () => {
          onChangeSnowMode('off');
          onOpenChange(false);
        },
      },
    ],
    [copiedEmail, onChangeSnowMode, onOpenChange, onSelectProject, snowMode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onOpenChange(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onOpenChange, open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/12 bg-card/95 backdrop-blur-xl shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-primary shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, jump to section, or change snow mode..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="p-1 text-muted-foreground hover:text-foreground rounded-md"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const showHeader = idx === 0 || filtered[idx - 1].group !== item.group;
                  const isActive = idx === activeIndex;
                  return (
                    <div key={item.id}>
                      {showHeader && (
                        <div className="px-3 pt-3 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                          isActive
                            ? 'bg-primary/15 text-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="shrink-0">{item.icon}</span>
                          <span className="truncate font-medium text-foreground">{item.label}</span>
                        </span>
                        {item.hint && (
                          <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                            {item.hint}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-white/10 bg-background/60 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
