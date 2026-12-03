import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { TextAnimationPreset } from '../../types/celebration';

interface AnimatedTextProps {
  text: string;
  preset?: TextAnimationPreset;
  className?: string;
  primaryColor?: string;
  secondaryColor?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function TypingText({
  phrases,
  className = '',
  typingSpeed = 65,
  pauseMs = 1800,
}: {
  phrases: string[];
  className?: string;
  typingSpeed?: number;
  pauseMs?: number;
}) {
  const prefersReduced = useReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced || phrases.length === 0) return;
    const current = phrases[phraseIdx];

    if (!deleting && charIdx < current.length) {
      const id = window.setTimeout(() => setCharIdx((c) => c + 1), typingSpeed);
      return () => clearTimeout(id);
    }
    if (!deleting && charIdx === current.length) {
      const id = window.setTimeout(() => setDeleting(true), pauseMs);
      return () => clearTimeout(id);
    }
    if (deleting && charIdx > 0) {
      const id = window.setTimeout(() => setCharIdx((c) => c - 1), typingSpeed / 2);
      return () => clearTimeout(id);
    }
    setDeleting(false);
    setPhraseIdx((i) => (i + 1) % phrases.length);
  }, [charIdx, deleting, phraseIdx, phrases, typingSpeed, pauseMs, prefersReduced]);

  if (prefersReduced) {
    return <span className={className}>{phrases[0] ?? ''}</span>;
  }

  return (
    <span className={className}>
      {phrases[phraseIdx]?.slice(0, charIdx)}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[#F04CA8] align-middle" />
    </span>
  );
}

export function AnimatedText({
  text,
  preset = 'word-reveal',
  className = '',
  primaryColor = '#F04CA8',
  secondaryColor = '#A855F7',
  as = 'h1',
}: AnimatedTextProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  if (prefersReduced || preset === 'none') {
    return <Tag className={className}>{text}</Tag>;
  }

  if (preset === 'floating') {
    return (
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    );
  }

  if (preset === 'scale-pop') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.72 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    );
  }

  if (preset === 'shimmer' || preset === 'gradient-text') {
    return (
      <Tag
        className={`animate-gradient-text bg-clip-text text-transparent ${className}`}
        style={{
          backgroundImage:
            preset === 'shimmer'
              ? `linear-gradient(110deg, #94a3b8 35%, #ffffff 50%, #94a3b8 65%)`
              : `linear-gradient(90deg, ${primaryColor}, ${secondaryColor}, #FF9B62, ${primaryColor})`,
        }}
      >
        {text}
      </Tag>
    );
  }

  if (preset === 'glow') {
    return (
      <motion.span
        initial={{ opacity: 0.7, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className={`inline-block ${className}`}
        style={{
          textShadow: `0 0 24px ${primaryColor}99, 0 0 48px ${secondaryColor}66`,
        }}
      >
        {text}
      </motion.span>
    );
  }

  if (preset === 'wave') {
    return (
      <Tag className={className} aria-label={text}>
        {text.split('').map((char, idx) => (
          <span
            key={idx}
            className="animate-wave-char"
            style={{ animationDelay: `${idx * 45}ms` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </Tag>
    );
  }

  if (preset === 'letter-reveal' || preset === 'typewriter') {
    const chars = text.split('');
    return (
      <Tag className={className} aria-label={text}>
        {chars.map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: preset === 'typewriter' ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: preset === 'typewriter' ? 0.05 : 0.35,
              delay: i * (preset === 'typewriter' ? 0.035 : 0.025),
            }}
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
        {preset === 'typewriter' && (
          <span className="ml-1 inline-block h-[0.9em] w-[3px] animate-pulse bg-[#F04CA8] align-middle" />
        )}
      </Tag>
    );
  }

  if (preset === 'word-reveal' || preset === 'blur-reveal' || preset === 'bounce') {
    const words = text.split(' ');
    return (
      <Tag className={className}>
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{
              opacity: 0,
              y: preset === 'bounce' ? 24 : 14,
              filter: preset === 'blur-reveal' ? 'blur(10px)' : 'blur(0px)',
            }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: i * 0.08,
              type: preset === 'bounce' ? 'spring' : 'tween',
              bounce: 0.45,
            }}
            className="inline-block mr-[0.28em]"
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    );
  }

  // fade-slide default
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Tag className={className}>{text}</Tag>
    </motion.div>
  );
}
