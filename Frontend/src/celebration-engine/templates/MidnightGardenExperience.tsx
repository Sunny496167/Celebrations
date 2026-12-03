import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  Mail,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { CelebrationConfig, MusicTrack } from '../../types/celebration';
import { audioEngine } from '../audio/AudioEngine';
import { triggerCelebrationBurst } from '../effects/burstEffect';

interface MidnightGardenExperienceProps {
  config: CelebrationConfig;
  tracks?: MusicTrack[];
  isPreview?: boolean;
}

const FALLBACK_PHOTOS = [
  {
    id: 'mg-1',
    url: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80',
    caption: 'A golden moment under the stars',
    altText: 'Birthday celebration cake',
  },
  {
    id: 'mg-2',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
    caption: 'Lanterns, laughter, and warm wishes',
    altText: 'Celebration balloons',
  },
  {
    id: 'mg-3',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
    caption: 'Sparklers lighting up the midnight sky',
    altText: 'Sparklers at night',
  },
  {
    id: 'mg-4',
    url: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=80',
    caption: 'Make a wish and blow out the candles',
    altText: 'Glowing birthday candles',
  },
  {
    id: 'mg-5',
    url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
    caption: 'Sunset dreams and timeless memories',
    altText: 'Sunset silhouette',
  },
];

export function MidnightGardenExperience({
  config,
  tracks = [],
  isPreview = false,
}: MidnightGardenExperienceProps) {
  const prefersReduced = useReducedMotion();
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [candles, setCandles] = useState([true, true, true, true, true]);

  const primary = config.theme?.tokens?.primary || '#F472B6';
  const secondary = config.theme?.tokens?.secondary || '#818CF8';
  const recipientName = config.recipient?.displayName || config.recipient?.name || 'Special Someone';
  const senderName = config.sender?.name || 'Someone Who Cares';
  const photos = config.media?.length ? config.media : FALLBACK_PHOTOS;
  const activeTrack = tracks.find((t) => t.id === config.music?.trackId);

  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  const startMusic = () => {
    if (!config.music?.enabled) return;
    if (!audioPlaying) {
      audioEngine.start(
        activeTrack?.synthPreset ?? 'birthday',
        muted ? 0 : config.music.volume ?? 0.45,
        config.music.loop ?? true,
        config.music.fadeIn ?? true
      );
      setAudioPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioPlaying) {
      audioEngine.stop();
      setAudioPlaying(false);
    } else {
      startMusic();
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioEngine.setVolume(next ? 0 : config.music?.volume ?? 0.45);
  };

  const handleStartCelebration = () => {
    startMusic();
    triggerCelebrationBurst('confetti', primary, secondary);
    const el = document.getElementById('mg-memories');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const allCandlesOut = candles.every((c) => !c);

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden bg-[#0B1026] text-white"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(11,16,38,0.45) 0%, rgba(11,16,38,0.58) 50%, rgba(11,16,38,0.72) 100%), url('/assets/midnight-garden-bg.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        backgroundAttachment: isPreview ? 'scroll' : 'fixed',
      }}
    >
      {/* Floating Cherry Blossom Petals & Twinkling Stars */}
      {!prefersReduced && (
        <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ y: -30, x: `${(i * 7.5) % 100}vw`, opacity: 0 }}
              animate={{
                y: ['0vh', '105vh'],
                x: [`${(i * 7.5) % 100}vw`, `${((i * 7.5 + 8) % 100)}vw`],
                rotate: [0, 360],
                opacity: [0, 0.85, 0],
              }}
              transition={{
                duration: 10 + (i % 5) * 2.5,
                repeat: Infinity,
                delay: i * 0.8,
                ease: 'linear',
              }}
              className="absolute text-xs text-pink-300/80"
            >
              {i % 3 === 0 ? '🌸' : '✦'}
            </motion.span>
          ))}
        </div>
      )}

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/15 bg-[#0B1026]/65 px-4 py-3 backdrop-blur-xl sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <span className="font-script text-xl font-bold text-pink-300">Midnight Garden</span>

          <nav className="hidden items-center gap-5 text-xs font-medium text-white/85 sm:flex">
            {[
              ['Home', 'mg-home'],
              ['Memories', 'mg-memories'],
              ['Timeline', 'mg-timeline'],
              ['Message', 'mg-message'],
              ['Surprise', 'mg-surprise'],
            ].map(([label, target]) => (
              <button
                key={target}
                type="button"
                onClick={() => scrollToSection(target)}
                className="transition hover:text-pink-300"
              >
                {label}
              </button>
            ))}
          </nav>

          {config.music?.enabled && (
            <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 p-1">
              <button
                type="button"
                onClick={toggleMusic}
                aria-label={audioPlaying ? 'Pause music' : 'Play music'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15"
              >
                {audioPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute music' : 'Mute music'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/15"
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="relative z-20 mx-auto max-w-5xl space-y-24 px-4 pb-28 pt-12 sm:px-6">
        {/* 3. HERO SECTION */}
        <section id="mg-home" className="grid items-center gap-10 pt-4 text-center md:grid-cols-[1.2fr_0.9fr] md:text-left">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/35 bg-[#0B1026]/65 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-pink-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              {config.recipient?.date || 'Under the Moonlit Sky'}
            </span>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Happy Birthday,
            </h1>
            <div
              className="mt-1 font-script text-5xl font-bold sm:text-7xl"
              style={{
                color: primary,
                textShadow: `0 0 28px ${primary}AA, 0 0 60px ${secondary}66`,
              }}
            >
              {recipientName}
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E2D4F0] sm:text-base">
              {config.content?.introduction ||
                'May your night shine as bright as the moonlit lanterns and cherry blossoms.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <button
                type="button"
                onClick={handleStartCelebration}
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(244,114,182,0.55)] transition hover:scale-105"
                style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
              >
                <Sparkles className="h-4 w-4" /> Start the Celebration
              </button>
            </div>
          </motion.div>

          {/* Hero Polaroid Frame */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, rotate: 3, scale: 0.95 }}
            animate={{ opacity: 1, rotate: 2, scale: 1 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            className="mx-auto w-64 rounded-2xl bg-[#FFFDF9] p-3 pb-6 text-center text-[#1E1B4B] shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:w-72"
          >
            <img
              src={photos[0]?.url}
              alt={photos[0]?.altText || recipientName}
              className="aspect-[4/4.5] w-full rounded-xl object-cover"
            />
            <p className="mt-3 font-script text-2xl font-bold text-pink-600">
              {photos[0]?.caption || `Celebrating ${recipientName}`}
            </p>
          </motion.div>
        </section>

        {/* 5. MEMORIES SECTION (Polaroid Carousel) */}
        <section id="mg-memories" className="scroll-mt-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-pink-300">Polaroid Gallery</p>
            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Cherished Memories</h2>
          </div>

          <div className="mt-8 flex flex-col items-center">
            <div className="grid w-full max-w-3xl items-center gap-4 sm:grid-cols-3">
              {[-1, 0, 1].map((offset) => {
                const idx = (activePhoto + offset + photos.length) % photos.length;
                const item = photos[idx];
                const isCenter = offset === 0;
                return (
                  <motion.button
                    key={`${item.id}-${idx}-${offset}`}
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    whileHover={{ scale: isCenter ? 1.04 : 0.96, rotate: 0 }}
                    animate={{
                      scale: isCenter ? 1.02 : 0.9,
                      rotate: offset === -1 ? -4 : offset === 1 ? 4 : 0,
                      opacity: isCenter ? 1 : 0.72,
                    }}
                    className={`rounded-2xl bg-[#FFFDF9] p-2.5 pb-5 text-center text-[#1E1B4B] shadow-2xl transition ${
                      isCenter ? 'ring-4 ring-pink-400/70' : 'hidden sm:block'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.altText}
                      loading="lazy"
                      className="aspect-[4/4.2] w-full rounded-xl object-cover"
                    />
                    <p className="mt-2.5 font-script text-lg font-bold leading-tight text-slate-800">
                      {item.caption || `Memory ${idx + 1}`}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {photos.length > 1 && (
              <div className="mt-6 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setActivePhoto((i) => (i - 1 + photos.length) % photos.length)}
                  aria-label="Previous memory"
                  className="rounded-full border border-white/25 bg-[#0B1026]/70 p-2.5 text-white hover:bg-pink-500/30"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex gap-1.5">
                  {photos.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePhoto(idx)}
                      aria-label={`Select memory ${idx + 1}`}
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: idx === activePhoto ? 22 : 8,
                        backgroundColor: idx === activePhoto ? primary : 'rgba(255,255,255,0.35)',
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActivePhoto((i) => (i + 1) % photos.length)}
                  aria-label="Next memory"
                  className="rounded-full border border-white/25 bg-[#0B1026]/70 p-2.5 text-white hover:bg-pink-500/30"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* TIMELINE / QUOTES SECTION */}
        <section id="mg-timeline" className="scroll-mt-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">Starlight Notes</p>
            <h2 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Wishes & Moments</h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(config.content?.quotes?.length
              ? config.content.quotes
              : [
                  'May every lantern in the sky carry a wish for your happiness.',
                  'Here is to another year of laughter, adventure, and magic.',
                  'You deserve all the love this universe can offer.',
                ]
            ).map((quote, idx) => (
              <motion.div
                key={idx}
                initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-pink-300/25 bg-[#0B1026]/70 p-6 backdrop-blur-xl shadow-[0_0_25px_rgba(129,140,248,0.2)]"
              >
                <div className="text-xs font-bold text-pink-300">0{idx + 1} • Starlight Wish</div>
                <p className="mt-2 font-serif-editorial text-sm italic leading-relaxed text-white/90">“{quote}”</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6. SPECIAL MESSAGE SECTION (Envelope Opening Animation) */}
        <section id="mg-message" className="scroll-mt-20">
          <div className="mx-auto max-w-2xl rounded-3xl border border-pink-300/30 bg-[#0B1026]/75 p-6 text-center backdrop-blur-xl sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-pink-300">Special Message</p>
            <h2 className="mt-1 font-display text-3xl font-bold">A Birthday Letter for You</h2>

            <AnimatePresence mode="wait">
              {!letterOpen ? (
                <motion.button
                  key="envelope-closed"
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setLetterOpen(true)}
                  className="mx-auto mt-7 flex flex-col items-center rounded-2xl border border-amber-300/40 bg-gradient-to-br from-pink-500/25 to-indigo-500/25 px-10 py-8 shadow-xl"
                >
                  <Mail className="h-12 w-12 text-amber-300" />
                  <span className="mt-3 font-script text-2xl text-white">Tap to Open Letter</span>
                </motion.button>
              ) : (
                <motion.div
                  key="envelope-open"
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="mt-6 rounded-2xl border border-amber-200/50 bg-[#FFF9F0] p-6 text-left text-[#2D1B2E] shadow-2xl sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-pink-200 pb-3">
                    <span className="font-script text-2xl font-bold text-pink-700">Dear {recipientName},</span>
                    <span className="text-lg">🌸</span>
                  </div>
                  <p className="mt-4 whitespace-pre-line font-serif-editorial text-sm leading-relaxed sm:text-base">
                    {config.content?.message}
                  </p>
                  <div className="mt-6 flex items-center justify-between pt-3">
                    <span className="font-script text-2xl font-bold text-pink-700">
                      {config.content?.closingMessage || `With love, ${senderName}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLetterOpen(false)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-800"
                    >
                      Fold Letter
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 7. SURPRISE GIFT & MAKE A WISH SECTION */}
        <section id="mg-surprise" className="scroll-mt-20 grid gap-6 md:grid-cols-2">
          {/* 3D-Style Gift Box */}
          <div className="flex flex-col items-center justify-between rounded-3xl border border-pink-300/30 bg-[#0B1026]/75 p-7 text-center backdrop-blur-xl">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-300">Surprise Gift</p>
              <h3 className="mt-1 font-display text-2xl font-bold">Tap to Unwrap</h3>
            </div>

            {!giftOpen ? (
              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: [0, -3, 3, 0] }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setGiftOpen(true);
                  triggerCelebrationBurst('confetti', primary, secondary);
                }}
                className="my-8 flex h-28 w-28 items-center justify-center rounded-3xl shadow-[0_0_35px_rgba(244,114,182,0.6)]"
                style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
                aria-label="Open Surprise Gift"
              >
                <Gift className="h-12 w-12 text-white" />
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="my-5 space-y-3 rounded-2xl border border-white/20 bg-white/10 p-5"
              >
                <Heart className="mx-auto h-6 w-6 fill-current text-pink-400" />
                <p className="text-sm leading-relaxed text-white">
                  {config.content?.hiddenSurpriseMessage ||
                    `A very special surprise awaits you, ${recipientName}!`}
                </p>
                <button
                  type="button"
                  onClick={() => setGiftOpen(false)}
                  className="inline-flex items-center gap-1 text-xs text-pink-200 hover:underline"
                >
                  <RotateCcw className="h-3 w-3" /> Close Gift
                </button>
              </motion.div>
            )}
          </div>

          {/* Make a Wish (Interactive Candle Blow) */}
          <div className="flex flex-col items-center justify-between rounded-3xl border border-indigo-300/30 bg-[#0B1026]/75 p-7 text-center backdrop-blur-xl">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300">Make a Wish</p>
              <h3 className="mt-1 font-display text-2xl font-bold">
                {allCandlesOut ? 'Wish Sent to the Stars! ✨' : 'Blow Out the Candles'}
              </h3>
            </div>

            <div className="my-6 flex flex-col items-center">
              <div className="flex items-end gap-3">
                {candles.map((lit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setCandles((prev) => {
                        const next = prev.map((v, i) => (i === idx ? false : v));
                        if (next.every((c) => !c)) triggerCelebrationBurst('sparkles', primary, secondary);
                        return next;
                      })
                    }
                    className="flex flex-col items-center p-1"
                    aria-label={`Candle ${idx + 1}`}
                  >
                    <motion.div
                      animate={lit ? { scale: [1, 1.25, 0.95, 1], opacity: 1 } : { scale: 0, opacity: 0 }}
                      transition={{ duration: 0.85, repeat: lit ? Infinity : 0 }}
                      className="mb-1 h-4 w-2.5 rounded-full bg-amber-300 shadow-[0_0_16px_#fbbf24]"
                    />
                    <div className="h-10 w-2.5 rounded-t-sm bg-pink-400" />
                  </button>
                ))}
              </div>
              <div className="h-10 w-44 rounded-t-2xl bg-gradient-to-r from-pink-500 to-indigo-500" />
            </div>

            <button
              type="button"
              onClick={() => setCandles([true, true, true, true, true])}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs hover:bg-white/20"
            >
              <RotateCcw className="h-3 w-3" /> Relight Candles
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
