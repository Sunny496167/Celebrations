import { motion } from 'motion/react';

export function AnimatedSparkleBadge({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      className={`h-10 w-10 ${className}`}
      fill="none"
      initial={{ rotate: -8, scale: 0.9 }}
      animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.path
        d="M32 6L37.5 24.5L56 30L37.5 35.5L32 54L26.5 35.5L8 30L26.5 24.5L32 6Z"
        fill="url(#sparkleGrad)"
        stroke="#FDE68A"
        strokeWidth="1.5"
      />
      <motion.circle
        cx="50"
        cy="14"
        r="3"
        fill="#F472B6"
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <defs>
        <linearGradient id="sparkleGrad" x1="8" y1="6" x2="56" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F472B6" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
