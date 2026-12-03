import { Music, Pause, Play, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { audioEngine } from '../../../celebration-engine/audio/AudioEngine';
import { triggerCelebrationBurst } from '../../../celebration-engine/effects/burstEffect';

export function LaptopMockup() {
  const [playing, setPlaying] = useState(false);

  const togglePreview = () => {
    if (playing) {
      audioEngine.stop();
      setPlaying(false);
    } else {
      audioEngine.start('birthday', 0.4, true, true);
      triggerCelebrationBurst('confetti', '#F04CA8', '#A855F7');
      setPlaying(true);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Ambient Glow */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-tr from-[#F04CA8]/30 via-[#A855F7]/25 to-[#FF9B62]/20 blur-3xl"
        aria-hidden="true"
      />

      {/* Laptop Screen Frame */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-white/20 bg-[#170F30] p-2 shadow-[0_20px_70px_rgba(0,0,0,0.65)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#100B24]">
          <img
            src="https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=80"
            alt="Birthday celebration website mockup"
            loading="lazy"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#100B24] via-[#170F30]/45 to-transparent" />

          {/* String Lights Top */}
          <div className="absolute inset-x-0 top-0 flex justify-around px-6 pt-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_10px_#fbbf24]"
              />
            ))}
          </div>

          {/* Inside Screen Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-between p-4 sm:p-6">
            <div className="mt-3 text-center">
              <div className="font-script text-3xl font-bold text-white drop-shadow-[0_2px_12px_rgba(240,76,168,0.8)] sm:text-4xl">
                Happy Birthday
              </div>
              <div className="font-display text-lg font-bold text-[#FF9B62] sm:text-xl">Rahul</div>
            </div>

            {/* Polaroid Memories + Play Button */}
            <div className="flex w-full items-center justify-between gap-2 px-2">
              <motion.div
                whileHover={{ rotate: -2, scale: 1.05 }}
                className="-rotate-6 rounded-lg bg-white p-1.5 shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=300&q=80"
                  alt="Memory 1"
                  loading="lazy"
                  className="h-14 w-16 rounded object-cover sm:h-20 sm:w-24"
                />
              </motion.div>

              <button
                type="button"
                onClick={togglePreview}
                aria-label={playing ? 'Pause mockup music' : 'Play mockup celebration preview'}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-gradient-to-r from-[#F04CA8] to-[#A855F7] text-white shadow-[0_0_25px_rgba(240,76,168,0.7)] transition hover:scale-110"
              >
                {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
              </button>

              <motion.div
                whileHover={{ rotate: 2, scale: 1.05 }}
                className="rotate-6 rounded-lg bg-white p-1.5 shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=300&q=80"
                  alt="Memory 2"
                  loading="lazy"
                  className="h-14 w-16 rounded object-cover sm:h-20 sm:w-24"
                />
              </motion.div>
            </div>

            {/* Bottom Music Control Bar */}
            <div className="flex w-full items-center justify-between rounded-full border border-white/15 bg-black/55 px-3.5 py-1.5 text-[11px] backdrop-blur-md">
              <span className="flex items-center gap-1.5 text-pink-200">
                <Music className="h-3.5 w-3.5 text-[#F04CA8]" />
                {playing ? 'Playing: Birthday Joy Chimes' : 'Tap play to preview music & confetti'}
              </span>
              <Sparkles className="h-3.5 w-3.5 text-[#FF9B62]" />
            </div>
          </div>
        </div>
      </div>

      {/* Laptop Base */}
      <div className="mx-auto h-3 w-[92%] rounded-b-xl bg-gradient-to-b from-slate-300/30 to-slate-500/20" />
      <div className="mx-auto h-1.5 w-[104%] -ml-[2%] rounded-b-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    </div>
  );
}
