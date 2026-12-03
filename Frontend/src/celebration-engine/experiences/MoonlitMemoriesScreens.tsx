import { Heart, Lock, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { AnimatedText } from '../../components/reactbits/AnimatedText';
import type { CelebrationConfig } from '../../types/celebration';
import { triggerCelebrationBurst } from '../effects/burstEffect';

interface ScreenProps {
  screenIndex: number;
  config: CelebrationConfig;
  primary: string;
  secondary: string;
  onNext: () => void;
  onReplay: () => void;
  onStartAudio: () => void;
}

export function MoonlitMemoriesScreens({
  screenIndex,
  config,
  primary,
  secondary,
  onNext,
  onReplay,
  onStartAudio,
}: ScreenProps) {
  const [guestName, setGuestName] = useState(config.recipient?.name || 'Special Someone');
  const [activePolaroid, setActivePolaroid] = useState<number | null>(null);
  const [slidePlaying, setSlidePlaying] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);
  const [candles, setCandles] = useState([true, true, true, true, true]);

  const media = config.media?.length
    ? config.media
    : [
        {
          id: 'm1',
          url: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=800&q=80',
          caption: 'Our Smile',
          altText: 'Smile',
          order: 0,
          animation: { entrance: 'zoom-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
        {
          id: 'm2',
          url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
          caption: 'Favourite Moment',
          altText: 'Moment',
          order: 1,
          animation: { entrance: 'fade-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
        {
          id: 'm3',
          url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
          caption: 'Together Forever',
          altText: 'Forever',
          order: 2,
          animation: { entrance: 'zoom-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
        {
          id: 'm4',
          url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
          caption: 'My Happy Place',
          altText: 'Happy Place',
          order: 3,
          animation: { entrance: 'fade-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
      ];

  useEffect(() => {
    if (screenIndex !== 3 || !slidePlaying || media.length <= 1) return;
    const id = window.setInterval(() => setSlideIdx((i) => (i + 1) % media.length), 2400);
    return () => clearInterval(id);
  }, [screenIndex, slidePlaying, media.length]);

  const cardStyle = {
    borderColor: `${primary}66`,
    boxShadow: `0 0 36px ${primary}28, inset 0 0 24px ${primary}14`,
  };

  // Screen 01: Access Our World
  if (screenIndex === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center p-4">
        <div
          className="w-full max-w-md rounded-3xl border bg-black/45 p-7 text-center backdrop-blur-xl"
          style={cardStyle}
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
            style={{ backgroundColor: `${primary}25` }}
          >
            <Heart className="h-6 w-6 fill-current" style={{ color: primary }} />
          </motion.div>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/60">01 • Access Our World</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-wide">ENTER YOUR WORLD</h2>
          <input
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Your name"
            className="mt-5 w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-center text-sm text-white focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              onStartAudio();
              triggerCelebrationBurst('hearts', primary, secondary);
              onNext();
            }}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
            style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
          >
            <Lock className="h-4 w-4" /> Unlock Surprise
          </button>
        </div>
      </div>
    );
  }

  // Screen 02: Hero Reveal
  if (screenIndex === 1) {
    return (
      <div className="flex h-full w-full items-center justify-center p-4 text-center">
        <div className="w-full max-w-lg rounded-3xl border bg-black/40 p-8 backdrop-blur-xl" style={cardStyle}>
          <div className="flex justify-center gap-2 text-lg" style={{ color: primary }}>
            <span>♥</span><span>✦</span><span>♥</span>
          </div>
          <p className="mt-2 text-[11px] uppercase tracking-[0.28em] text-white/60">
            {config.recipient?.date || 'A SPECIAL CELEBRATION'}
          </p>
          <AnimatedText
            text={`Happy ${config.category.replace(/-/g, ' ')}, ${guestName}`}
            preset="glow"
            primaryColor={primary}
            secondaryColor={secondary}
            className="mt-3 font-script text-4xl font-bold sm:text-5xl"
          />
          <p className="mt-4 text-sm text-white/75">{config.content?.introduction}</p>
          <button
            type="button"
            onClick={onNext}
            className="mt-6 rounded-full px-8 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-105"
            style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
          >
            Unfold Love →
          </button>
        </div>
      </div>
    );
  }

  // Screen 03: Precious Memories (Interactive Polaroids)
  if (screenIndex === 2) {
    const four = [0, 1, 2, 3].map((i) => media[i % media.length]);
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-white/60">03 • Tap a Polaroid to Highlight</p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-wider">PRECIOUS MEMORIES</h2>

        <div className="mt-5 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
          {four.map((m, idx) => {
            const isActive = activePolaroid === idx;
            return (
              <motion.button
                key={`${m.id}-${idx}`}
                type="button"
                onClick={() => setActivePolaroid(isActive ? null : idx)}
                whileHover={{ y: -6, rotate: 0 }}
                animate={{
                  scale: isActive ? 1.08 : 1,
                  rotate: isActive ? 0 : idx % 2 === 0 ? -3 : 3,
                }}
                className="rounded-xl bg-white p-2 pb-4 text-center text-[#2b1020] shadow-xl"
              >
                <img src={m.url} alt={m.altText} className="aspect-square w-full rounded-lg object-cover" />
                <div className="mt-2 font-script text-sm font-bold leading-tight">
                  {m.caption || `Memory ${idx + 1}`}
                </div>
              </motion.button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="mt-6 rounded-full px-7 py-2.5 text-xs font-semibold text-white"
          style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
        >
          Watch Our Story →
        </button>
      </div>
    );
  }

  // Screen 04: Our Special Video / Animated Slideshow
  if (screenIndex === 3) {
    const current = media[slideIdx % media.length];
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
        <div className="w-full max-w-lg rounded-3xl border bg-black/45 p-6 backdrop-blur-xl" style={cardStyle}>
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">04 • Our Special Reel</p>
          <h2 className="mt-1 font-display text-xl font-bold">OUR SPECIAL MOMENTS</h2>

          <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl border border-white/15">
            <motion.img
              key={current.id + slideIdx}
              src={current.url}
              alt={current.altText}
              initial={{ scale: 1.08, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <button
              type="button"
              onClick={() => setSlidePlaying((p) => !p)}
              className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-xl"
              style={{ backgroundColor: primary }}
              aria-label={slidePlaying ? 'Pause reel' : 'Play reel'}
            >
              {slidePlaying ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
            </button>
            <div className="absolute bottom-3 inset-x-4 text-xs font-medium text-white/90">
              {current.caption || 'Sunset • Together'}
            </div>
          </div>

          <button
            type="button"
            onClick={onNext}
            className="mt-5 rounded-full px-7 py-2.5 text-xs font-semibold text-white"
            style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
          >
            Read Letter From Heart →
          </button>
        </div>
      </div>
    );
  }

  // Screen 05: A Letter From The Heart
  if (screenIndex === 4) {
    return (
      <div className="flex h-full w-full items-center justify-center p-4 text-center">
        <div className="w-full max-w-lg rounded-3xl border bg-black/45 p-7 backdrop-blur-xl" style={cardStyle}>
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">05 • A Letter From The Heart</p>
          <div className="mt-4 rounded-2xl border border-white/15 bg-white/[0.03] p-5">
            <AnimatedText
              text={config.content?.message?.slice(0, 260) || 'Every day with you feels like a gift I never want to unwrap too fast.'}
              preset="fade-slide"
              className="font-script text-2xl leading-relaxed text-white sm:text-3xl"
              as="p"
            />
            <div className="mt-3 text-sm" style={{ color: primary }}>
              ♥ — {config.sender?.name || 'Yours'}
            </div>
          </div>
          <button
            type="button"
            onClick={onNext}
            className="mt-5 rounded-full px-7 py-2.5 text-xs font-semibold text-white"
            style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
          >
            Open Final Surprise →
          </button>
        </div>
      </div>
    );
  }

  // Screen 06: The Final Surprise (Interactive Candle Cake)
  const allOut = candles.every((c) => !c);
  return (
    <div className="flex h-full w-full items-center justify-center p-4 text-center">
      <div className="w-full max-w-lg rounded-3xl border bg-black/45 p-7 backdrop-blur-xl" style={cardStyle}>
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">06 • The Final Surprise</p>
        <h2 className="mt-1 font-script text-3xl font-bold sm:text-4xl">
          {allOut ? `Wish Granted, ${guestName}! ✨` : 'Tap Candles to Blow Out'}
        </h2>

        <div className="mt-6 flex items-end justify-center gap-3">
          {candles.map((lit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() =>
                setCandles((prev) => {
                  const next = prev.map((v, i) => (i === idx ? false : v));
                  if (next.every((c) => !c)) triggerCelebrationBurst('confetti', primary, secondary);
                  return next;
                })
              }
              className="flex flex-col items-center p-1"
            >
              <motion.div
                animate={lit ? { scale: [1, 1.25, 0.95, 1], opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.8, repeat: lit ? Infinity : 0 }}
                className="mb-1 h-4 w-2.5 rounded-full bg-amber-300 shadow-[0_0_14px_#fbbf24]"
              />
              <div className="h-10 w-2.5 rounded-t-sm" style={{ backgroundColor: primary }} />
            </button>
          ))}
        </div>
        <div className="mx-auto h-10 w-44 rounded-t-2xl" style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }} />

        {allOut && (
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-sm text-white/90">
            <Sparkles className="mr-1 inline h-4 w-4 text-amber-300" />
            {config.content?.hiddenSurpriseMessage || config.content?.closingMessage}
          </motion.p>
        )}

        <button
          type="button"
          onClick={() => {
            setCandles([true, true, true, true, true]);
            onReplay();
          }}
          className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-medium hover:bg-white/20"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Replay Experience
        </button>
      </div>
    </div>
  );
}
