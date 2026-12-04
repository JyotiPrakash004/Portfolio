import { useEffect, useRef } from 'react';

export type SnowMode = 'calm' | 'blizzard' | 'off';

interface Snowflake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  layer: 0 | 1 | 2; // 0 = far, 1 = mid, 2 = near bokeh
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
}

interface SnowCanvasProps {
  mode: SnowMode;
}

const SnowCanvas = ({ mode }: SnowCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, vx: 0, vy: 0, active: false });

  useEffect(() => {
    if (mode === 'off') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: Snowflake[] = [];

    const isBlizzard = mode === 'blizzard';
    const densityFactor = isBlizzard ? 1.85 : 1;

    const createFlake = (randomY: boolean): Snowflake => {
      const roll = Math.random();
      const layer: 0 | 1 | 2 = roll < 0.55 ? 0 : roll < 0.88 ? 1 : 2;

      const baseSpeed = isBlizzard ? 2.1 : 1;
      const radius =
        layer === 0
          ? Math.random() * 1.1 + 0.6
          : layer === 1
            ? Math.random() * 1.6 + 1.4
            : Math.random() * 2.6 + 2.8;

      const vy =
        (layer === 0
          ? Math.random() * 0.45 + 0.3
          : layer === 1
            ? Math.random() * 0.75 + 0.65
            : Math.random() * 1.1 + 1.0) * baseSpeed;

      const vx = (isBlizzard ? 1.35 : 0.25) * (layer + 0.7);

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        vx,
        vy,
        radius,
        alpha:
          layer === 0
            ? Math.random() * 0.28 + 0.16
            : layer === 1
              ? Math.random() * 0.35 + 0.32
              : Math.random() * 0.25 + 0.28,
        layer,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.015 + 0.006,
        swayAmp: (layer === 0 ? 0.25 : layer === 1 ? 0.55 : 0.85) * (isBlizzard ? 1.4 : 1),
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const baseCount = Math.min(Math.floor((width * height) / 11500), 135);
      const targetCount = Math.floor(baseCount * densityFactor);
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    };

    const handleMouseMove = (e: MouseEvent) => {
      const prev = mouseRef.current;
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        vx: Math.max(-24, Math.min(24, e.clientX - prev.x)),
        vy: Math.max(-24, Math.min(24, e.clientY - prev.y)),
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const influenceRadius = isBlizzard ? 170 : 140;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (!reducedMotion) {
          f.swayPhase += f.swaySpeed;
          const sway = Math.sin(f.swayPhase) * f.swayAmp;

          // Subtle cursor wind swirl
          if (mouse.active) {
            const dx = f.x - mouse.x;
            const dy = f.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < influenceRadius * influenceRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / influenceRadius) * (f.layer === 2 ? 0.55 : 0.35);
              f.vx += (dx / dist) * force * 0.45 + mouse.vx * force * 0.015;
              f.vy += (dy / dist) * force * 0.2 + mouse.vy * force * 0.01;
            }
          }

          // Smoothly relax back toward natural wind & gravity
          const naturalVx = (isBlizzard ? 1.35 : 0.25) * (f.layer + 0.7);
          const naturalVy =
            (f.layer === 0 ? 0.52 : f.layer === 1 ? 1.0 : 1.5) * (isBlizzard ? 2.0 : 1.0);
          f.vx += (naturalVx - f.vx) * 0.025;
          f.vy += (naturalVy - f.vy) * 0.025;

          f.x += f.vx + sway;
          f.y += f.vy;

          // Wrap around viewport
          if (f.y > height + 16) {
            f.y = -12;
            f.x = Math.random() * width;
          }
          if (f.x > width + 16) f.x = -12;
          if (f.x < -16) f.x = width + 12;
        }

        // Draw flake (soft radial bokeh for foreground layer, crisp frost dots for mid/far)
        if (f.layer === 2) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.9);
          grad.addColorStop(0, `rgba(224, 242, 254, ${f.alpha})`);
          grad.addColorStop(0.5, `rgba(186, 230, 253, ${f.alpha * 0.45})`);
          grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle =
            f.layer === 1
              ? `rgba(226, 238, 248, ${f.alpha})`
              : `rgba(186, 210, 232, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      mouse.vx *= 0.85;
      mouse.vy *= 0.85;

      if (!reducedMotion) {
        animationId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [mode]);

  if (mode === 'off') return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};

export default SnowCanvas;
