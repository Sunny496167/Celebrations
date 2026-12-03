import { Download, Images, Sparkles, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { ImageLayoutStyle, MediaItem } from '../../types/celebration';
import { MemoryCarousel } from '../carousel/MemoryCarousel';

export interface ImageSectionRendererProps {
  style: ImageLayoutStyle;
  media: MediaItem[];
  recipientName: string;
  occasionLabel: string;
  dateLabel?: string;
  wishLine?: string;
  primaryColor?: string;
  secondaryColor?: string;
  carouselMode?: 'horizontal' | 'fade' | 'coverflow' | '3d-carousel' | 'slideshow' | 'vertical' | 'parallax';
  autoplay?: boolean;
  allowDownload?: boolean;
  onInteract?: () => void;
}

function formatDateBadge(dateStr?: string): string {
  if (!dateStr) return 'SPECIAL DAY';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr.toUpperCase();
  const day = d.getDate();
  const suffix = day % 10 === 1 && day !== 11 ? 'ST' : day % 10 === 2 && day !== 12 ? 'ND' : day % 10 === 3 && day !== 13 ? 'RD' : 'TH';
  const month = d.toLocaleString('en-US', { month: 'long' }).toUpperCase();
  return `${day}${suffix} ${month}`;
}

export function ImageSectionRenderer({
  style,
  media,
  recipientName,
  occasionLabel,
  dateLabel,
  wishLine,
  primaryColor = '#F04CA8',
  secondaryColor = '#A855F7',
  carouselMode = 'coverflow',
  autoplay = false,
  allowDownload = false,
  onInteract,
}: ImageSectionRendererProps) {
  const prefersReduced = useReducedMotion();
  const [heroIdx, setHeroIdx] = useState(0);
  const [showCarouselModal, setShowCarouselModal] = useState(false);

  if (style === 'carousel' || media.length === 0) {
    return (
      <MemoryCarousel
        media={media}
        mode={carouselMode}
        autoplay={autoplay}
        allowDownload={allowDownload}
        primaryColor={primaryColor}
        onInteract={onInteract}
      />
    );
  }

  const getPhoto = (offset: number): MediaItem => media[(heroIdx + offset) % media.length];
  const hero = getPhoto(0);
  const shortWish = wishLine || 'Wishing you a day filled with love, laughter, and unforgettable memories.';
  const occasionUpper = `HAPPY ${occasionLabel.replace(/-/g, ' ').toUpperCase()}`;

  const renderLayout = () => {
    switch (style) {
      case 'stamp-floral':
        return (
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-xl overflow-hidden rounded-3xl bg-[#8A946E] p-5 shadow-2xl sm:p-8"
          >
            {/* Stamp Card */}
            <div
              className="relative mx-auto rounded-lg bg-[#FBF4E2] px-6 py-7 text-[#4B1D1D] shadow-xl sm:px-9 sm:py-9"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 0 50%, #8A946E 6px, transparent 6.5px), radial-gradient(circle at 100% 50%, #8A946E 6px, transparent 6.5px)',
                backgroundSize: '100% 22px',
              }}
            >
              <div className="flex items-start justify-between text-xs font-extrabold tracking-wider sm:text-sm">
                <span className="max-w-[120px] leading-tight">{occasionUpper}</span>
                <span className="text-right leading-tight">{formatDateBadge(dateLabel)}</span>
              </div>

              <div className="mt-2 text-center font-script text-4xl font-bold text-[#5A1E1E] sm:text-6xl">
                {recipientName}
              </div>

              <div className="relative mx-auto mt-4 flex max-w-[300px] items-center justify-center">
                {/* Golden Sun Halo */}
                <div className="absolute h-56 w-56 rounded-full bg-[#D99B16] shadow-inner sm:h-64 sm:w-64" />
                {/* Decorative Leaf SVG */}
                <svg
                  className="pointer-events-none absolute -right-4 top-2 h-28 w-24 text-[#4B6B3C] opacity-85"
                  viewBox="0 0 100 120"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M50 110 C55 75, 70 40, 88 15 C65 25, 45 55, 44 105 Z" />
                  <circle cx="84" cy="18" r="7" fill="#F29B7E" />
                </svg>
                <img
                  src={hero.url}
                  alt={hero.altText || hero.caption || recipientName}
                  onClick={() => {
                    onInteract?.();
                    if (media.length > 1) setHeroIdx((i) => (i + 1) % media.length);
                  }}
                  className="relative z-10 h-64 w-56 cursor-pointer rounded-2xl object-cover shadow-lg transition hover:scale-[1.02] sm:h-72 sm:w-64"
                />
              </div>

              {hero.caption && (
                <p className="mt-4 text-center text-xs font-medium italic text-[#6B4A35]">{hero.caption}</p>
              )}
            </div>

            <p className="mt-4 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2B331F]">
              {shortWish.slice(0, 56)}
            </p>
          </motion.div>
        );

      case 'poster-bold':
        return (
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-xl overflow-hidden rounded-3xl px-5 py-8 text-white shadow-2xl sm:px-8 sm:py-10"
            style={{
              background: `linear-gradient(160deg, ${primaryColor}CC, ${secondaryColor}EE 60%, #170F30)`,
            }}
          >
            <p className="text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-white/85">
              WISHING YOU A DAY FILLED WITH LOVE & HAPPINESS
            </p>

            <div className="relative mt-4 flex min-h-[380px] flex-col items-center justify-center sm:min-h-[430px]">
              {/* Massive Layered Backdrop Typography */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none text-center font-display text-6xl font-black uppercase leading-[0.86] tracking-tighter text-white/90 sm:text-8xl"
              >
                <div>HAPPY</div>
                <div className="mt-1">{occasionLabel.replace(/-/g, ' ')}</div>
              </div>

              {/* Hero Portrait Overlaid */}
              <img
                src={hero.url}
                alt={hero.altText || recipientName}
                onClick={() => {
                  onInteract?.();
                  if (media.length > 1) setHeroIdx((i) => (i + 1) % media.length);
                }}
                className="relative z-10 -mt-20 h-72 w-56 cursor-pointer rounded-3xl border-2 border-white/40 object-cover shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition hover:scale-[1.03] sm:h-80 sm:w-64"
              />

              {/* Handwritten Side Notes */}
              <div className="mt-4 flex w-full items-center justify-between px-2 font-script text-xl text-white/95 sm:text-2xl">
                <span>
                  {occasionLabel.replace(/-/g, ' ')} {recipientName} ♡
                </span>
                <span>Special day ✨</span>
              </div>
            </div>

            <p className="mt-4 text-center text-[11px] uppercase tracking-[0.18em] text-white/80">
              {hero.caption || 'MAY ALL YOUR DREAMS COME TRUE • STAY BLESSED ♡'}
            </p>
          </motion.div>
        );

      case 'editorial-floral':
        return (
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-xl overflow-hidden rounded-3xl bg-[#F6F5F0] px-6 py-8 text-[#234852] shadow-2xl sm:px-9 sm:py-10"
          >
            <div className="text-center">
              <div className="font-serif-editorial text-xs font-semibold uppercase tracking-[0.35em]">HAPPY</div>
              <h3 className="font-serif-editorial text-4xl font-bold uppercase tracking-tight sm:text-6xl">
                {occasionLabel.replace(/-/g, ' ')}
              </h3>
            </div>

            <div className="relative mt-6 grid items-center gap-4 sm:grid-cols-[1fr_1.6fr_0.9fr]">
              <div className="text-xs font-medium uppercase leading-relaxed tracking-wider text-[#5A4C4C]">
                {shortWish.slice(0, 75)}
                <div className="mt-2 text-rose-400">♡</div>
              </div>

              <div className="relative mx-auto">
                <img
                  src={hero.url}
                  alt={hero.altText || recipientName}
                  onClick={() => {
                    onInteract?.();
                    if (media.length > 1) setHeroIdx((i) => (i + 1) % media.length);
                  }}
                  className="h-64 w-52 cursor-pointer rounded-2xl object-cover shadow-xl transition hover:scale-[1.03] sm:h-72 sm:w-56"
                />
                <div className="mx-auto -mt-4 w-fit -rotate-2 rounded-full bg-[#4A7582] px-5 py-1.5 font-script text-lg text-white shadow-md">
                  Stay blessed ♡
                </div>
              </div>

              <div className="text-right font-script text-xl text-rose-500">Keep shining ♡</div>
            </div>

            <p className="mt-6 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-[#234852]">
              ENJOY YOUR SPECIAL DAY ♥
            </p>
          </motion.div>
        );

      case 'cinematic-strips': {
        const strips = [getPhoto(1), getPhoto(2), getPhoto(3), getPhoto(4)];
        return (
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl bg-[#111116] p-4 shadow-2xl sm:p-6"
          >
            {/* 4 Vertical Monochrome Background Strips */}
            <div className="grid h-[380px] grid-cols-4 gap-1.5 opacity-60 sm:h-[440px]">
              {strips.map((m, i) => (
                <div key={`${m.id}-${i}`} className="h-full overflow-hidden rounded-xl">
                  <img
                    src={m.url}
                    alt={m.altText || `Strip ${i + 1}`}
                    className="h-full w-full object-cover grayscale"
                  />
                </div>
              ))}
            </div>

            {/* Warm Flare & Dark Bottom Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <div
              className="pointer-events-none absolute left-1/3 top-1/4 h-28 w-28 rounded-full blur-2xl"
              style={{ backgroundColor: `${primaryColor}55` }}
            />

            {/* Foreground Color Hero */}
            <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
              <img
                src={hero.url}
                alt={hero.altText || recipientName}
                onClick={() => {
                  onInteract?.();
                  if (media.length > 1) setHeroIdx((i) => (i + 1) % media.length);
                }}
                className="mb-4 h-52 w-40 cursor-pointer rounded-2xl border-2 border-white/30 object-cover shadow-[0_12px_40px_rgba(0,0,0,0.8)] transition hover:scale-105 sm:h-60 sm:w-48"
              />
              <div className="text-[11px] font-semibold uppercase tracking-[0.45em] text-white/80">HAPPY</div>
              <div className="font-script text-4xl font-bold text-white sm:text-5xl">
                {occasionLabel.replace(/-/g, ' ')}
              </div>
              <p className="mt-2 max-w-md text-[11px] uppercase tracking-wider text-white/70">
                {hero.caption || shortWish.slice(0, 90)}
              </p>
            </div>
          </motion.div>
        );
      }

      case 'polaroid-stack': {
        const stack = [getPhoto(1), getPhoto(2), getPhoto(3)];
        return (
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#F7F3EC] p-5 text-[#222222] shadow-2xl sm:p-7"
          >
            <div className="grid items-center gap-5 sm:grid-cols-[1.25fr_1fr]">
              <div className="overflow-hidden rounded-2xl shadow-lg">
                <img
                  src={hero.url}
                  alt={hero.altText || recipientName}
                  onClick={() => {
                    onInteract?.();
                    if (media.length > 1) setHeroIdx((i) => (i + 1) % media.length);
                  }}
                  className="h-[360px] w-full cursor-pointer object-cover transition hover:scale-[1.02] sm:h-[420px]"
                />
              </div>

              <div className="flex flex-col items-center justify-between gap-3">
                {stack.map((item, idx) => (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    onClick={() => {
                      onInteract?.();
                      setHeroIdx((heroIdx + idx + 1) % media.length);
                    }}
                    className={`w-full overflow-hidden rounded-xl border-4 border-white bg-white shadow-md transition hover:scale-105 ${
                      idx === 0 ? 'rotate-2' : idx === 1 ? '-rotate-2' : 'rotate-1'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.altText || `Memory ${idx + 1}`}
                      className={`h-24 w-full object-cover ${idx === 1 ? 'grayscale' : ''}`}
                    />
                  </button>
                ))}

                <div className="pt-2 text-center">
                  <div className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#444]">HAPPY</div>
                  <div className="font-script text-3xl font-bold text-[#B8860B]">
                    {occasionLabel.replace(/-/g, ' ')}
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#555]">
                    KEEP SHINING 👑
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      }

      case 'split-editorial': {
        const leftStack = [getPhoto(1), getPhoto(2), getPhoto(3)];
        return (
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-[#1A2018] p-5 text-white shadow-2xl sm:p-6"
          >
            <div className="grid items-stretch gap-4 sm:grid-cols-[0.85fr_1.3fr]">
              <div className="flex flex-col justify-between gap-3">
                {leftStack.map((item, idx) => (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    onClick={() => {
                      onInteract?.();
                      setHeroIdx((heroIdx + idx + 1) % media.length);
                    }}
                    className={`overflow-hidden rounded-xl border-2 border-white/80 shadow-lg transition hover:scale-[1.03] ${
                      idx === 0 ? '-rotate-1' : idx === 2 ? 'rotate-1' : ''
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.altText || `Frame ${idx + 1}`}
                      className={`h-28 w-full object-cover sm:h-32 ${idx !== 1 ? 'grayscale' : ''}`}
                    />
                  </button>
                ))}
              </div>

              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={hero.url}
                  alt={hero.altText || recipientName}
                  onClick={() => {
                    onInteract?.();
                    if (media.length > 1) setHeroIdx((i) => (i + 1) % media.length);
                  }}
                  className="h-full min-h-[360px] w-full cursor-pointer object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/45" />
                <div className="absolute left-4 top-4">
                  <div className="text-xs font-bold uppercase tracking-[0.25em] text-white/85">
                    {recipientName}
                  </div>
                  <div className="font-script text-3xl font-bold" style={{ color: '#F59E0B' }}>
                    {occasionLabel.replace(/-/g, ' ')}
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 text-right">
                  <div className="font-display text-2xl font-black uppercase tracking-tight text-white/30">
                    CELEBRATE
                  </div>
                  <div className="-mt-3 font-script text-2xl text-amber-400">Keep Shining</div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      }
    }
  };

  return (
    <div className="space-y-4">
      {renderLayout()}

      {/* Controls to browse all photos or download */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {media.length > 1 && (
          <button
            type="button"
            onClick={() => {
              onInteract?.();
              setShowCarouselModal(true);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <Images className="h-3.5 w-3.5" style={{ color: primaryColor }} />
            Browse All {media.length} Photos
          </button>
        )}
        {allowDownload && (
          <a
            href={hero.url}
            download
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20"
          >
            <Download className="h-3.5 w-3.5" /> Save Hero Photo
          </a>
        )}
        {media.length > 1 && (
          <span className="inline-flex items-center gap-1 text-[11px] text-white/55">
            <Sparkles className="h-3 w-3" /> Tap any photo to swap hero
          </span>
        )}
      </div>

      {/* Full Carousel Lightbox Modal */}
      {showCarouselModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-3xl rounded-3xl border border-white/15 bg-[#120D26] p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setShowCarouselModal(false)}
              aria-label="Close photo gallery"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="mb-4 font-display text-lg font-bold text-white">All Celebration Memories</h3>
            <MemoryCarousel
              media={media}
              mode={carouselMode}
              autoplay={autoplay}
              allowDownload={allowDownload}
              primaryColor={primaryColor}
              onInteract={onInteract}
            />
          </div>
        </div>
      )}
    </div>
  );
}
