import { Gift, PartyPopper, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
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

export function PartyAndCountdownScreens({
  screenIndex,
  config,
  primary,
  secondary,
  onNext,
  onReplay,
  onStartAudio,
}: ScreenProps) {
  const [popped, setPopped] = useState([false, false, false, false]);
  const [giftOpen, setGiftOpen] = useState(false);
  const [fireworksCount, setFireworksCount] = useState(0);

  const isNewYear = config.category === 'new-year' || config.templateId === 'new-year-fireworks';
  const media = config.media?.length
    ? config.media
    : [
        {
          id: 'p1',
          url: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=800&q=80',
          caption: 'Celebration Night',
          altText: 'Fireworks',
          order: 0,
          animation: { entrance: 'zoom-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
        {
          id: 'p2',
          url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
          caption: 'Party Vibes',
          altText: 'Party',
          order: 1,
          animation: { entrance: 'zoom-in' as const, transition: 'fade' as const, durationMs: 700, delayMs: 50 },
        },
      ];

  // 01: VIP / Midnight Gate
  if (screenIndex === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <span
          className="rounded-full border px-4 py-1 text-[11px] font-bold uppercase tracking-[0.25em]"
          style={{ borderColor: `${primary}66`, color: primary }}
        >
          {isNewYear ? '01 • Midnight Countdown' : '01 • VIP Celebration Pass'}
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
          {isNewYear ? 'Ready for 2027?' : `You’re Invited, ${config.recipient?.name}!`}
        </h2>
        <p className="mt-3 max-w-md text-sm text-white/70">{config.content?.introduction}</p>
        <button
          type="button"
          onClick={() => {
            onStartAudio();
            triggerCelebrationBurst(isNewYear ? 'fireworks' : 'confetti', primary, secondary);
            onNext();
          }}
          className="mt-7 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white shadow-xl transition hover:scale-105"
          style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
        >
          <PartyPopper className="h-4 w-4" /> Enter Celebration
        </button>
      </div>
    );
  }

  // 02: Hero Banner
  if (screenIndex === 1) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <AnimatedText
          text={config.content?.title || `Happy ${config.category}, ${config.recipient?.name}!`}
          preset="gradient-text"
          primaryColor={primary}
          secondaryColor={secondary}
          className="font-display text-4xl font-bold sm:text-6xl"
        />
        <p className="mt-4 text-sm uppercase tracking-widest text-white/60">
          From {config.sender?.name || 'Your Friend'}
        </p>
        <button
          type="button"
          onClick={onNext}
          className="mt-8 rounded-full px-7 py-3 text-xs font-semibold text-white"
          style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
        >
          Explore Memories →
        </button>
      </div>
    );
  }

  // 03: Photo Showcase
  if (screenIndex === 2) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">03 • Highlights</p>
        <div className="mt-4 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
          {[0, 1, 2].map((i) => {
            const m = media[i % media.length];
            return (
              <motion.div
                key={`${m.id}-${i}`}
                whileHover={{ scale: 1.04 }}
                className="overflow-hidden rounded-2xl border border-white/15 bg-black/40"
              >
                <img src={m.url} alt={m.altText} className="h-40 w-full object-cover sm:h-48" />
                <div className="p-2 text-[11px] text-white/80">{m.caption || `Moment ${i + 1}`}</div>
              </motion.div>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onNext}
          className="mt-6 rounded-full px-7 py-2.5 text-xs font-semibold text-white"
          style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
        >
          Read Wishes →
        </button>
      </div>
    );
  }

  // 04: Interactive Balloon Pop / Fireworks Launch
  if (screenIndex === 3) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">
          04 • {isNewYear ? 'Launch Midnight Fireworks' : 'Pop Balloons for Wishes'}
        </p>
        {isNewYear ? (
          <>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                setFireworksCount((c) => c + 1);
                triggerCelebrationBurst('fireworks', primary, secondary);
              }}
              className="mt-6 rounded-3xl border border-white/20 px-10 py-6 font-display text-xl font-bold text-white shadow-2xl"
              style={{ background: `linear-gradient(135deg, ${primary}55, ${secondary}55)` }}
            >
              🎆 Tap to Launch Fireworks ({fireworksCount})
            </motion.button>
          </>
        ) : (
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {['🎈', '🎉', '🥳', '✨'].map((icon, idx) => (
              <motion.button
                key={idx}
                type="button"
                whileHover={{ y: -6, scale: 1.1 }}
                onClick={() => {
                  setPopped((prev) => prev.map((v, i) => (i === idx ? true : v)));
                  triggerCelebrationBurst('confetti', primary, secondary);
                }}
                className={`flex h-20 w-20 items-center justify-center rounded-2xl border text-3xl transition ${
                  popped[idx] ? 'border-emerald-400 bg-emerald-500/20' : 'border-white/20 bg-white/10'
                }`}
              >
                {popped[idx] ? '💥' : icon}
              </motion.button>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={onNext}
          className="mt-7 rounded-full px-7 py-2.5 text-xs font-semibold text-white"
          style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
        >
          Personal Message →
        </button>
      </div>
    );
  }

  // 05: Personal Message Card
  if (screenIndex === 4) {
    return (
      <div className="flex h-full w-full items-center justify-center p-6 text-center">
        <div className="max-w-lg rounded-3xl border border-white/15 bg-black/50 p-7 backdrop-blur-xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">05 • Celebration Note</p>
          <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">{config.content?.message}</p>
          <button
            type="button"
            onClick={onNext}
            className="mt-6 rounded-full px-7 py-2.5 text-xs font-semibold text-white"
            style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
          >
            Open Final Gift →
          </button>
        </div>
      </div>
    );
  }

  // 06: Gift Box Finale
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">06 • Final Surprise</p>
      {!giftOpen ? (
        <motion.button
          type="button"
          whileHover={{ scale: 1.08, rotate: [0, -4, 4, 0] }}
          onClick={() => {
            setGiftOpen(true);
            triggerCelebrationBurst('confetti', primary, secondary);
          }}
          className="my-6 flex h-28 w-28 items-center justify-center rounded-3xl shadow-2xl"
          style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
        >
          <Gift className="h-12 w-12 text-white" />
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="my-6 max-w-md rounded-2xl border border-white/20 bg-black/55 p-6"
        >
          <Sparkles className="mx-auto mb-2 h-6 w-6 text-amber-300" />
          <p className="text-sm text-white">{config.content?.hiddenSurpriseMessage || config.content?.closingMessage}</p>
        </motion.div>
      )}
      <button
        type="button"
        onClick={() => {
          setGiftOpen(false);
          onReplay();
        }}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs hover:bg-white/20"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Replay
      </button>
    </div>
  );
}
