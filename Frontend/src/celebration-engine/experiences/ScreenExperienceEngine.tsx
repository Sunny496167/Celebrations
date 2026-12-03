import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { CelebrationConfig, MusicTrack } from '../../types/celebration';
import { audioEngine } from '../audio/AudioEngine';
import { BackgroundEffects } from '../effects/BackgroundEffects';
import { CursorEffects } from '../effects/CursorEffects';
import { LettersOfUsScreens } from './LettersOfUsScreens';
import { MoonlitMemoriesScreens } from './MoonlitMemoriesScreens';
import { PartyAndCountdownScreens } from './PartyAndCountdownScreens';

interface ScreenExperienceEngineProps {
  config: CelebrationConfig;
  tracks?: MusicTrack[];
  contained?: boolean;
}

const TOTAL_SCREENS = 6;

export function ScreenExperienceEngine({
  config,
  tracks = [],
  contained = false,
}: ScreenExperienceEngineProps) {
  const prefersReduced = useReducedMotion();
  const [screenIndex, setScreenIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const primary = config.theme?.tokens?.primary ?? '#F04CA8';
  const secondary = config.theme?.tokens?.secondary ?? '#A855F7';
  const background = config.theme?.tokens?.background ?? '#100B24';
  const textColor = config.theme?.tokens?.text ?? '#FFFFFF';

  const activeTrack = tracks.find((t) => t.id === config.music?.trackId);

  useEffect(() => {
    setScreenIndex(0);
  }, [config.templateId]);

  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  const startAudioIfEnabled = () => {
    if (config.music?.enabled && !audioPlaying) {
      audioEngine.start(
        activeTrack?.synthPreset ?? 'birthday',
        config.music.volume ?? 0.45,
        config.music.loop ?? true,
        config.music.fadeIn ?? true
      );
      setAudioPlaying(true);
    }
  };

  const goTo = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_SCREENS - 1, nextIdx));
    if (clamped === screenIndex) return;
    setDirection(clamped > screenIndex ? 1 : -1);
    setScreenIndex(clamped);
  };

  const renderTemplateScreens = () => {
    const commonProps = {
      screenIndex,
      config,
      primary,
      secondary,
      onNext: () => goTo(screenIndex + 1),
      onReplay: () => goTo(0),
      onStartAudio: startAudioIfEnabled,
    };

    if (config.templateId === 'letters-of-us' || config.templateId === 'anniversary-memories') {
      return <LettersOfUsScreens {...commonProps} />;
    }
    if (config.templateId === 'moonlit-memories' || config.templateId === 'birthday-dreamy' || config.templateId === 'birthday-royal-gold') {
      return <MoonlitMemoriesScreens {...commonProps} />;
    }
    return <PartyAndCountdownScreens {...commonProps} />;
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') goTo(screenIndex + 1);
        if (e.key === 'ArrowLeft') goTo(screenIndex - 1);
      }}
      className={`relative flex w-full flex-col justify-between overflow-hidden select-none focus:outline-none ${
        contained ? 'h-full min-h-[520px]' : 'h-screen'
      }`}
      style={{ backgroundColor: background, color: textColor }}
    >
      <BackgroundEffects
        effect={config.effects?.backgroundEffect ?? 'hearts'}
        intensity={config.effects?.backgroundIntensity ?? 'medium'}
        primary={primary}
        secondary={secondary}
        background={background}
      />
      {!contained && <CursorEffects effect={config.effects?.cursorEffect ?? 'none'} primary={primary} />}

      {/* Top HUD */}
      <div className="relative z-20 flex items-center justify-between px-5 pt-4 text-xs">
        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-medium backdrop-blur-md">
          {String(screenIndex + 1).padStart(2, '0')} / 0{TOTAL_SCREENS}
        </span>

        {config.music?.enabled && (
          <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                if (audioPlaying) {
                  audioEngine.stop();
                  setAudioPlaying(false);
                } else {
                  audioEngine.start(activeTrack?.synthPreset ?? 'birthday', muted ? 0 : config.music.volume, true, false);
                  setAudioPlaying(true);
                }
              }}
              aria-label={audioPlaying ? 'Pause music' : 'Play music'}
              className="rounded-full p-1.5 hover:bg-white/15"
            >
              {audioPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                audioEngine.setVolume(next ? 0 : config.music.volume);
              }}
              aria-label={muted ? 'Unmute' : 'Mute'}
              className="rounded-full p-1.5 hover:bg-white/15"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        )}
      </div>

      {/* Animated Stage (Zero Scrollbar) */}
      <div className="relative z-10 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${config.templateId}-${screenIndex}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: direction * 48, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * -48, scale: 0.97 }}
            transition={{ duration: 0.38, ease: 'easeOut' }}
            className="h-full w-full"
          >
            {renderTemplateScreens()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Screen Stepper HUD */}
      <div className="relative z-20 flex items-center justify-between px-5 pb-4">
        <button
          type="button"
          disabled={screenIndex === 0}
          onClick={() => goTo(screenIndex - 1)}
          aria-label="Previous screen"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md hover:bg-white/15 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {Array.from({ length: TOTAL_SCREENS }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Go to screen ${idx + 1}`}
              className="h-2 rounded-full transition-all"
              style={{
                width: idx === screenIndex ? 24 : 8,
                backgroundColor: idx === screenIndex ? primary : 'rgba(255,255,255,0.28)',
              }}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={screenIndex === TOTAL_SCREENS - 1}
          onClick={() => goTo(screenIndex + 1)}
          aria-label="Next screen"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md hover:bg-white/15 disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
