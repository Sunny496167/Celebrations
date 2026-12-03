import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Download, Pause, Play } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import type { CarouselMode, ImageAnimationPreset, MediaItem } from '../../types/celebration';

interface MemoryCarouselProps {
  media: MediaItem[];
  mode: CarouselMode;
  autoplay: boolean;
  allowDownload: boolean;
  primaryColor?: string;
  onInteract?: () => void;
}

function getMotionVariants(preset: ImageAnimationPreset, reduced: boolean) {
  if (reduced) {
    return { initial: { opacity: 1 }, animate: { opacity: 1 } };
  }
  switch (preset) {
    case 'zoom-in':
      return { initial: { opacity: 0, scale: 0.88 }, animate: { opacity: 1, scale: 1 } };
    case 'zoom-out':
      return { initial: { opacity: 0, scale: 1.15 }, animate: { opacity: 1, scale: 1 } };
    case 'slide-left':
      return { initial: { opacity: 0, x: 48 }, animate: { opacity: 1, x: 0 } };
    case 'slide-right':
      return { initial: { opacity: 0, x: -48 }, animate: { opacity: 1, x: 0 } };
    case 'rotate':
      return { initial: { opacity: 0, rotate: -6, scale: 0.94 }, animate: { opacity: 1, rotate: 0, scale: 1 } };
    case 'flip':
      return { initial: { opacity: 0, rotateY: 45 }, animate: { opacity: 1, rotateY: 0 } };
    case 'blur-reveal':
      return { initial: { opacity: 0, filter: 'blur(12px)' }, animate: { opacity: 1, filter: 'blur(0px)' } };
    case 'float':
      return { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: [0, -6, 0] } };
    case 'parallax':
      return { initial: { opacity: 0, y: 30, scale: 1.04 }, animate: { opacity: 1, y: 0, scale: 1 } };
    case 'ken-burns':
    case 'fade-in':
    default:
      return { initial: { opacity: 0 }, animate: { opacity: 1 } };
  }
}

export function MemoryCarousel({
  media,
  mode,
  autoplay,
  allowDownload,
  primaryColor = '#E879B9',
  onInteract,
}: MemoryCarouselProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: media.length > 1,
    axis: mode === 'vertical' ? 'y' : 'x',
    align: 'center',
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoplay && !prefersReduced);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!isPlaying || !emblaApi || media.length <= 1 || prefersReduced) return;
    const id = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 4200);
    return () => clearInterval(id);
  }, [isPlaying, emblaApi, media.length, prefersReduced]);

  const scrollPrev = () => {
    setIsPlaying(false);
    onInteract?.();
    emblaApi?.scrollPrev();
  };

  const scrollNext = () => {
    setIsPlaying(false);
    onInteract?.();
    emblaApi?.scrollNext();
  };

  if (media.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center text-white/60">
        No photos added yet. Memories will appear here.
      </div>
    );
  }

  return (
    <div
      className="relative w-full"
      role="region"
      aria-label="Photo memories carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') scrollPrev();
        if (e.key === 'ArrowRight') scrollNext();
      }}
    >
      <div
        ref={emblaRef}
        className={`overflow-hidden rounded-3xl ${mode === 'vertical' ? 'max-h-[520px]' : ''}`}
      >
        <div className={`flex ${mode === 'vertical' ? 'flex-col h-[500px]' : ''}`}>
          {media.map((item, idx) => {
            const isActive = idx === selectedIndex;
            const variants = getMotionVariants(item.animation.entrance, prefersReduced);
            const is3d = mode === '3d-carousel' || mode === 'coverflow';

            return (
              <div
                key={item.id}
                className={`relative min-w-0 flex-[0_0_100%] ${
                  mode === 'coverflow' ? 'md:flex-[0_0_78%] px-3' : 'px-1'
                }`}
              >
                <motion.figure
                  initial={variants.initial}
                  whileInView={variants.animate}
                  viewport={{ once: true }}
                  transition={{
                    duration: (item.animation.durationMs || 800) / 1000,
                    delay: (item.animation.delayMs || 100) / 1000,
                  }}
                  style={
                    is3d && !prefersReduced
                      ? {
                          transform: isActive ? 'scale(1)' : 'scale(0.9) rotateY(8deg)',
                          opacity: isActive ? 1 : 0.65,
                          transition: 'transform 0.45s ease, opacity 0.45s ease',
                        }
                      : undefined
                  }
                  className="group relative overflow-hidden rounded-3xl border border-white/15 bg-black/40 shadow-2xl"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-black/50">
                    <img
                      src={item.url}
                      alt={item.altText || item.caption || `Memory ${idx + 1}`}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-700 ${
                        item.animation.entrance === 'ken-burns' && !prefersReduced
                          ? 'animate-ken-burns'
                          : 'group-hover:scale-105'
                      }`}
                    />
                  </div>
                  {(item.caption || allowDownload) && (
                    <figcaption className="flex items-center justify-between gap-4 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-5 py-4 text-sm text-white/90">
                      <span>{item.caption}</span>
                      {allowDownload && (
                        <a
                          href={item.url}
                          download
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium hover:bg-white/20"
                          aria-label={`Download ${item.altText || 'photo'}`}
                        >
                          <Download className="h-3.5 w-3.5" /> Save
                        </a>
                      )}
                    </figcaption>
                  )}
                </motion.figure>
              </div>
            );
          })}
        </div>
      </div>

      {media.length > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous memory"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next memory"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            {!prefersReduced && (
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 text-xs font-medium text-white hover:bg-white/20"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? 'Pause' : 'Auto'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide indicators">
            {media.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                aria-label={`Go to memory ${idx + 1}`}
                aria-selected={idx === selectedIndex}
                onClick={() => {
                  setIsPlaying(false);
                  onInteract?.();
                  emblaApi?.scrollTo(idx);
                }}
                className="h-2.5 rounded-full transition-all"
                style={{
                  width: idx === selectedIndex ? 24 : 10,
                  backgroundColor: idx === selectedIndex ? primaryColor : 'rgba(255,255,255,0.28)',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
