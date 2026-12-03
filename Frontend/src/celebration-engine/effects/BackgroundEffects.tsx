import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import type { BackgroundEffect } from '../../types/celebration';

interface BackgroundEffectsProps {
  effect: BackgroundEffect;
  intensity: 'low' | 'medium' | 'high';
  primary?: string;
  secondary?: string;
  background?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export function BackgroundEffects({
  effect,
  intensity,
  primary = '#E879B9',
  secondary = '#8B5CF6',
  background = '#17152A',
}: BackgroundEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || effect === 'none' || effect === 'aurora' || effect === 'gradient') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const isMobile = window.innerWidth < 768;
    const baseCount = intensity === 'high' ? 65 : intensity === 'low' ? 22 : 40;
    const count = isMobile ? Math.floor(baseCount * 0.6) : baseCount;
    const palette = [primary, secondary, '#FDE68A', '#FFFFFF'];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * (effect === 'confetti' ? 1.8 : 0.7),
      vy:
        effect === 'balloons' || effect === 'bubbles' || effect === 'hearts'
          ? -(0.5 + Math.random() * 1.2)
          : 0.4 + Math.random() * 1.1,
      size: effect === 'balloons' ? 10 + Math.random() * 8 : 2 + Math.random() * 4,
      alpha: 0.35 + Math.random() * 0.55,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const render = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y > canvas.height + 20) p.y = -20;
        if (p.y < -20) p.y = canvas.height + 20;
        if (p.x > canvas.width + 20) p.x = -20;
        if (p.x < -20) p.x = canvas.width + 20;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (effect === 'hearts') {
          ctx.font = `${p.size * 3}px sans-serif`;
          ctx.fillText('♥', p.x, p.y);
        } else if (effect === 'stars' || effect === 'fireworks') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (effect === 'confetti') {
          ctx.fillRect(p.x, p.y, p.size * 1.6, p.size * 0.9);
        } else if (effect === 'bubbles') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.8, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [effect, intensity, primary, secondary, prefersReduced]);

  return (
    <>
      <AuroraBackground primary={primary} secondary={secondary} background={background} intensity={intensity} />
      {effect !== 'none' && effect !== 'aurora' && effect !== 'gradient' && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 -z-5"
          aria-hidden="true"
        />
      )}
    </>
  );
}
