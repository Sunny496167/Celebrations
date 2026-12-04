export type CelebrationCategory =
  | 'birthday'
  | 'new-year'
  | 'anniversary'
  | 'wedding'
  | 'engagement'
  | 'friendship'
  | 'graduation'
  | 'valentines-day'
  | 'mothers-day'
  | 'fathers-day'
  | 'congratulations'
  | 'farewell'
  | 'welcome-home'
  | 'baby-shower'
  | 'festival'
  | 'custom';

export type ImageAnimationPreset =
  | 'fade-in'
  | 'zoom-in'
  | 'zoom-out'
  | 'slide-left'
  | 'slide-right'
  | 'rotate'
  | 'flip'
  | 'blur-reveal'
  | 'ken-burns'
  | 'float'
  | 'parallax';

export type TextAnimationPreset =
  | 'none'
  | 'typewriter'
  | 'word-reveal'
  | 'letter-reveal'
  | 'gradient-text'
  | 'glow'
  | 'bounce'
  | 'fade-slide'
  | 'blur-reveal'
  | 'wave'
  | 'floating'
  | 'scale-pop'
  | 'shimmer';

export type CarouselMode =
  | 'horizontal'
  | 'fade'
  | 'coverflow'
  | '3d-carousel'
  | 'slideshow'
  | 'vertical'
  | 'parallax';

export type ExperienceMode = 'screens' | 'landing' | 'scroll';

export type ImageLayoutStyle =
  | 'carousel'
  | 'stamp-floral'
  | 'poster-bold'
  | 'editorial-floral'
  | 'cinematic-strips'
  | 'polaroid-stack'
  | 'split-editorial';

export type ThemeId =
  | 'dreamy-pink'
  | 'royal-gold'
  | 'neon-party'
  | 'pastel-dreams'
  | 'floral'
  | 'fireworks'
  | 'cinematic'
  | 'minimal'
  | 'dark'
  | 'light';

export type BackgroundEffect =
  | 'none'
  | 'particles'
  | 'confetti'
  | 'hearts'
  | 'fireworks'
  | 'stars'
  | 'snowfall'
  | 'balloons'
  | 'gradient'
  | 'bubbles'
  | 'aurora';

export type CursorEffect =
  | 'none'
  | 'sparkle-trail'
  | 'heart-trail'
  | 'particle-trail'
  | 'glowing-cursor'
  | 'spotlight';

export type SurpriseType =
  | 'gift-box'
  | 'birthday-cake'
  | 'hidden-message'
  | 'balloon-release'
  | 'surprise-photo';

export type TemplatePricingTier = 'free' | 'semi' | 'paid';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  planId: 'free' | 'single' | 'creator';
  createdAt: string;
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

export interface CelebrationConfig {
  id: string;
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
    password?: string;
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
  createdAt?: string;
  updatedAt?: string;
  requiresPassword?: boolean;
}

export interface TemplateItem {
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
  defaultEffects: CelebrationConfig['effects'];
  defaultLayout: CelebrationConfig['layout'];
}

export interface MusicTrack {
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
