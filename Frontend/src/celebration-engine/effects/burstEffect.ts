import confetti from 'canvas-confetti';

export function triggerCelebrationBurst(
  type: 'confetti' | 'fireworks' | 'balloons' | 'hearts' | 'sparkles',
  primary = '#E879B9',
  secondary = '#8B5CF6'
) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const colors = [primary, secondary, '#FDE68A', '#FFFFFF'];

  if (type === 'fireworks') {
    const end = Date.now() + 1400;
    const frame = () => {
      confetti({
        particleCount: 28,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 28,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.6 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
    return;
  }

  if (type === 'hearts') {
    confetti({
      particleCount: 50,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#FB7185', '#F43F5E', '#FDA4AF', '#FFFFFF'],
      shapes: ['circle'],
    });
    return;
  }

  if (type === 'sparkles') {
    confetti({
      particleCount: 70,
      spread: 100,
      startVelocity: 35,
      scalar: 0.8,
      origin: { y: 0.55 },
      colors: ['#FDE68A', '#F59E0B', '#FFFFFF', primary],
    });
    return;
  }

  confetti({
    particleCount: 80,
    spread: 90,
    origin: { y: 0.6 },
    colors,
  });
}
