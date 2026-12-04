import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Shuffle from './Shuffle';
import SpotlightCard from './SpotlightCard';
import { contactDetails } from '@/data/portfolio';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contactDetails.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 py-20 md:py-28">
      <div className="winter-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left 6 cols */}
          <div className="lg:col-span-6">
            <p className="winter-kicker text-primary mb-3">04 / Contact</p>
            <h2 className="winter-heading text-4xl sm:text-5xl md:text-6xl mb-6">
              Let&apos;s build{' '}
              <span className="text-primary block sm:inline">
                <Shuffle
                  text="something sharp."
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
              </span>
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed max-w-md mb-8">
              Open to AI/ML engineering internships, software developer roles, and applied product
              collaborations. Reach out directly by email or grab my resume below.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${contactDetails.email}`} className="frost-button">
                <Mail className="w-4 h-4" />
                Send an Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="slate-button font-mono text-xs"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Address
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right 6 cols: Interactive Spotlight contact cards */}
          <div className="lg:col-span-6 space-y-3">
            <a href={`mailto:${contactDetails.email}`} className="block group">
              <SpotlightCard className="p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="winter-kicker">Email</div>
                    <div className="text-sm sm:text-base font-medium text-foreground truncate">
                      {contactDetails.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </SpotlightCard>
            </a>

            <a href={contactDetails.phoneHref} className="block group">
              <SpotlightCard className="p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="winter-kicker">Phone</div>
                    <div className="text-sm sm:text-base font-medium text-foreground">
                      {contactDetails.phone}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </SpotlightCard>
            </a>

            <a
              href={contactDetails.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <SpotlightCard className="p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="winter-kicker">Location</div>
                    <div className="text-sm sm:text-base font-medium text-foreground">
                      {contactDetails.location}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </SpotlightCard>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <a
                href={contactDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="slate-button justify-between text-xs font-mono"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="w-4 h-4" />
                  GitHub
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="slate-button justify-between text-xs font-mono"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={contactDetails.resumeUrl}
                download
                className="slate-button justify-between text-xs font-mono"
              >
                <span className="inline-flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Resume
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
