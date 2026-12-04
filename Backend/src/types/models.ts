import type {
  BACKGROUND_EFFECTS,
  CAROUSEL_MODES,
  CELEBRATION_CATEGORIES,
  CURSOR_EFFECTS,
  EXPERIENCE_MODES,
  IMAGE_ANIMATION_PRESETS,
  IMAGE_LAYOUT_STYLES,
  SURPRISE_TYPES,
  TEMPLATE_PRICING_TIERS,
  TEXT_ANIMATION_PRESETS,
  THEME_IDS,
} from '../schemas/celebration.js';

export type CelebrationCategory = (typeof CELEBRATION_CATEGORIES)[number];
export type ImageAnimationPreset = (typeof IMAGE_ANIMATION_PRESETS)[number];
export type TextAnimationPreset = (typeof TEXT_ANIMATION_PRESETS)[number];
export type CarouselMode = (typeof CAROUSEL_MODES)[number];
export type ExperienceMode = (typeof EXPERIENCE_MODES)[number];
export type ImageLayoutStyle = (typeof IMAGE_LAYOUT_STYLES)[number];
export type ThemeId = (typeof THEME_IDS)[number];
export type BackgroundEffect = (typeof BACKGROUND_EFFECTS)[number];
export type CursorEffect = (typeof CURSOR_EFFECTS)[number];
export type SurpriseType = (typeof SURPRISE_TYPES)[number];
export type TemplatePricingTier = (typeof TEMPLATE_PRICING_TIERS)[number];

export type PlanId = 'free' | 'single' | 'creator';
export type UserRole = 'user' | 'admin';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  planId: PlanId;
  suspended?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MediaItem {
  id: string;
  url: string;
  caption: string;
  altText: string;
  order: number;
  width?: number;
  height?: number;
  sizeBytes?: number;
  animation: {
    entrance: ImageAnimationPreset;
    transition: 'fade' | 'slide' | 'zoom' | 'flip';
    durationMs: number;
    delayMs: number;
  };
}

export interface CelebrationSectionConfig {
  id: 'welcome' | 'hero' | 'memories' | 'wishes' | 'timeline' | 'surprise' | 'closing';
  enabled: boolean;
}

export interface CelebrationRecord {
  id: string;
  userId: string;
  slug: string;
  category: CelebrationCategory;
  templateId: string;
  templateVersion: number;
  status: 'draft' | 'published' | 'unpublished';
  visibility: 'public' | 'unlisted' | 'password';
  recipient: {
    name: string;
    displayName?: string;
    relationship?: string;
    date?: string;
    language: string;
  };
  sender: {
    name: string;
  };
  eventDetails?: {
    eventTime?: string;
    venueName?: string;
    venueAddress?: string;
    dressCode?: string;
    rsvpEnabled?: boolean;
    hostPhone?: string;
  };
  content: {
    title: string;
    introduction: string;
    message: string;
    quotes: string[];
    closingMessage: string;
    hiddenSurpriseMessage: string;
  };
  theme: {
    id: ThemeId;
    tokens: {
      primary?: string;
      secondary?: string;
      background?: string;
      text?: string;
      mutedText?: string;
    };
    typography: {
      heading: 'display' | 'serif' | 'sans' | 'mono';
      body: 'sans' | 'serif' | 'mono';
    };
    borderRadius: 'sharp' | 'rounded' | 'pill';
    cardStyle: 'glass' | 'solid' | 'outline';
  };
  music: {
    enabled: boolean;
    trackId: string;
    volume: number;
    loop: boolean;
    fadeIn: boolean;
  };
  layout: {
    experienceMode?: ExperienceMode;
    imageLayoutStyle?: ImageLayoutStyle;
    carouselMode: CarouselMode;
    autoplay: boolean;
    sections: CelebrationSectionConfig[];
  };
  effects: {
    textAnimation: TextAnimationPreset;
    backgroundEffect: BackgroundEffect;
    backgroundIntensity: 'low' | 'medium' | 'high';
    cursorEffect: CursorEffect;
    celebrationBurst: 'confetti' | 'fireworks' | 'balloons' | 'hearts' | 'sparkles';
    burstTrigger: 'start' | 'section' | 'button';
    interactiveSurprise: SurpriseType;
  };
  media: MediaItem[];
  settings: {
    passwordProtected: boolean;
    passwordHash?: string;
    allowDownload: boolean;
    allowWishes: boolean;
    allowReactions: boolean;
    expiresAt?: string | null;
    scheduledAt?: string | null;
    imageLimit: number;
  };
  visitorWishes: Array<{
    id: string;
    author: string;
    message: string;
    createdAt: string;
  }>;
  reactions: Record<string, number>;
  viewCount: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateRecord {
  id: string;
  name: string;
  category: CelebrationCategory;
  description: string;
  version: number;
  isPremium: boolean;
  pricingTier: TemplatePricingTier;
  priceInr: number;
  tags: string[];
  rating: number;
  salesCount: number;
  previewImage: string;
  features: string[];
  isInvitation: boolean;
  screenCount?: number;
  style?: 'romantic' | 'royal' | 'modern' | 'cute' | 'minimal' | 'cinematic';
  status: 'published' | 'retired';
  themeId: ThemeId;
  defaultTokens: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    mutedText: string;
  };
  defaultEffects: CelebrationRecord['effects'];
  defaultLayout: CelebrationRecord['layout'];
  createdAt: string;
  updatedAt: string;
}

export interface MusicTrackRecord {
  id: string;
  title: string;
  artist: string;
  category: string;
  durationSec: number;
  tempoBpm: number;
  synthPreset: 'birthday' | 'piano' | 'romance' | 'party' | 'fireworks' | 'friendship';
  licenseType: string;
  attribution: string;
  isPremium: boolean;
}

export interface AnalyticsEventRecord {
  id: string;
  celebrationId: string;
  eventType: 'page_view' | 'audio_start' | 'carousel_interact' | 'surprise_open' | 'reaction';
  deviceCategory: 'mobile' | 'tablet' | 'desktop';
  visitorHash: string;
  durationSec?: number;
  createdAt: string;
}

export interface AiUsageRecord {
  id: string;
  userId: string;
  action: 'message' | 'quotes' | 'caption';
  provider: 'gemini' | 'groq' | 'builtin';
  tokensEstimated: number;
  createdAt: string;
}

export interface ReportRecord {
  id: string;
  celebrationId: string;
  slug: string;
  reason: string;
  status: 'open' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface ContactSubmissionRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface DatabaseSchema {
  users: UserRecord[];
  celebrations: CelebrationRecord[];
  templates: TemplateRecord[];
  music: MusicTrackRecord[];
  analytics: AnalyticsEventRecord[];
  aiUsage: AiUsageRecord[];
  reports: ReportRecord[];
  contacts?: ContactSubmissionRecord[];
}
