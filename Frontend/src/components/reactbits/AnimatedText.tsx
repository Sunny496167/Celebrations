import { motion, useReducedMotion } from 'motion/react';
import type { TextAnimationPreset } from '../../types/celebration';

interface AnimatedTextProps {
  text: string;
  preset?: TextAnimationPreset;
  className?: string;
  primaryColor?: string;
  secondaryColor?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function AnimatedText({
  text,
  preset = 'word-reveal',
  className = '',
  primaryColor = '#E879B9',
  secondaryColor = '#8B5CF6',
  as = 'h1',
}: AnimatedTextProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  if (prefersReduced || preset === 'none') {
    return <Tag className={className}>{text}</Tag>;
  }

  if (preset === 'gradient-text') {
    return (
      <Tag
        className={`animate-gradient-text bg-clip-text text-transparent ${className}`}
        style={{
          backgroundImage: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor}, #ffffff, ${primaryColor})`,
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
