import { useReducedMotion } from 'motion/react';

interface AuroraBackgroundProps {
  primary?: string;
  secondary?: string;
  background?: string;
  intensity?: 'low' | 'medium' | 'high';
}

export function AuroraBackground({
  primary = '#E879B9',
  secondary = '#8B5CF6',
  background = '#09090f',
  intensity = 'medium',
}: AuroraBackgroundProps) {
  const prefersReduced = useReducedMotion();
  const alpha = intensity === 'high' ? 0.38 : intensity === 'low' ? 0.16 : 0.26;

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: background }}
      aria-hidden="true"
    >
      <div
        className={`absolute -top-1/3 -left-1/4 h-[75vh] w-[75vw] rounded-full blur-[120px] ${
          prefersReduced ? '' : 'animate-pulse'
        }`}
        style={{
          background: `radial-gradient(circle, ${primary}, transparent 70%)`,
          opacity: alpha,
          animationDuration: '8s',
        }}
      />
      <div
        className={`absolute -bottom-1/3 -right-1/4 h-[75vh] w-[75vw] rounded-full blur-[130px] ${
          prefersReduced ? '' : 'animate-pulse'
        }`}
        style={{
          background: `radial-gradient(circle, ${secondary}, transparent 70%)`,
          opacity: alpha,
          animationDuration: '11s',
        }}
      />
    </div>
  );
}
