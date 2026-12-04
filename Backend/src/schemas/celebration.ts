import { z } from 'zod';

export const CELEBRATION_CATEGORIES = [
  'birthday',
  'new-year',
  'anniversary',
  'wedding',
  'engagement',
  'friendship',
  'graduation',
  'valentines-day',
  'mothers-day',
  'fathers-day',
  'congratulations',
  'farewell',
  'welcome-home',
  'baby-shower',
  'festival',
  'custom',
] as const;

export const IMAGE_ANIMATION_PRESETS = [
  'fade-in',
  'zoom-in',
  'zoom-out',
  'slide-left',
  'slide-right',
  'rotate',
  'flip',
  'blur-reveal',
  'ken-burns',
  'float',
  'parallax',
] as const;

export const TEXT_ANIMATION_PRESETS = [
  'none',
  'typewriter',
  'word-reveal',
  'letter-reveal',
  'gradient-text',
  'glow',
  'bounce',
  'fade-slide',
  'blur-reveal',
  'wave',
  'floating',
  'scale-pop',
  'shimmer',
] as const;

export const CAROUSEL_MODES = [
  'horizontal',
  'fade',
  'coverflow',
  '3d-carousel',
  'slideshow',
  'vertical',
  'parallax',
] as const;

export const EXPERIENCE_MODES = ['screens', 'landing', 'scroll'] as const;

export const IMAGE_LAYOUT_STYLES = [
  'carousel',
  'stamp-floral',
  'poster-bold',
  'editorial-floral',
  'cinematic-strips',
  'polaroid-stack',
  'split-editorial',
] as const;

export const THEME_IDS = [
  'dreamy-pink',
  'royal-gold',
  'neon-party',
  'pastel-dreams',
  'floral',
  'fireworks',
  'cinematic',
  'minimal',
  'dark',
  'light',
] as const;

export const BACKGROUND_EFFECTS = [
  'none',
  'particles',
  'confetti',
  'hearts',
  'fireworks',
  'stars',
  'snowfall',
  'balloons',
  'gradient',
  'bubbles',
  'aurora',
] as const;

export const CURSOR_EFFECTS = [
  'none',
  'sparkle-trail',
  'heart-trail',
  'particle-trail',
  'glowing-cursor',
  'spotlight',
] as const;

export const SURPRISE_TYPES = [
  'gift-box',
  'birthday-cake',
  'hidden-message',
  'balloon-release',
  'surprise-photo',
] as const;

export const TEMPLATE_PRICING_TIERS = ['free', 'semi', 'paid'] as const;

export const PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    priceInr: 0,
    maxCelebrations: 10,
    maxImagesPerCelebration: 5,
    maxAiGenerationsPerDay: 15,
    allowPasswordProtection: false,
    allowCustomAudio: false,
    allowRemoveBranding: false,
    premiumTemplates: false,
    allowSemiAiAndCarousel: false,
  },
  single: {
    id: 'single',
    name: 'Single Celebration',
    priceInr: 99,
    maxCelebrations: 25,
    maxImagesPerCelebration: 15,
    maxAiGenerationsPerDay: 50,
    allowPasswordProtection: true,
    allowCustomAudio: true,
    allowRemoveBranding: true,
    premiumTemplates: true,
    allowSemiAiAndCarousel: true,
  },
  creator: {
    id: 'creator',
    name: 'Creator Pro',
    priceInr: 299,
    maxCelebrations: 100,
    maxImagesPerCelebration: 15,
    maxAiGenerationsPerDay: 200,
    allowPasswordProtection: true,
    allowCustomAudio: true,
    allowRemoveBranding: true,
    premiumTemplates: true,
    allowSemiAiAndCarousel: true,
  },
} as const;

export const mediaItemSchema = z.object({
  id: z.string().min(1),
  url: z.string().min(1),
  caption: z.string().max(240).default(''),
  altText: z.string().max(240).default(''),
  order: z.number().int().min(0).default(0),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  sizeBytes: z.number().int().nonnegative().optional(),
  animation: z
    .object({
      entrance: z.enum(IMAGE_ANIMATION_PRESETS).default('zoom-in'),
      transition: z.enum(['fade', 'slide', 'zoom', 'flip']).default('fade'),
      durationMs: z.number().int().min(200).max(3000).default(800),
      delayMs: z.number().int().min(0).max(1500).default(100),
    })
    .default({}),
});

export const celebrationUpdateSchema = z.object({
  category: z.enum(CELEBRATION_CATEGORIES).optional(),
  templateId: z.string().min(1).max(80).optional(),
  templateVersion: z.number().int().min(1).optional(),
  visibility: z.enum(['public', 'unlisted', 'password']).optional(),
  slug: z
    .string()
    .min(3)
    .max(80)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  recipient: z
    .object({
      name: z.string().trim().min(1).max(100),
      displayName: z.string().trim().max(100).optional(),
      relationship: z.string().trim().max(60).optional(),
      date: z.string().max(40).optional(),
      language: z.string().trim().max(30).default('English'),
    })
    .optional(),
  sender: z
    .object({
      name: z.string().trim().max(100).default(''),
    })
    .optional(),
  eventDetails: z
    .object({
      eventTime: z.string().trim().max(60).optional(),
      venueName: z.string().trim().max(140).optional(),
      venueAddress: z.string().trim().max(300).optional(),
      dressCode: z.string().trim().max(100).optional(),
      rsvpEnabled: z.boolean().optional(),
      hostPhone: z.string().trim().max(40).optional(),
    })
    .optional(),
  content: z
    .object({
      title: z.string().trim().min(1).max(140),
      introduction: z.string().trim().max(400).default(''),
      message: z.string().trim().max(4000).default(''),
      quotes: z.array(z.string().trim().max(280)).max(6).default([]),
      closingMessage: z.string().trim().max(400).default(''),
      hiddenSurpriseMessage: z.string().trim().max(500).default(''),
    })
    .optional(),
  theme: z
    .object({
      id: z.enum(THEME_IDS).default('dreamy-pink'),
      tokens: z
        .object({
          primary: z.string().max(30).optional(),
          secondary: z.string().max(30).optional(),
          background: z.string().max(30).optional(),
          text: z.string().max(30).optional(),
          mutedText: z.string().max(30).optional(),
        })
        .default({}),
      typography: z
        .object({
          heading: z.enum(['display', 'serif', 'sans', 'mono']).default('display'),
          body: z.enum(['sans', 'serif', 'mono']).default('sans'),
        })
        .default({}),
      borderRadius: z.enum(['sharp', 'rounded', 'pill']).default('rounded'),
      cardStyle: z.enum(['glass', 'solid', 'outline']).default('glass'),
    })
    .optional(),
  music: z
    .object({
      enabled: z.boolean().default(true),
      trackId: z.string().max(80).default('track-birthday-joy'),
      volume: z.number().min(0).max(1).default(0.5),
      loop: z.boolean().default(true),
      fadeIn: z.boolean().default(true),
    })
    .optional(),
  layout: z
    .object({
      experienceMode: z.enum(EXPERIENCE_MODES).default('screens'),
      imageLayoutStyle: z.enum(IMAGE_LAYOUT_STYLES).default('carousel'),
      carouselMode: z.enum(CAROUSEL_MODES).default('coverflow'),
      autoplay: z.boolean().default(false),
      sections: z
        .array(
          z.object({
            id: z.enum(['welcome', 'hero', 'memories', 'wishes', 'timeline', 'surprise', 'closing']),
            enabled: z.boolean(),
          })
        )
        .optional(),
    })
    .optional(),
  effects: z
    .object({
      textAnimation: z.enum(TEXT_ANIMATION_PRESETS).default('word-reveal'),
      backgroundEffect: z.enum(BACKGROUND_EFFECTS).default('aurora'),
      backgroundIntensity: z.enum(['low', 'medium', 'high']).default('medium'),
      cursorEffect: z.enum(CURSOR_EFFECTS).default('sparkle-trail'),
      celebrationBurst: z.enum(['confetti', 'fireworks', 'balloons', 'hearts', 'sparkles']).default('confetti'),
      burstTrigger: z.enum(['start', 'section', 'button']).default('start'),
      interactiveSurprise: z.enum(SURPRISE_TYPES).default('birthday-cake'),
    })
    .optional(),
  media: z.array(mediaItemSchema).max(15).optional(),
  settings: z
    .object({
      passwordProtected: z.boolean().default(false),
      password: z.string().max(100).optional(),
      allowDownload: z.boolean().default(false),
      allowWishes: z.boolean().default(true),
      allowReactions: z.boolean().default(true),
      expiresAt: z.string().nullable().optional(),
      scheduledAt: z.string().nullable().optional(),
      imageLimit: z.number().int().refine((v) => [5, 10, 15].includes(v)).default(5),
    })
    .optional(),
});

export const RESERVED_SLUGS = new Set([
  'admin',
  'api',
  'app',
  'auth',
  'builder',
  'c',
  'dashboard',
  'login',
  'register',
  'signup',
  'templates',
  'pricing',
  'preview',
  'health',
]);

export function normalizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-\s]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}
