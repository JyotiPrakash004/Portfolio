import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface ShuffleProps {
  text: string;
  className?: string;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p' | 'div';
  effect?: 'slide' | 'flip';
  shuffleDirection?: 'left' | 'right' | 'up' | 'down';
  duration?: number;
  animationMode?: 'evenodd' | 'sequential' | 'random';
  shuffleTimes?: number;
  ease?: 'power3.out' | 'power2.out' | 'expo.out' | 'cubic-bezier' | string;
  stagger?: number;
  threshold?: number;
  triggerOnce?: boolean;
  triggerOnHover?: boolean;
  hoverRadius?: number;
  motionBlur?: boolean;
  respectReducedMotion?: boolean;
}

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const EASE_MAP: Record<string, string> = {
  'power3.out': 'cubic-bezier(0.22, 1, 0.36, 1)',
  'power2.out': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  'expo.out': 'cubic-bezier(0.16, 1, 0.3, 1)',
};

function getDeterministicGlyph(seed: number): string {
  return SCRAMBLE_GLYPHS[Math.abs(seed) % SCRAMBLE_GLYPHS.length];
}

const Shuffle: React.FC<ShuffleProps> = ({
  text,
  className = '',
  as: Tag = 'span',
  effect = 'slide',
  shuffleDirection = 'right',
  duration = 0.35,
  animationMode = 'evenodd',
  shuffleTimes = 1,
  ease = 'power3.out',
  stagger = 0.03,
  threshold = 0.1,
  triggerOnce = true,
  triggerOnHover = true,
  hoverRadius = 0,
  motionBlur = false,
  respectReducedMotion = true,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [runCount, setRunCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [activeIndices, setActiveIndices] = useState<Set<number>>(new Set());
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (!respectReducedMotion || typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [respectReducedMotion]);

  const chars = useMemo(() => Array.from(text), [text]);
  const cssEase = EASE_MAP[ease] ?? ease;
  const steps = Math.max(1, shuffleTimes);

  const getCharDelay = useCallback(
    (index: number) => {
      if (animationMode === 'evenodd') {
        const isOdd = index % 2 === 1;
        return (isOdd ? Math.floor(index / 2) + 0.5 : Math.floor(index / 2)) * stagger;
      }
      if (animationMode === 'random') {
        return ((index * 7 + 3) % Math.max(1, chars.length)) * (stagger * 0.5);
      }
      return index * stagger;
    },
    [animationMode, chars.length, stagger]
  );

  const scheduleSettle = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const maxDelay = chars.reduce((max, _, i) => Math.max(max, getCharDelay(i)), 0);
    const totalMs = Math.ceil((duration + maxDelay + 0.08) * 1000);
    timerRef.current = window.setTimeout(() => {
      setIsAnimating(false);
    }, totalMs);
  }, [chars, duration, getCharDelay]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerAll = useCallback(() => {
    if (prefersReducedMotion) return;
    setRunCount((c) => c + 1);
    setActiveIndices(new Set(chars.map((_, i) => i)));
    setIsAnimating(true);
    scheduleSettle();
  }, [chars, prefersReducedMotion, scheduleSettle]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      triggerAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!triggerOnce || !hasTriggered) {
              setHasTriggered(true);
              triggerAll();
            }
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasTriggered, prefersReducedMotion, threshold, triggerAll, triggerOnce]);

  const handleMouseEnter = () => {
    if (!triggerOnHover || prefersReducedMotion) return;
    if (hoverRadius === 0) {
      triggerAll();
    }
  };

  const handleCharEnter = (index: number) => {
    if (!triggerOnHover || prefersReducedMotion || hoverRadius <= 0) return;
    const next = new Set<number>();
    for (let i = Math.max(0, index - hoverRadius); i <= Math.min(chars.length - 1, index + hoverRadius); i++) {
      next.add(i);
    }
    setRunCount((c) => c + 1);
    setActiveIndices(next);
    setIsAnimating(true);
    scheduleSettle();
  };

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const isHorizontal = shuffleDirection === 'left' || shuffleDirection === 'right';
  const totalSlots = steps + 1;
  const shiftPct = ((totalSlots - 1) / totalSlots) * 100;

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={`inline-flex flex-wrap items-baseline ${className}`}
      onMouseEnter={handleMouseEnter}
    >
      <span className="sr-only">{text}</span>
      {chars.map((char, index) => {
        if (char === ' ') {
          return (
            <span key={`space-${index}`} aria-hidden="true" className="inline-block w-[0.26em]">
              &nbsp;
            </span>
          );
        }

        const charAnimating = isAnimating && activeIndices.has(index) && runCount > 0;
        const delay = getCharDelay(index);

        if (!charAnimating) {
          return (
            <span
              key={`rest-${index}`}
              aria-hidden="true"
              onMouseEnter={() => handleCharEnter(index)}
              className="inline-block"
            >
              {char}
            </span>
          );
        }

        const reel: string[] = [];
        for (let s = 0; s < steps; s++) {
          reel.push(getDeterministicGlyph(index * 13 + s * 7 + runCount * 5));
        }

        const forward = shuffleDirection === 'right' || shuffleDirection === 'down';
        const orderedReel = forward ? [char, ...reel] : [...reel, char];
        const animName = isHorizontal
          ? forward
            ? 'shuffle-slide-right'
            : 'shuffle-slide-left'
          : forward
            ? 'shuffle-slide-down'
            : 'shuffle-slide-up';

        return (
          <span
            key={`anim-${index}-${runCount}`}
            aria-hidden="true"
            onMouseEnter={() => handleCharEnter(index)}
            className="relative inline-block overflow-hidden align-baseline"
            style={{
              height: '1.15em',
              lineHeight: '1.15em',
              verticalAlign: 'bottom',
            }}
          >
            <span className="invisible select-none">{char}</span>
            <span
              className={`absolute inset-0 flex ${isHorizontal ? 'flex-row' : 'flex-col'}`}
              style={{
                width: isHorizontal ? `${totalSlots * 100}%` : '100%',
                height: isHorizontal ? '100%' : `${totalSlots * 100}%`,
                animation: `${animName} ${duration}s ${cssEase} ${delay}s both`,
                filter: motionBlur ? 'blur(0.4px)' : undefined,
                willChange: 'transform',
                backfaceVisibility: effect === 'flip' ? 'hidden' : undefined,
              }}
            >
              {orderedReel.map((glyph, slotIdx) => (
                <span
                  key={slotIdx}
                  className="inline-flex items-center justify-center shrink-0 overflow-hidden"
                  style={{
                    width: isHorizontal ? `${100 / totalSlots}%` : '100%',
                    height: isHorizontal ? '100%' : `${100 / totalSlots}%`,
                  }}
                >
                  {glyph}
                </span>
              ))}
            </span>
          </span>
        );
      })}

      <style>{`
        @keyframes shuffle-slide-right {
          0% { transform: translate3d(-${shiftPct}%, 0, 0); }
          100% { transform: translate3d(0%, 0, 0); }
        }
        @keyframes shuffle-slide-left {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-${shiftPct}%, 0, 0); }
        }
        @keyframes shuffle-slide-down {
          0% { transform: translate3d(0, -${shiftPct}%, 0); }
          100% { transform: translate3d(0, 0%, 0); }
        }
        @keyframes shuffle-slide-up {
          0% { transform: translate3d(0, 0%, 0); }
          100% { transform: translate3d(0, -${shiftPct}%, 0); }
        }
      `}</style>
    </Tag>
  );
};

export default Shuffle;
