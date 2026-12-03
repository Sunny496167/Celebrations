import { ChevronLeft, ChevronRight, Play, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

interface PreviewCard {
  id: string;
  tag: string;
  scriptTitle: string;
  recipient: string;
  image: string;
  demoSlug: string;
  accent: string;
}

const CARDS: PreviewCard[] = [
  {
    id: 'birthday',
    tag: 'Birthday',
    scriptTitle: 'Happy Birthday',
    recipient: 'Rahul 🎂',
    image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80',
    demoSlug: '/c/rahul-birthday-2026',
    accent: '#F04CA8',
  },
  {
    id: 'new-year',
    tag: 'New Year',
    scriptTitle: 'Happy New Year',
    recipient: '2027 ✨',
    image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=900&q=80',
    demoSlug: '/c/new-year-2027-countdown',
    accent: '#38BDF8',
  },
  {
    id: 'anniversary',
    tag: 'Anniversary',
    scriptTitle: 'Happy Anniversary',
    recipient: 'Forever ❤️',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
    demoSlug: '/c/rahul-birthday-2026',
    accent: '#FF9B62',
  },
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const prefersReduced = useReducedMotion();

  const prev = () => setActive((i) => (i - 1 + CARDS.length) % CARDS.length);
  const next = () => setActive((i) => (i + 1) % CARDS.length);

  const getOffset = (idx: number) => {
    const diff = (idx - active + CARDS.length) % CARDS.length;
    if (diff === 0) return 0;
    if (diff === 1) return 1;
    return -1;
  };

  return (
    <div className="relative mx-auto flex h-[430px] w-full max-w-[520px] items-center justify-center sm:h-[470px]">
      {/* Floating ambient celebration accents */}
      {!prefersReduced && (
        <>
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-2 right-10 z-30 text-2xl"
          >
            👑
          </motion.div>
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -left-2 bottom-16 z-30 h-14 w-11 rounded-full bg-gradient-to-br from-[#F04CA8] to-[#A855F7] opacity-85 shadow-[0_0_25px_rgba(240,76,168,0.6)]"
          />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            className="pointer-events-none absolute right-2 bottom-12 z-30 text-xl text-[#FF9B62]"
          >
            ✨
          </motion.div>
        </>
      )}

      {/* 3D Layered Cards */}
      <div className="relative flex h-full w-full items-center justify-center perspective-[1200px]">
        {CARDS.map((card, idx) => {
          const offset = getOffset(idx);
          const isCenter = offset === 0;
          return (
            <motion.div
              key={card.id}
              onClick={() => (isCenter ? null : setActive(idx))}
              animate={{
                x: offset * 125,
                scale: isCenter ? 1 : 0.8,
                rotateY: offset * -14,
                zIndex: isCenter ? 20 : 10,
                opacity: isCenter ? 1 : 0.72,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className={`absolute h-[340px] w-[245px] overflow-hidden rounded-3xl border shadow-2xl sm:h-[380px] sm:w-[275px] ${
                isCenter
                  ? 'border-[#F04CA8]/80 shadow-[0_0_50px_rgba(240,76,168,0.45)]'
                  : 'cursor-pointer border-white/20'
              }`}
            >
              <img
                src={card.image}
                alt={`${card.tag} celebration preview`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#100B24] via-[#100B24]/35 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-center justify-between p-5 text-center">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
                  <Sparkles className="h-3 w-3 text-[#FF9B62]" /> {card.tag}
                </span>

                <div>
                  <div className="font-script text-3xl font-bold text-white drop-shadow-[0_2px_12px_rgba(240,76,168,0.7)] sm:text-4xl">
                    {card.scriptTitle}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-[#FF9B62]">
                    {card.recipient}
                  </div>
                </div>

                {isCenter ? (
                  <Link
                    to={card.demoSlug}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#F04CA8]"
                    aria-label={`Open ${card.tag} live preview`}
                  >
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </Link>
                ) : (
                  <div className="h-12" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Carousel Controls */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous preview"
        className="absolute left-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-[#170F30]/80 p-2.5 text-white backdrop-blur-md transition hover:border-[#F04CA8] hover:bg-[#F04CA8]/20"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next preview"
        className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-[#170F30]/80 p-2.5 text-white backdrop-blur-md transition hover:border-[#F04CA8] hover:bg-[#F04CA8]/20"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-1 left-1/2 z-30 flex -translate-x-1/2 gap-2">
        {CARDS.map((c, idx) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Show ${c.tag} preview`}
            className={`h-2 rounded-full transition-all ${
              idx === active ? 'w-6 bg-[#F04CA8]' : 'w-2 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
