import { Gift, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { SurpriseType } from '../../types/celebration';
import { triggerCelebrationBurst } from '../effects/burstEffect';

interface InteractiveSurpriseProps {
  type: SurpriseType;
  hiddenMessage: string;
  recipientName: string;
  primaryColor?: string;
  secondaryColor?: string;
  onTrigger?: () => void;
}

export function InteractiveSurprise({
  type,
  hiddenMessage,
  recipientName,
  primaryColor = '#E879B9',
  secondaryColor = '#8B5CF6',
  onTrigger,
}: InteractiveSurpriseProps) {
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const [opened, setOpened] = useState(false);
  const [balloonsPopped, setBalloonsPopped] = useState(0);

  const handleOpen = () => {
    if (!opened) {
      setOpened(true);
      onTrigger?.();
      triggerCelebrationBurst('confetti', primaryColor, secondaryColor);
    }
  };

  if (type === 'birthday-cake') {
    const allOut = candlesLit.every((c) => !c);
    const blowCandle = (idx: number) => {
      setCandlesLit((prev) => {
        const next = prev.map((v, i) => (i === idx ? false : v));
        if (next.every((c) => !c)) {
          onTrigger?.();
          triggerCelebrationBurst('sparkles', primaryColor, secondaryColor);
        }
        return next;
      });
    };

    return (
      <div className="flex flex-col items-center rounded-3xl border border-white/15 bg-white/[0.04] p-8 text-center backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
          Interactive Birthday Cake
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold">
          {allOut ? `Wish Granted, ${recipientName}!` : 'Tap each candle to blow it out'}
        </h3>

        <div className="mt-8 flex items-end justify-center gap-4">
          {candlesLit.map((lit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => blowCandle(idx)}
              aria-label={lit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
              className="group flex flex-col items-center focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg p-1"
            >
              <motion.div
                animate={lit ? { scale: [1, 1.2, 0.95, 1], opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.9, repeat: lit ? Infinity : 0 }}
                className="mb-1 h-5 w-3 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 shadow-[0_0_16px_#fbbf24]"
              />
              <div
                className="h-12 w-3 rounded-t-sm"
                style={{ backgroundColor: idx % 2 === 0 ? primaryColor : secondaryColor }}
              />
            </button>
          ))}
        </div>
        <div className="h-14 w-56 rounded-t-2xl border-t-4 border-pink-200/80 bg-gradient-to-b from-pink-400/80 to-purple-600/80 shadow-lg" />
        <div className="h-4 w-64 rounded-full bg-white/20" />

        {allOut && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-2xl border border-white/15 bg-white/10 px-6 py-4 text-sm text-white"
          >
            {hiddenMessage || `May every single wish you make today come true, ${recipientName}!`}
          </motion.div>
        )}
      </div>
    );
  }

  if (type === 'balloon-release') {
    return (
      <div className="flex flex-col items-center rounded-3xl border border-white/15 bg-white/[0.04] p-8 text-center backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
          Tap-to-Release Balloons
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold">Release Celebration Balloons!</h3>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {['🎈', '🎉', '✨', '🥳'].map((emoji, idx) => (
            <motion.button
              key={idx}
              type="button"
              whileHover={{ scale: 1.15, y: -6 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setBalloonsPopped((c) => c + 1);
                onTrigger?.();
                triggerCelebrationBurst('confetti', primaryColor, secondaryColor);
              }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl shadow-lg hover:bg-white/20"
            >
              {emoji}
            </motion.button>
          ))}
        </div>
        {balloonsPopped > 0 && (
          <p className="mt-5 text-sm text-white/80">
            {hiddenMessage || `You released ${balloonsPopped} celebration bursts!`}
          </p>
        )}
      </div>
    );
  }

  // gift-box / hidden-message / surprise-photo default
  return (
    <div className="flex flex-col items-center rounded-3xl border border-white/15 bg-white/[0.04] p-8 text-center backdrop-blur-xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
        Interactive Surprise
      </p>
      <h3 className="mt-2 font-display text-2xl font-bold">
        {opened ? 'A Special Note for You' : 'Tap to Open Your Surprise'}
      </h3>

      {!opened ? (
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.07, rotate: [0, -3, 3, 0] }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 flex h-28 w-28 items-center justify-center rounded-3xl border border-white/20 shadow-2xl focus:outline-none focus:ring-2 focus:ring-white/60"
          style={{ background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})` }}
          aria-label="Open surprise gift"
        >
          <Gift className="h-12 w-12 text-white" />
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 max-w-lg rounded-2xl border border-white/20 bg-white/10 p-6 text-base leading-relaxed text-white shadow-xl"
        >
          <Sparkles className="mx-auto mb-3 h-6 w-6 text-amber-300" />
          {hiddenMessage || `You deserve all the happiness in the world, ${recipientName}!`}
        </motion.div>
      )}
    </div>
  );
}
