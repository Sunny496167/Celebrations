import { Sparkles, Type, Images } from 'lucide-react';
import { useState } from 'react';
import { ImageSectionRenderer } from '../../../celebration-engine/sections/ImageSectionRenderer';
import { AnimatedText } from '../../../components/reactbits/AnimatedText';
import { SpotlightCard } from '../../../components/reactbits/SpotlightCard';
import type { CarouselMode, ImageLayoutStyle, MediaItem, TextAnimationPreset } from '../../../types/celebration';

const TEXT_PRESETS: Array<{ id: TextAnimationPreset; label: string; sample: string }> = [
  { id: 'typewriter', label: 'Typing Text', sample: 'Happy Birthday, Rahul! Today is all about you ✨' },
  { id: 'fade-slide', label: 'Fading Text', sample: 'Wishing you a year filled with joy & magic' },
  { id: 'floating', label: 'Floating Text', sample: 'Memories that float in our hearts forever' },
  { id: 'blur-reveal', label: 'Blur Reveal', sample: 'Every moment with you is worth celebrating' },
  { id: 'wave', label: 'Wave Text', sample: 'Let the celebration begin! 🎉' },
  { id: 'gradient-text', label: 'Gradient Flow', sample: 'Turn Special Moments into Celebrations' },
  { id: 'scale-pop', label: 'Scale Pop', sample: 'Surprise! Open your gift box 🎁' },
  { id: 'shimmer', label: 'Shimmer', sample: 'Cheers to 2027 & new beginnings 🥂' },
];

const CAROUSEL_MODES: Array<{ id: CarouselMode; label: string }> = [
  { id: 'coverflow', label: 'Coverflow' },
  { id: '3d-carousel', label: '3D Carousel' },
  { id: 'horizontal', label: 'Horizontal' },
  { id: 'fade', label: 'Fade Slider' },
  { id: 'vertical', label: 'Vertical' },
  { id: 'parallax', label: 'Parallax' },
];

const TEMPLATE_GALLERIES: Array<{
  id: string;
  name: string;
  primary: string;
  media: MediaItem[];
}> = [
  {
    id: 'dreamy-pink',
    name: 'Dreamy Pink',
    primary: '#F04CA8',
    media: [
      {
        id: 'lp-1',
        url: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=1000&q=80',
        caption: 'Birthday Cake & Warm Candlelight',
        altText: 'Birthday cake with candles',
        order: 0,
        animation: { entrance: 'zoom-in', transition: 'fade', durationMs: 700, delayMs: 50 },
      },
      {
        id: 'lp-2',
        url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
        caption: 'Floating Balloons & Confetti Dreams',
        altText: 'Colorful balloons',
        order: 1,
        animation: { entrance: 'ken-burns', transition: 'fade', durationMs: 800, delayMs: 50 },
      },
      {
        id: 'lp-3',
        url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=80',
        caption: 'Sparklers Under the Night Sky',
        altText: 'Celebration sparklers',
        order: 2,
        animation: { entrance: 'blur-reveal', transition: 'zoom', durationMs: 750, delayMs: 50 },
      },
    ],
  },
  {
    id: 'royal-gold',
    name: 'Royal Gold',
    primary: '#F59E0B',
    media: [
      {
        id: 'rg-1',
        url: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=1000&q=80',
        caption: 'Golden Milestone Celebration',
        altText: 'Golden celebration cake',
        order: 0,
        animation: { entrance: 'fade-in', transition: 'fade', durationMs: 700, delayMs: 50 },
      },
      {
        id: 'rg-2',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
        caption: 'Timeless Golden Memories',
        altText: 'Golden floral arch',
        order: 1,
        animation: { entrance: 'zoom-out', transition: 'fade', durationMs: 700, delayMs: 50 },
      },
    ],
  },
  {
    id: 'fireworks',
    name: 'Fireworks Night',
    primary: '#38BDF8',
    media: [
      {
        id: 'fw-1',
        url: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=1000&q=80',
        caption: 'Midnight New Year Fireworks',
        altText: 'Fireworks in night sky',
        order: 0,
        animation: { entrance: 'parallax', transition: 'fade', durationMs: 800, delayMs: 50 },
      },
      {
        id: 'fw-2',
        url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80',
        caption: 'Together Under the Stars',
        altText: 'Friends celebrating together',
        order: 1,
        animation: { entrance: 'slide-left', transition: 'slide', durationMs: 700, delayMs: 50 },
      },
    ],
  },
  {
    id: 'romantic',
    name: 'Romantic Memories',
    primary: '#FB7185',
    media: [
      {
        id: 'rm-1',
        url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1000&q=80',
        caption: 'Anniversary Sunset Glow',
        altText: 'Romantic sunset couple',
        order: 0,
        animation: { entrance: 'float', transition: 'fade', durationMs: 800, delayMs: 50 },
      },
      {
        id: 'rm-2',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
        caption: 'Floral Moments Forever',
        altText: 'Wedding floral celebration',
        order: 1,
        animation: { entrance: 'rotate', transition: 'fade', durationMs: 700, delayMs: 50 },
      },
    ],
  },
];

const EDITORIAL_STYLES: Array<{ id: ImageLayoutStyle; label: string }> = [
  { id: 'stamp-floral', label: 'Stamp Floral' },
  { id: 'poster-bold', label: 'Bold Poster' },
  { id: 'editorial-floral', label: 'Editorial Floral' },
  { id: 'cinematic-strips', label: 'Cinematic Strips' },
  { id: 'polaroid-stack', label: 'Polaroid Stack' },
  { id: 'split-editorial', label: 'Split Editorial' },
  { id: 'carousel', label: 'Classic Carousel' },
];

export function AnimationAndCarouselShowcase() {
  const [textPreset, setTextPreset] = useState<TextAnimationPreset>('typewriter');
  const [textKey, setTextKey] = useState(0);
  const [carouselMode, setCarouselMode] = useState<CarouselMode>('coverflow');
  const [layoutStyle, setLayoutStyle] = useState<ImageLayoutStyle>('stamp-floral');
  const [templateIdx, setTemplateIdx] = useState(0);

  const activeTextObj = TEXT_PRESETS.find((t) => t.id === textPreset) ?? TEXT_PRESETS[0];
  const activeTemplate = TEMPLATE_GALLERIES[templateIdx];

  return (
    <section className="space-y-12 pb-24">
      {/* Interactive Text Animations Showcase */}
      <SpotlightCard className="bg-[#170F30]/80 p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FF9B62]">
              <Type className="h-3.5 w-3.5" /> Interactive Text Animations
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Typing, Fading, Floating & More
            </h2>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {TEXT_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setTextPreset(p.id);
                setTextKey((k) => k + 1);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                textPreset === p.id
                  ? 'bg-gradient-to-r from-[#F04CA8] to-[#A855F7] text-white shadow-[0_0_18px_rgba(240,76,168,0.45)]'
                  : 'border border-white/15 bg-white/5 text-[#C4B8D9] hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex min-h-[120px] items-center justify-center rounded-2xl border border-white/10 bg-[#100B24]/85 p-6 text-center">
          <AnimatedText
            key={`${textPreset}-${textKey}`}
            text={activeTextObj.sample}
            preset={textPreset}
            primaryColor="#F04CA8"
            secondaryColor="#A855F7"
            className="font-display text-2xl font-bold sm:text-3xl"
            as="h3"
          />
        </div>
      </SpotlightCard>

      {/* Multi-Mode Image Carousel & Template Showcase */}
      <SpotlightCard className="bg-[#170F30]/80 p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F04CA8]">
              <Images className="h-3.5 w-3.5" /> Multi-Style Carousel & Templates
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Try Different Carousels & Celebration Themes
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-[#C4B8D9]">
            <Sparkles className="h-3.5 w-3.5 text-[#FF9B62]" /> Swipe, click arrows, or use keyboard
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#C4B8D9]">
              Image Section Layout
            </p>
            <div className="flex flex-wrap gap-1.5">
              {EDITORIAL_STYLES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setLayoutStyle(st.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    layoutStyle === st.id
                      ? 'bg-gradient-to-r from-[#F04CA8] to-[#FF9B62] text-white'
                      : 'border border-white/15 bg-white/5 text-[#C4B8D9] hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#C4B8D9]">
              Carousel Style
            </p>
            <div className="flex flex-wrap gap-1.5">
              {CAROUSEL_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setLayoutStyle('carousel');
                    setCarouselMode(m.id);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    layoutStyle === 'carousel' && carouselMode === m.id
                      ? 'bg-[#F04CA8] text-white'
                      : 'border border-white/15 bg-white/5 text-[#C4B8D9] hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#C4B8D9]">
              Template Gallery
            </p>
            <div className="flex flex-wrap gap-1.5">
              {TEMPLATE_GALLERIES.map((tpl, idx) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplateIdx(idx)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    templateIdx === idx
                      ? 'bg-[#A855F7] text-white'
                      : 'border border-white/15 bg-white/5 text-[#C4B8D9] hover:text-white'
                  }`}
                >
                  {tpl.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <ImageSectionRenderer
            key={`${activeTemplate.id}-${layoutStyle}-${carouselMode}`}
            style={layoutStyle}
            media={activeTemplate.media}
            recipientName="Manishaa"
            occasionLabel="birthday"
            dateLabel="2026-07-08"
            wishLine="Wishing you a day as beautiful as you are"
            primaryColor={activeTemplate.primary}
            carouselMode={carouselMode}
          />
        </div>
      </SpotlightCard>
    </section>
  );
}
