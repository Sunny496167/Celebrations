import {
  Calendar,
  Clock,
  Heart,
  MapPin,
  MessageSquareHeart,
  Pause,
  Play,
  Shirt,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { AnimatedText } from '../../components/reactbits/AnimatedText';
import { apiFetch } from '../../services/api';
import { resolvePlaceholders } from '../utils/placeholders';
import type { CelebrationConfig, MusicTrack } from '../../types/celebration';
import { audioEngine } from '../audio/AudioEngine';
import { MemoryCarousel } from '../carousel/MemoryCarousel';
import { BackgroundEffects } from '../effects/BackgroundEffects';
import { triggerCelebrationBurst } from '../effects/burstEffect';
import { CursorEffects } from '../effects/CursorEffects';
import { InteractiveSurprise } from '../sections/InteractiveSurprise';

export const INVITATION_TEMPLATE_IDS = new Set([
  'wedding-royal-vivah',
  'wedding-floral-garden',
  'birthday-confetti-bash',
  'birthday-velvet-gala',
  'engagement-golden-ring',
  'baby-shower-little-star',
  'festival-lantern-soiree',
]);

interface InvitationExperienceRendererProps {
  config: CelebrationConfig;
  tracks?: MusicTrack[];
  isPreview?: boolean;
}

function InvitationCountdown({ targetIso, primary }: { targetIso?: string; primary: string }) {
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
      <div
        className="mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-widest"
        style={{ borderColor: `${primary}66`, backgroundColor: `${primary}22` }}
      >
        <Sparkles className="h-3.5 w-3.5" /> It&apos;s Celebration Day!
      </div>
    );
  }

  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const mins = Math.floor((diff % 3_600_000) / 60_000);
  const secs = Math.floor((diff % 60_000) / 1000);

  return (
    <div className="mt-8 inline-grid grid-cols-4 gap-3 rounded-2xl border border-white/15 bg-black/30 px-5 py-4 backdrop-blur-md sm:gap-5 sm:px-8">
      {[
        ['Days', days],
        ['Hours', hours],
        ['Mins', mins],
        ['Secs', secs],
      ].map(([label, val]) => (
        <div key={String(label)} className="text-center">
          <div className="font-display text-2xl font-bold tabular-nums sm:text-3xl" style={{ color: primary }}>
            {String(val).padStart(2, '0')}
          </div>
          <div className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-white/60">{label}</div>
        </div>
      ))}
    </div>
  );
}

export function InvitationExperienceRenderer({
  config,
  tracks = [],
  isPreview = false,
}: InvitationExperienceRendererProps) {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [wishes, setWishes] = useState(config.visitorWishes ?? []);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpNote, setRsvpNote] = useState('');
  const [rsvpSent, setRsvpSent] = useState(false);

  const primary = config.theme?.tokens?.primary ?? '#D4AF37';
  const secondary = config.theme?.tokens?.secondary ?? '#F04CA8';
  const background = config.theme?.tokens?.background ?? '#140B14';
  const textColor = config.theme?.tokens?.text ?? '#FFFFFF';
  const mutedText = config.theme?.tokens?.mutedText ?? '#E2D4F0';

  const activeTrack = tracks.find((t) => t.id === config.music?.trackId);
  const isWeddingOrEngagement = config.category === 'wedding' || config.category === 'engagement';

  useEffect(() => {
    setWishes(config.visitorWishes ?? []);
  }, [config.visitorWishes]);

  useEffect(() => {
    return () => audioEngine.stop();
  }, []);

  const toggleAudio = () => {
    if (audioPlaying) {
      audioEngine.stop();
      setAudioPlaying(false);
    } else {
      audioEngine.start(
        activeTrack?.synthPreset ?? (isWeddingOrEngagement ? 'romance' : 'birthday'),
        muted ? 0 : config.music?.volume ?? 0.45,
        config.music?.loop ?? true,
        true
      );
      setAudioPlaying(true);
    }
  };

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim() || !rsvpNote.trim()) return;
    if (isPreview) {
      setWishes((prev) => [
        { id: `preview-${Date.now()}`, author: rsvpName.trim(), message: rsvpNote.trim(), createdAt: new Date().toISOString() },
        ...prev,
      ]);
      setRsvpName('');
      setRsvpNote('');
      setRsvpSent(true);
      triggerCelebrationBurst(config.effects?.celebrationBurst ?? 'confetti', primary, secondary);
      return;
    }

    try {
      const created = await apiFetch<{ id: string; author: string; message: string; createdAt: string }>(
        `/api/v1/public/celebrations/${config.slug}/wishes`,
        {
          method: 'POST',
          body: JSON.stringify({ author: rsvpName.trim(), message: rsvpNote.trim() }),
        }
      );
      setWishes((prev) => [created, ...prev]);
      setRsvpName('');
      setRsvpNote('');
      setRsvpSent(true);
      triggerCelebrationBurst(config.effects?.celebrationBurst ?? 'confetti', primary, secondary);
    } catch {
      // ignore
    }
  };

  const eventDateLabel = config.recipient?.date || 'Saturday, 24th October 2026';
  const eventTime = config.eventDetails?.eventTime || '6:30 PM onwards';
  const venueName = config.eventDetails?.venueName || 'The Grand Rosewood Lawn';
  const venueAddress = config.eventDetails?.venueAddress || '14 Heritage Avenue, Garden District';
  const dressCode = config.eventDetails?.dressCode || (isWeddingOrEngagement ? 'Royal Traditional / Formal' : 'Festive Chic');

  return (
    <div
      className={`relative w-full overflow-x-hidden ${isPreview ? 'min-h-full' : 'min-h-screen'}`}
      style={{ backgroundColor: background, color: textColor }}
    >
      <BackgroundEffects
        effect={config.effects?.backgroundEffect ?? 'stars'}
        intensity={config.effects?.backgroundIntensity ?? 'medium'}
        primary={primary}
        secondary={secondary}
        background={background}
      />
      {!isPreview && <CursorEffects effect={config.effects?.cursorEffect ?? 'none'} primary={primary} />}

      {/* Floating Audio Pill */}
      {config.music?.enabled && (
        <div className="fixed right-4 top-4 z-40 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 p-1.5 backdrop-blur-md">
          <button
            type="button"
            onClick={toggleAudio}
            className="flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-white hover:bg-white/10"
          >
            {audioPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {audioPlaying ? 'Pause' : 'Play Music'}
          </button>
          {audioPlaying && (
            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                audioEngine.setVolume(next ? 0 : config.music?.volume ?? 0.45);
              }}
              className="rounded-full p-1 text-white/80 hover:bg-white/10"
              aria-label="Mute"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          )}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        {/* 1. INVITATION HERO */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/15 bg-black/25 px-6 py-12 text-center shadow-2xl backdrop-blur-md sm:px-12 sm:py-16"
          style={{ boxShadow: `0 0 80px -20px ${primary}44` }}
        >
          <span
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em]"
            style={{ borderColor: `${primary}66`, color: primary, backgroundColor: `${primary}18` }}
          >
            <Sparkles className="h-3 w-3" />
            {config.category.replace(/-/g, ' ')} Invitation
          </span>

          <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em]" style={{ color: mutedText }}>
            {isWeddingOrEngagement ? 'Together with their families' : `Hosted by ${config.sender?.name || 'Your Hosts'}`}
          </p>

          <h1
            className={`mt-3 text-4xl font-bold leading-tight sm:text-6xl ${
              isWeddingOrEngagement ? 'font-serif' : 'font-display'
            }`}
          >
            <AnimatedText
              text={resolvePlaceholders(
                config.content?.title || `You're Invited to Celebrate ${config.recipient?.name}`,
                config
              )}
              preset={config.effects?.textAnimation ?? 'word-reveal'}
            />
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: mutedText }}>
            {resolvePlaceholders(
              config.content?.introduction ||
                'We joyfully invite you to join us for an unforgettable evening of celebration, laughter, and cherished memories.',
              config
            )}
          </p>

          <InvitationCountdown targetIso={config.recipient?.date} primary={primary} />
        </motion.section>

        {/* 2. EVENT DETAILS CARD */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Calendar, label: 'Date', value: eventDateLabel },
            { icon: Clock, label: 'Time', value: eventTime },
            { icon: MapPin, label: 'Venue', value: `${venueName}${venueAddress ? ` · ${venueAddress}` : ''}` },
            { icon: Shirt, label: 'Dress Code', value: dressCode },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-md transition hover:border-white/25"
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${primary}25`, color: primary }}
              >
                <item.icon className="h-4 w-4" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-white/50">{item.label}</p>
              <p className="mt-1 text-sm font-medium leading-snug text-white">{item.value}</p>
            </div>
          ))}
        </section>

        {/* 3. INVITATION MESSAGE & QUOTES */}
        <section className="mt-10 rounded-3xl border border-white/15 bg-white/[0.04] p-7 backdrop-blur-md sm:p-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: primary }}>
            <Heart className="h-4 w-4" /> A Personal Note
          </div>
          <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-white/90 sm:text-lg">
            {resolvePlaceholders(config.content?.message, config)}
          </p>
          {config.content?.quotes?.length > 0 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {config.content.quotes.slice(0, 2).map((q, idx) => (
                <blockquote
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm italic"
                  style={{ color: mutedText }}
                >
                  “{q}”
                </blockquote>
              ))}
            </div>
          )}
        </section>

        {/* 4. PHOTO CAROUSEL */}
        {config.media?.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-5 text-center font-display text-2xl font-bold sm:text-3xl">Captured Moments</h2>
            <MemoryCarousel
              media={config.media}
              mode={config.layout?.carouselMode ?? 'coverflow'}
              autoplay={config.layout?.autoplay ?? false}
              allowDownload={config.settings?.allowDownload ?? false}
              primaryColor={primary}
            />
          </section>
        )}

        {/* 5. INTERACTIVE SURPRISE */}
        <section className="mt-10">
          <InteractiveSurprise
            type={config.effects?.interactiveSurprise ?? 'gift-box'}
            hiddenMessage={resolvePlaceholders(
              config.content?.hiddenSurpriseMessage || 'We cannot wait to celebrate with you!',
              config
            )}
            recipientName={config.recipient?.displayName || config.recipient?.name || 'Friend'}
            primaryColor={primary}
            secondaryColor={secondary}
          />
        </section>

        {/* 6. RSVP & GUEST WISHES */}
        <section className="mt-10 rounded-3xl border border-white/15 bg-white/[0.04] p-7 backdrop-blur-md sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
                <MessageSquareHeart className="h-5 w-5" style={{ color: primary }} />
                RSVP &amp; Guest Wishes
              </h2>
              <p className="mt-1 text-sm text-white/60">Let us know you&apos;re coming or leave a warm blessing.</p>
            </div>
          </div>

          <form onSubmit={handleRsvpSubmit} className="mt-6 grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              placeholder="Your Name"
              value={rsvpName}
              onChange={(e) => setRsvpName(e.target.value)}
              className="rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Attending! + warm wishes..."
              value={rsvpNote}
              onChange={(e) => setRsvpNote(e.target.value)}
              className="rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none sm:col-span-2"
            />
            <button
              type="submit"
              className="rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 sm:col-span-3"
              style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }}
            >
              {rsvpSent ? 'RSVP / Wish Sent ✓' : 'Send RSVP & Wishes'}
            </button>
          </form>

          {wishes.length > 0 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {wishes.map((w) => (
                <div key={w.id} className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-sm text-white/90">“{w.message}”</p>
                  <p className="mt-2 text-xs font-semibold" style={{ color: primary }}>
                    — {w.author}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CLOSING */}
        <footer className="mt-12 text-center text-sm" style={{ color: mutedText }}>
          <p className="font-display text-lg font-semibold text-white">{config.content?.closingMessage}</p>
          <p className="mt-2 text-xs text-white/40">Crafted with CelebrateMe Invitations</p>
        </footer>
      </div>
    </div>
  );
}
