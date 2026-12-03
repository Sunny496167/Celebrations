import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import type { CursorEffect } from '../../types/celebration';

interface CursorEffectsProps {
  effect: CursorEffect;
  primary?: string;
}

export function CursorEffects({ effect, primary = '#E879B9' }: CursorEffectsProps) {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [trail, setTrail] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    if (isTouch || prefersReduced || effect === 'none') return;
    let counter = 0;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (effect === 'sparkle-trail' || effect === 'heart-trail' || effect === 'particle-trail') {
        counter += 1;
        const id = counter;
        setTrail((prev) => [...prev.slice(-10), { id, x: e.clientX, y: e.clientY }]);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [effect, isTouch, prefersReduced]);

  if (isTouch || prefersReduced || effect === 'none') return null;

  if (effect === 'spotlight' || effect === 'glowing-cursor') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-200"
        style={{
          background: `radial-gradient(${effect === 'spotlight' ? '260px' : '90px'} circle at ${pos.x}px ${pos.y}px, ${primary}28, transparent 70%)`,
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {trail.map((pt, idx) => (
        <span
          key={pt.id}
          className="fixed -translate-x-1/2 -translate-y-1/2 text-xs transition-opacity duration-300"
          style={{
            left: pt.x,
            top: pt.y,
            opacity: (idx + 1) / trail.length,
            color: primary,
          }}
        >
          {effect === 'heart-trail' ? '♥' : effect === 'sparkle-trail' ? '✦' : '•'}
        </span>
      ))}
    </div>
  );
}
