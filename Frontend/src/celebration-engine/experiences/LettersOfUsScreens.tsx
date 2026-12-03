import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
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

export function LettersOfUsScreens({
  screenIndex,
  config,
  primary,
  secondary,
  onNext,
  onReplay,
  onStartAudio,
}: ScreenProps) {
  const [selectedFrame, setSelectedFrame] = useState<number | null>(null);
  const [jarHearts, setJarHearts] = useState(5);
  const [revealed, setRevealed] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const media = config.media?.length
    ? config.media
    : [
        {
          id: 'l1',
          url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
          caption: 'Golden Sunset',
          altText: 'Sunset',
          order: 0,
          animation: { entrance: 'fade-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
        {
          id: 'l2',
          url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
          caption: 'Our Chapter',
          altText: 'Chapter',
          order: 1,
          animation: { entrance: 'fade-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
        {
          id: 'l3',
          url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
          caption: 'Starry Night',
          altText: 'Night',
          order: 2,
          animation: { entrance: 'fade-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
      ];

  const heroImg = media[0]?.url;

  // 01: Opening Hook
  if (screenIndex === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-[0.35em]"
          style={{ color: primary }}
        >
          01 • StoryBox Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4 max-w-md font-serif-editorial text-3xl font-bold leading-snug sm:text-4xl"
        >
          What if a gift could tell your entire story?
        </motion.h2>
        <div className="my-5 flex items-center gap-3 text-white/40">
          <span className="h-px w-12 bg-white/25" />
          <Heart className="h-4 w-4" style={{ color: primary }} />
          <span className="h-px w-12 bg-white/25" />
        </div>
        <button
          type="button"
          onClick={() => {
            onStartAudio();
            onNext();
          }}
          className="rounded-full px-8 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-xl transition hover:scale-105"
          style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
        >
          Open Story →
        </button>
      </div>
    );
  }

  // 02: Not Just A Gift — Cover
  if (screenIndex === 1) {
    return (
      <div className="flex h-full w-full items-center justify-center p-5">
        <div className="grid w-full max-w-2xl items-center gap-6 sm:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/50 shadow-2xl">
            <img src={heroImg} alt="Story Cover" className="h-64 w-full object-cover opacity-75 sm:h-72" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
              <div className="font-script text-4xl font-bold sm:text-5xl" style={{ color: primary }}>
                Letters Of Us
              </div>
              <p className="mt-1 text-xs text-white/75">For {config.recipient?.name}</p>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <p className="text-xs uppercase tracking-[0.25em] text-white/50">02 • Chapter One</p>
            <h3 className="mt-2 font-serif-editorial text-2xl font-bold">NOT JUST A GIFT...</h3>
            <p className="mt-2 text-xs text-white/70">{config.content?.introduction}</p>
            <button
              type="button"
              onClick={onNext}
              className="mt-5 rounded-full px-6 py-2.5 text-xs font-semibold text-white"
              style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
            >
              View Memories →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 03: Your Memories (6-Frame Illuminated Grid)
  if (screenIndex === 2) {
    const six = Array.from({ length: 6 }, (_, i) => media[i % media.length]);
    return (
      <div className="flex h-full w-full items-center justify-center p-5">
        <div className="grid w-full max-w-2xl items-center gap-6 sm:grid-cols-[0.8fr_1.5fr]">
          <div className="text-center sm:text-left">
            <p className="text-xs uppercase tracking-[0.25em] text-white/50">03 • Gallery</p>
            <h3 className="mt-2 font-serif-editorial text-3xl font-bold">
              YOUR <span style={{ color: primary }}>MEMORIES.</span>
            </h3>
            <p className="mt-2 text-xs text-white/65">
              {selectedFrame !== null
                ? six[selectedFrame]?.caption || `Memory #${selectedFrame + 1}`
                : 'Tap any photo frame to spotlight it.'}
            </p>
            <button
              type="button"
              onClick={onNext}
              className="mt-5 rounded-full px-6 py-2.5 text-xs font-semibold text-white"
              style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
            >
              Read Your Words →
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-black/50 p-3">
            {six.map((m, idx) => (
              <button
                key={`${m.id}-${idx}`}
                type="button"
                onClick={() => setSelectedFrame(idx)}
                className={`overflow-hidden rounded-lg border transition ${
                  selectedFrame === idx ? 'scale-105 border-amber-400' : 'border-white/15 hover:opacity-90'
                }`}
              >
                <img src={m.url} alt={m.altText} className="h-20 w-full object-cover sm:h-24" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 04: Your Words + Interactive Glowing Jar of Hearts
  if (screenIndex === 3) {
    return (
      <div className="flex h-full w-full items-center justify-center p-5">
        <div className="grid w-full max-w-2xl items-center gap-6 sm:grid-cols-[1.3fr_0.9fr]">
          <div className="rounded-2xl border border-white/15 bg-black/55 p-6">
            <h3 className="font-script text-2xl" style={{ color: primary }}>
              A Letter For You
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-white/85 sm:text-sm">
              {config.content?.message?.slice(0, 220)}
            </p>
            <p className="mt-3 font-script text-lg" style={{ color: primary }}>
              Forever Yours, {config.sender?.name || 'Me'} ♡
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => {
                setJarHearts((c) => c + 1);
                triggerCelebrationBurst('hearts', primary, secondary);
              }}
              className="group relative flex h-36 w-28 flex-col items-center justify-end rounded-b-3xl rounded-t-xl border-2 border-amber-300/40 bg-amber-500/10 p-3 shadow-[0_0_30px_rgba(245,158,11,0.25)] transition hover:scale-105"
            >
              <div className="flex flex-wrap justify-center gap-1">
                {Array.from({ length: Math.min(jarHearts, 10) }).map((_, i) => (
                  <Heart key={i} className="h-3.5 w-3.5 fill-current text-rose-400" />
                ))}
              </div>
              <span className="mt-2 text-[10px] text-amber-200/80">Tap Jar ({jarHearts})</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="mt-5 rounded-full px-6 py-2.5 text-xs font-semibold text-white"
              style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
            >
              See Your Story →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 05: Your Story Countdown
  if (screenIndex === 4) {
    const target = config.recipient?.date ? new Date(config.recipient.date).getTime() : Date.now() + 25 * 86400000;
    const diff = Math.max(0, target - now);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-white/55">05 • The Beginning Of Forever</p>
        <h3 className="mt-2 font-script text-4xl font-bold" style={{ color: primary }}>
          Your Story
        </h3>
        <div className="mt-6 grid grid-cols-4 gap-3 rounded-2xl border border-white/15 bg-black/55 px-6 py-4">
          {[
            ['DAYS', d],
            ['HRS', h],
            ['MIN', m],
            ['SEC', s],
          ].map(([label, val]) => (
            <div key={String(label)}>
              <div className="font-display text-2xl font-bold tabular-nums sm:text-3xl">
                {String(val).padStart(2, '0')}
              </div>
              <div className="text-[10px] tracking-widest text-white/50">{label}</div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={onNext}
          className="mt-6 rounded-full px-7 py-2.5 text-xs font-semibold text-white"
          style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
        >
          Continue to Finale →
        </button>
      </div>
    );
  }

  // 06: "Click Me" Glowing Keepsake Reveal
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <p className="text-[11px] uppercase tracking-[0.35em] text-white/60">MADE WITH ENDLESS LOVE ♥</p>
      {!revealed ? (
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setRevealed(true);
            triggerCelebrationBurst('sparkles', primary, secondary);
          }}
          className="my-6 font-script text-6xl font-bold drop-shadow-[0_0_24px_rgba(245,158,11,0.7)] sm:text-7xl"
          style={{ color: primary }}
        >
          Click Me
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="my-6 max-w-md rounded-2xl border border-amber-400/35 bg-black/60 p-6"
        >
          <Sparkles className="mx-auto mb-2 h-6 w-6 text-amber-300" />
          <p className="text-sm leading-relaxed text-white">
            {config.content?.hiddenSurpriseMessage || config.content?.closingMessage}
          </p>
        </motion.div>
      )}
      <button
        type="button"
        onClick={() => {
          setRevealed(false);
          onReplay();
        }}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs hover:bg-white/20"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Replay Story
      </button>
    </div>
  );
}
