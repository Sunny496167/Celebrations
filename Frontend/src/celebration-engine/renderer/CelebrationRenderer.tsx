import { Heart, Lock, MessageSquareHeart, Pause, Play, RotateCcw, Share2, Sparkles, Volume2, VolumeX, Flag } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { AnimatedSparkleBadge } from '../../components/celebration-icons/LottieCelebrationIcons';
import { AnimatedText } from '../../components/reactbits/AnimatedText';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';
import { apiFetch } from '../../services/api';
import type { CelebrationConfig, MusicTrack } from '../../types/celebration';
import { audioEngine } from '../audio/AudioEngine';
import { BackgroundEffects } from '../effects/BackgroundEffects';
import { triggerCelebrationBurst } from '../effects/burstEffect';
import { CursorEffects } from '../effects/CursorEffects';
import { INVITATION_TEMPLATE_IDS, InvitationExperienceRenderer } from '../experiences/InvitationExperienceRenderer';
import { ScreenExperienceEngine } from '../experiences/ScreenExperienceEngine';
import { ImageSectionRenderer } from '../sections/ImageSectionRenderer';
import { InteractiveSurprise } from '../sections/InteractiveSurprise';
import { MidnightGardenExperience } from '../templates/MidnightGardenExperience';

interface CelebrationRendererProps {
  config: CelebrationConfig;
  tracks?: MusicTrack[];
  isPreview?: boolean;
  onUnlockPassword?: (password: string) => Promise<void>;
}

function CountdownBanner({ targetIso }: { targetIso?: string }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!targetIso) return null;
  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) return null;
  const diff = target - now;

  if (diff <= 0) {
    return (
      <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-5 py-2 text-sm font-semibold text-amber-200">
        <Sparkles className="h-4 w-4" /> The Celebration Moment Has Arrived!
      </div>
    );
  }

  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const mins = Math.floor((diff % 3_600_000) / 60_000);
  const secs = Math.floor((diff % 60_000) / 1000);

  return (
    <div className="mt-6 inline-grid grid-cols-4 gap-3 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 backdrop-blur-md">
      {[
        ['Days', days],
        ['Hrs', hours],
        ['Min', mins],
        ['Sec', secs],
      ].map(([label, val]) => (
        <div key={String(label)} className="text-center">
          <div className="font-display text-2xl font-bold tabular-nums">{String(val).padStart(2, '0')}</div>
          <div className="text-[11px] uppercase tracking-wider text-white/60">{label}</div>
        </div>
      ))}
    </div>
  );
}

export function CelebrationRenderer({
  config,
  tracks = [],
  isPreview = false,
  onUnlockPassword,
}: CelebrationRendererProps) {
  const [started, setStarted] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [wishes, setWishes] = useState(config.visitorWishes ?? []);
  const [wishAuthor, setWishAuthor] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [reactions, setReactions] = useState(config.reactions ?? {});
  const [copied, setCopied] = useState(false);

  const primary = config.theme?.tokens?.primary ?? '#E879B9';
  const secondary = config.theme?.tokens?.secondary ?? '#8B5CF6';
  const background = config.theme?.tokens?.background ?? '#17152A';
  const textColor = config.theme?.tokens?.text ?? '#FFFFFF';
  const mutedColor = config.theme?.tokens?.mutedText ?? '#E9C8E2';

  const activeTrack = useMemo(
    () => tracks.find((t) => t.id === config.music?.trackId),
    [tracks, config.music?.trackId]
  );

  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  const trackEvent = (eventType: 'page_view' | 'audio_start' | 'carousel_interact' | 'surprise_open' | 'reaction') => {
    if (isPreview || !config.id) return;
    const width = window.innerWidth;
    const deviceCategory = width < 768 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';
    void apiFetch('/api/v1/analytics/events', {
      method: 'POST',
      body: JSON.stringify({ celebrationId: config.id, eventType, deviceCategory }),
    }).catch(() => {});
  };

  if (config.requiresPassword) {
    return (
      <div className="relative flex min-h-screen items-center justify-center p-6" style={{ color: textColor }}>
        <BackgroundEffects effect="aurora" intensity="medium" primary={primary} secondary={secondary} background={background} />
        <SpotlightCard className="w-full max-w-md p-8 text-center">
          <Lock className="mx-auto h-10 w-10 text-pink-400" />
          <h1 className="mt-4 font-display text-2xl font-bold">{config.content?.title || 'Protected Celebration'}</h1>
          <p className="mt-2 text-sm text-white/70">Enter the celebration password to unlock this surprise.</p>
          <form
            className="mt-6 space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              setPasswordError('');
              try {
                await onUnlockPassword?.(passwordInput);
              } catch (err) {
                setPasswordError(err instanceof Error ? err.message : 'Incorrect password');
              }
            }}
          >
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white focus:border-pink-400 focus:outline-none"
              required
            />
            {passwordError && <p className="text-xs text-rose-400">{passwordError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl py-3 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
            >
              Unlock Celebration
            </button>
          </form>
        </SpotlightCard>
      </div>
    );
  }

  if (config.templateId === 'midnight-garden') {
    return <MidnightGardenExperience config={config} tracks={tracks} isPreview={isPreview} />;
  }

  if (INVITATION_TEMPLATE_IDS.has(config.templateId)) {
    return <InvitationExperienceRenderer config={config} tracks={tracks} isPreview={isPreview} />;
  }

  if (config.layout?.experienceMode === 'screens') {
    return <ScreenExperienceEngine config={config} tracks={tracks} contained={isPreview} />;
  }

  const sectionEnabled = (id: CelebrationConfig['layout']['sections'][number]['id']) =>
    config.layout?.sections?.find((s) => s.id === id)?.enabled ?? true;

  const handleStartCelebration = () => {
    setStarted(true);
    trackEvent('page_view');
    if (config.effects?.burstTrigger === 'start') {
      triggerCelebrationBurst(config.effects.celebrationBurst, primary, secondary);
    }
    if (config.music?.enabled) {
      audioEngine.start(
        activeTrack?.synthPreset ?? 'birthday',
        config.music.volume ?? 0.5,
        config.music.loop ?? true,
        config.music.fadeIn ?? true
      );
      setAudioPlaying(true);
      trackEvent('audio_start');
    }
  };

  const toggleAudio = () => {
    if (audioPlaying) {
      audioEngine.stop();
      setAudioPlaying(false);
    } else {
      audioEngine.start(activeTrack?.synthPreset ?? 'birthday', muted ? 0 : config.music.volume, config.music.loop, false);
      setAudioPlaying(true);
      trackEvent('audio_start');
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioEngine.setVolume(next ? 0 : config.music.volume);
  };

  const headingFontClass =
    config.theme?.typography?.heading === 'serif'
      ? 'font-serif-editorial'
      : config.theme?.typography?.heading === 'display'
      ? 'font-display'
      : '';

  if (!started && config.layout?.experienceMode !== 'landing' && sectionEnabled('welcome')) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center p-6 text-center" style={{ color: textColor }}>
        <BackgroundEffects
          effect={config.effects?.backgroundEffect ?? 'aurora'}
          intensity={config.effects?.backgroundIntensity ?? 'medium'}
          primary={primary}
          secondary={secondary}
          background={background}
        />
        <CursorEffects effect={config.effects?.cursorEffect ?? 'none'} primary={primary} />

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <div className="mx-auto mb-5 flex justify-center">
            <AnimatedSparkleBadge />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: mutedColor }}>
            Something Special Awaits
          </p>
          <h1 className={`mt-4 text-4xl font-bold sm:text-5xl ${headingFontClass}`}>
            For {config.recipient?.displayName || config.recipient?.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg" style={{ color: mutedColor }}>
            {config.content?.introduction || 'A personalized celebration has been crafted just for you.'}
          </p>

          <motion.button
            type="button"
            onClick={handleStartCelebration}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="mt-8 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold text-white shadow-2xl focus:outline-none focus:ring-2 focus:ring-white/60"
            style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
          >
            <Sparkles className="h-5 w-5" />
            Open Your Surprise
          </motion.button>
          {config.music?.enabled && (
            <p className="mt-3 text-xs text-white/50">Music starts when you tap to open</p>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-24" style={{ color: textColor }}>
      <BackgroundEffects
        effect={config.effects?.backgroundEffect ?? 'aurora'}
        intensity={config.effects?.backgroundIntensity ?? 'medium'}
        primary={primary}
        secondary={secondary}
        background={background}
      />
      <CursorEffects effect={config.effects?.cursorEffect ?? 'none'} primary={primary} />

      {/* Floating Audio & Action Bar */}
      <div className="sticky top-4 z-30 mx-auto flex max-w-4xl items-center justify-between px-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs backdrop-blur-xl">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: primary }} />
          <span className="font-medium capitalize">{config.category.replace(/-/g, ' ')}</span>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/50 p-1.5 backdrop-blur-xl">
          {config.music?.enabled && (
            <>
              <button
                type="button"
                onClick={toggleAudio}
                aria-label={audioPlaying ? 'Pause music' : 'Play music'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
              >
                {audioPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute music' : 'Mute music'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => triggerCelebrationBurst(config.effects.celebrationBurst, primary, secondary)}
            aria-label="Trigger celebration burst"
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-white hover:bg-white/15"
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: primary }} /> Celebrate
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-4xl space-y-16 px-4 pt-12 sm:px-6">
        {/* Hero */}
        {sectionEnabled('hero') && (
          <section className="text-center">
            <AnimatedText
              text={config.content?.title || `Happy Celebration, ${config.recipient?.name}!`}
              preset={config.effects?.textAnimation ?? 'word-reveal'}
              primaryColor={primary}
              secondaryColor={secondary}
              className={`text-4xl font-bold tracking-tight sm:text-6xl ${headingFontClass}`}
            />
            {config.sender?.name && (
              <p className="mt-4 text-sm font-medium uppercase tracking-widest" style={{ color: mutedColor }}>
                From {config.sender.name} • For {config.recipient?.displayName || config.recipient?.name}
              </p>
            )}
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: mutedColor }}>
              {config.content?.introduction}
            </p>
            {(config.category === 'new-year' || config.recipient?.date) && (
              <CountdownBanner targetIso={config.recipient?.date} />
            )}
          </section>
        )}

        {/* Memory / Editorial Image Section */}
        {sectionEnabled('memories') && (
          <section aria-label="Photo Memories">
            <h2 className={`mb-6 text-center text-2xl font-bold sm:text-3xl ${headingFontClass}`}>
              Cherished Memories
            </h2>
            <ImageSectionRenderer
              style={config.layout?.imageLayoutStyle ?? 'carousel'}
              media={config.media ?? []}
              recipientName={config.recipient?.displayName || config.recipient?.name || 'Friend'}
              occasionLabel={config.category}
              dateLabel={config.recipient?.date}
              wishLine={config.content?.introduction}
              primaryColor={primary}
              secondaryColor={secondary}
              carouselMode={config.layout?.carouselMode ?? 'coverflow'}
              autoplay={config.layout?.autoplay ?? false}
              allowDownload={config.settings?.allowDownload ?? false}
              onInteract={() => trackEvent('carousel_interact')}
            />
          </section>
        )}

        {/* Wishes & Quotes */}
        {sectionEnabled('wishes') && (
          <section aria-label="Personal Wishes">
            <SpotlightCard className="p-8 sm:p-10" spotlightColor={`${primary}33`}>
              <div className="space-y-4 whitespace-pre-line text-base leading-relaxed sm:text-lg">
                {config.content?.message}
              </div>

              {config.content?.quotes?.length > 0 && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {config.content.quotes.map((q, idx) => (
                    <blockquote
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm italic"
                      style={{ color: mutedColor }}
                    >
                      “{q}”
                    </blockquote>
                  ))}
                </div>
              )}
            </SpotlightCard>
          </section>
        )}

        {/* Interactive Surprise */}
        {sectionEnabled('surprise') && (
          <section aria-label="Interactive Surprise">
            <InteractiveSurprise
              type={config.effects?.interactiveSurprise ?? 'birthday-cake'}
              hiddenMessage={config.content?.hiddenSurpriseMessage ?? ''}
              recipientName={config.recipient?.name ?? 'Friend'}
              primaryColor={primary}
              secondaryColor={secondary}
              onTrigger={() => trackEvent('surprise_open')}
            />
          </section>
        )}

        {/* Reactions & Visitor Wishes */}
        {!isPreview && (config.settings?.allowReactions || config.settings?.allowWishes) && (
          <section className="space-y-6">
            {config.settings?.allowReactions && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                {['🎉', '❤️', '🎂', '✨', '🥳'].map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={async () => {
                      try {
                        const updated = await apiFetch<Record<string, number>>(
                          `/api/v1/public/celebrations/${config.slug}/reactions`,
                          { method: 'POST', body: JSON.stringify({ emoji }) }
                        );
                        setReactions(updated);
                        trackEvent('reaction');
                      } catch {
                        // ignore
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/15"
                  >
                    <span>{emoji}</span>
                    <span className="tabular-nums text-white/80">{reactions[emoji] ?? 0}</span>
                  </button>
                ))}
              </div>
            )}

            {config.settings?.allowWishes && (
              <SpotlightCard className="p-6 sm:p-8">
                <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
                  <MessageSquareHeart className="h-5 w-5" style={{ color: primary }} />
                  Leave a Wish for {config.recipient?.name}
                </h3>
                <form
                  className="mt-4 grid gap-3 sm:grid-cols-[1fr_2fr_auto]"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!wishAuthor.trim() || !wishMessage.trim()) return;
                    try {
                      const created = await apiFetch<{ id: string; author: string; message: string; createdAt: string }>(
                        `/api/v1/public/celebrations/${config.slug}/wishes`,
                        {
                          method: 'POST',
                          body: JSON.stringify({ author: wishAuthor, message: wishMessage }),
                        }
                      );
                      setWishes((prev) => [created, ...prev]);
                      setWishAuthor('');
                      setWishMessage('');
                    } catch {
                      // ignore
                    }
                  }}
                >
                  <input
                    value={wishAuthor}
                    onChange={(e) => setWishAuthor(e.target.value)}
                    placeholder="Your name"
                    className="rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    required
                  />
                  <input
                    value={wishMessage}
                    onChange={(e) => setWishMessage(e.target.value)}
                    placeholder="Write a warm wish..."
                    className="rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                    style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
                  >
                    Send
                  </button>
                </form>

                {wishes.length > 0 && (
                  <div className="mt-6 space-y-3">
                    {wishes.map((w) => (
                      <div key={w.id} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm">
                        <span className="font-semibold" style={{ color: primary }}>{w.author}: </span>
                        <span className="text-white/90">{w.message}</span>
                      </div>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            )}
          </section>
        )}

        {/* Closing */}
        {sectionEnabled('closing') && (
          <footer className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-xl">
            <Heart className="mx-auto h-7 w-7" style={{ color: primary }} />
            <p className={`mt-4 text-2xl font-bold ${headingFontClass}`}>{config.content?.closingMessage}</p>
            {config.sender?.name && (
              <p className="mt-2 text-sm" style={{ color: mutedColor }}>
                — {config.sender.name}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  triggerCelebrationBurst(config.effects.celebrationBurst, primary, secondary);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Replay
              </button>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(window.location.href);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium hover:bg-white/20"
              >
                <Share2 className="h-3.5 w-3.5" /> {copied ? 'Link Copied!' : 'Share'}
              </button>
              {!isPreview && (
                <button
                  type="button"
                  onClick={async () => {
                    const reason = window.prompt('Report reason (e.g. spam or inappropriate content):');
                    if (!reason) return;
                    await apiFetch(`/api/v1/public/celebrations/${config.slug}/report`, {
                      method: 'POST',
                      body: JSON.stringify({ reason }),
                    }).catch(() => {});
                    alert('Thank you. Our moderation team will review this page.');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-2 text-xs text-white/50 hover:text-white"
                >
                  <Flag className="h-3 w-3" /> Report
                </button>
              )}
            </div>
          </footer>
        )}
      </main>
    </div>
  );
}
