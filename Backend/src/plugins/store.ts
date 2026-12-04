import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import type {
  CelebrationRecord,
  DatabaseSchema,
  MusicTrackRecord,
  TemplateRecord,
  UserRecord,
} from '../types/models.js';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

function createSeedData(): DatabaseSchema {
  const now = new Date().toISOString();
  const demoPasswordHash = bcrypt.hashSync('demo1234', 10);
  const adminPasswordHash = bcrypt.hashSync('admin1234', 10);

  const users: UserRecord[] = [
    {
      id: 'user-demo-1',
      name: 'Sunny Kumar',
      email: 'demo@celebrations.app',
      passwordHash: demoPasswordHash,
      role: 'user',
      planId: 'creator',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'user-admin-1',
      name: 'Platform Admin',
      email: 'admin@celebrations.app',
      passwordHash: adminPasswordHash,
      role: 'admin',
      planId: 'creator',
      createdAt: now,
      updatedAt: now,
    },
  ];

  const defaultSections: CelebrationRecord['layout']['sections'] = [
    { id: 'welcome', enabled: true },
    { id: 'hero', enabled: true },
    { id: 'memories', enabled: true },
    { id: 'wishes', enabled: true },
    { id: 'timeline', enabled: true },
    { id: 'surprise', enabled: true },
    { id: 'closing', enabled: true },
  ];

  const templates: TemplateRecord[] = [
    {
      id: 'birthday-dreamy',
      name: 'Dreamy Pink',
      category: 'birthday',
      description: 'Soft aurora gradients, floating particles, and warm birthday wishes.',
      version: 1,
      isPremium: false,
      pricingTier: 'free',
      priceInr: 0,
      tags: ['birthday', 'aurora', 'poster', 'celebration'],
      rating: 4.8,
      salesCount: 342,
      previewImage: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80',
      features: ['Animated Hero', 'Photo Gallery', 'Music Sync', 'Guest Wishes'],
      isInvitation: false,
      status: 'published',
      themeId: 'dreamy-pink',
      defaultTokens: {
        primary: '#E879B9',
        secondary: '#8B5CF6',
        background: '#17152A',
        text: '#FFFFFF',
        mutedText: '#E9C8E2',
      },
      defaultEffects: {
        textAnimation: 'word-reveal',
        backgroundEffect: 'aurora',
        backgroundIntensity: 'medium',
        cursorEffect: 'sparkle-trail',
        celebrationBurst: 'confetti',
        burstTrigger: 'start',
        interactiveSurprise: 'birthday-cake',
      },
      defaultLayout: {
        imageLayoutStyle: 'poster-bold',
        carouselMode: 'coverflow',
        autoplay: false,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'birthday-royal-gold',
      name: 'Royal Gold',
      category: 'birthday',
      description: 'Editorial serif typography with rich champagne gold accents and starlight.',
      version: 1,
      isPremium: true,
      pricingTier: 'paid',
      priceInr: 99,
      tags: ['birthday', 'gold', 'editorial', 'luxury'],
      rating: 4.9,
      salesCount: 218,
      previewImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
      features: ['Editorial Serif', 'Gold Starlight', 'Gift Box Reveal', 'Custom Audio'],
      isInvitation: false,
      status: 'published',
      themeId: 'royal-gold',
      defaultTokens: {
        primary: '#F59E0B',
        secondary: '#FDE68A',
        background: '#12100E',
        text: '#FFFBEB',
        mutedText: '#D6C7A9',
      },
      defaultEffects: {
        textAnimation: 'gradient-text',
        backgroundEffect: 'stars',
        backgroundIntensity: 'medium',
        cursorEffect: 'glowing-cursor',
        celebrationBurst: 'sparkles',
        burstTrigger: 'start',
        interactiveSurprise: 'gift-box',
      },
      defaultLayout: {
        imageLayoutStyle: 'stamp-floral',
        carouselMode: 'fade',
        autoplay: true,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'birthday-neon-party',
      name: 'Neon Party',
      category: 'birthday',
      description: 'High-energy cyberpunk glow, 3D carousel, and electric confetti bursts.',
      version: 1,
      isPremium: true,
      pricingTier: 'paid',
      priceInr: 129,
      tags: ['birthday', 'neon', '3d-carousel', 'party'],
      rating: 4.9,
      salesCount: 194,
      previewImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
      features: ['3D Carousel', 'Cyberpunk Glow', 'Balloon Release', '6-Screen Story'],
      isInvitation: false,
      status: 'published',
      themeId: 'neon-party',
      defaultTokens: {
        primary: '#22D3EE',
        secondary: '#F43F5E',
        background: '#09090B',
        text: '#FAFAFA',
        mutedText: '#A1A1AA',
      },
      defaultEffects: {
        textAnimation: 'glow',
        backgroundEffect: 'particles',
        backgroundIntensity: 'high',
        cursorEffect: 'particle-trail',
        celebrationBurst: 'confetti',
        burstTrigger: 'start',
        interactiveSurprise: 'balloon-release',
      },
      defaultLayout: {
        experienceMode: 'screens',
        imageLayoutStyle: 'cinematic-strips',
        carouselMode: '3d-carousel',
        autoplay: false,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'new-year-fireworks',
      name: 'Fireworks Night',
      category: 'new-year',
      description: 'Midnight countdown, dynamic fireworks canvas, and year-transition wishes.',
      version: 1,
      isPremium: false,
      pricingTier: 'semi',
      priceInr: 0,
      tags: ['new-year', 'fireworks', 'countdown', 'semi'],
      rating: 4.7,
      salesCount: 276,
      previewImage: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=900&q=80',
      features: ['Free Website', 'Fireworks Canvas', 'AI Wishes (Pro)', 'Parallax Carousel (Pro)'],
      isInvitation: false,
      status: 'published',
      themeId: 'fireworks',
      defaultTokens: {
        primary: '#38BDF8',
        secondary: '#FBBF24',
        background: '#050816',
        text: '#F8FAFC',
        mutedText: '#94A3B8',
      },
      defaultEffects: {
        textAnimation: 'blur-reveal',
        backgroundEffect: 'fireworks',
        backgroundIntensity: 'high',
        cursorEffect: 'sparkle-trail',
        celebrationBurst: 'fireworks',
        burstTrigger: 'start',
        interactiveSurprise: 'hidden-message',
      },
      defaultLayout: {
        experienceMode: 'screens',
        imageLayoutStyle: 'split-editorial',
        carouselMode: 'parallax',
        autoplay: false,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'anniversary-memories',
      name: 'Romantic Memories',
      category: 'anniversary',
      description: 'Floating hearts, Ken Burns photo storytelling, and gentle romantic palette.',
      version: 1,
      isPremium: false,
      pricingTier: 'semi',
      priceInr: 0,
      tags: ['anniversary', 'romantic', 'hearts', 'semi'],
      rating: 4.8,
      salesCount: 310,
      previewImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
      features: ['Free Website', 'Floating Hearts', 'AI Love Notes (Pro)', 'Memory Carousel (Pro)'],
      isInvitation: false,
      status: 'published',
      themeId: 'floral',
      defaultTokens: {
        primary: '#FB7185',
        secondary: '#FDA4AF',
        background: '#1F1016',
        text: '#FFF1F2',
        mutedText: '#FECDD3',
      },
      defaultEffects: {
        textAnimation: 'fade-slide',
        backgroundEffect: 'hearts',
        backgroundIntensity: 'medium',
        cursorEffect: 'heart-trail',
        celebrationBurst: 'hearts',
        burstTrigger: 'section',
        interactiveSurprise: 'surprise-photo',
      },
      defaultLayout: {
        imageLayoutStyle: 'editorial-floral',
        carouselMode: 'horizontal',
        autoplay: true,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'friendship-photo-story',
      name: 'Photo Story',
      category: 'friendship',
      description: 'Playful pastel memories, wave text animations, and cheerful confetti.',
      version: 1,
      isPremium: false,
      pricingTier: 'free',
      priceInr: 0,
      tags: ['friendship', 'pastel', 'polaroid', 'free'],
      rating: 4.7,
      salesCount: 412,
      previewImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
      features: ['Polaroid Stack', 'Bubble Canvas', 'Gift Box Reveal', '100% Free'],
      isInvitation: false,
      status: 'published',
      themeId: 'pastel-dreams',
      defaultTokens: {
        primary: '#A78BFA',
        secondary: '#34D399',
        background: '#131629',
        text: '#F8FAFC',
        mutedText: '#CBD5E1',
      },
      defaultEffects: {
        textAnimation: 'wave',
        backgroundEffect: 'bubbles',
        backgroundIntensity: 'low',
        cursorEffect: 'spotlight',
        celebrationBurst: 'confetti',
        burstTrigger: 'button',
        interactiveSurprise: 'gift-box',
      },
      defaultLayout: {
        imageLayoutStyle: 'polaroid-stack',
        carouselMode: 'slideshow',
        autoplay: false,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'moonlit-memories',
      name: 'Moonlit Memories',
      category: 'birthday',
      description: 'Neon-rose 6-chapter interactive experience with unlock screen, polaroids & candle surprise.',
      version: 1,
      isPremium: false,
      pricingTier: 'free',
      priceInr: 0,
      tags: ['birthday', 'moonlit', 'interactive', '6-screen'],
      rating: 4.9,
      salesCount: 520,
      previewImage: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=80',
      features: ['6-Chapter Story', 'Candle Surprise', 'Polaroid Stack', '100% Free'],
      isInvitation: false,
      status: 'published',
      themeId: 'dreamy-pink',
      defaultTokens: {
        primary: '#FF2E93',
        secondary: '#EC4899',
        background: '#140510',
        text: '#FFF1F7',
        mutedText: '#F5B8D5',
      },
      defaultEffects: {
        textAnimation: 'glow',
        backgroundEffect: 'hearts',
        backgroundIntensity: 'medium',
        cursorEffect: 'heart-trail',
        celebrationBurst: 'hearts',
        burstTrigger: 'start',
        interactiveSurprise: 'birthday-cake',
      },
      defaultLayout: {
        experienceMode: 'screens',
        imageLayoutStyle: 'polaroid-stack',
        carouselMode: 'coverflow',
        autoplay: false,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'letters-of-us',
      name: 'Letters Of Us',
      category: 'anniversary',
      description: 'Candlelight amber & crimson storytelling with glowing jar of hearts, countdown & letter.',
      version: 1,
      isPremium: false,
      pricingTier: 'semi',
      priceInr: 0,
      tags: ['anniversary', 'letters', 'candlelight', 'semi'],
      rating: 4.9,
      salesCount: 289,
      previewImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80',
      features: ['Free Website', 'Jar of Hearts', 'AI Letter Writer (Pro)', 'Fade Carousel (Pro)'],
      isInvitation: false,
      status: 'published',
      themeId: 'royal-gold',
      defaultTokens: {
        primary: '#F59E0B',
        secondary: '#DC2626',
        background: '#120607',
        text: '#FEF3C7',
        mutedText: '#D6B69C',
      },
      defaultEffects: {
        textAnimation: 'fade-slide',
        backgroundEffect: 'stars',
        backgroundIntensity: 'medium',
        cursorEffect: 'sparkle-trail',
        celebrationBurst: 'sparkles',
        burstTrigger: 'start',
        interactiveSurprise: 'hidden-message',
      },
      defaultLayout: {
        experienceMode: 'screens',
        imageLayoutStyle: 'editorial-floral',
        carouselMode: 'fade',
        autoplay: true,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'midnight-garden',
      name: 'Midnight Garden',
      category: 'birthday',
      description: 'A dreamy, romantic birthday experience under a magical moonlit sky.',
      version: 1,
      isPremium: false,
      pricingTier: 'free',
      priceInr: 0,
      tags: ['birthday', 'midnight', 'scroll-story', 'free'],
      rating: 4.8,
      salesCount: 398,
      previewImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
      features: ['Editorial Scroll', 'Starry Sky', 'Gift Box Surprise', '100% Free'],
      isInvitation: false,
      status: 'published',
      themeId: 'dreamy-pink',
      defaultTokens: {
        primary: '#F472B6',
        secondary: '#818CF8',
        background: '#0B1026',
        text: '#FFFFFF',
        mutedText: '#E2D4F0',
      },
      defaultEffects: {
        textAnimation: 'glow',
        backgroundEffect: 'stars',
        backgroundIntensity: 'medium',
        cursorEffect: 'sparkle-trail',
        celebrationBurst: 'confetti',
        burstTrigger: 'start',
        interactiveSurprise: 'gift-box',
      },
      defaultLayout: {
        experienceMode: 'scroll',
        imageLayoutStyle: 'polaroid-stack',
        carouselMode: 'coverflow',
        autoplay: false,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'wedding-royal-vivah',
      name: 'Royal Vivah Wedding Invite',
      category: 'wedding',
      description: 'Regal gold & ivory marriage invitation website with ceremony schedule, venue details, countdown, RSVP, and 3D couple carousel.',
      version: 1,
      isPremium: true,
      pricingTier: 'paid',
      priceInr: 199,
      tags: ['wedding', 'marriage', 'invitation', 'royal', 'rsvp'],
      rating: 5.0,
      salesCount: 486,
      previewImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
      features: ['Venue & Map Card', 'Live Countdown', '3D Photo Carousel', 'AI Invite Writer', 'Guest RSVP'],
      isInvitation: true,
      status: 'published',
      themeId: 'royal-gold',
      defaultTokens: {
        primary: '#D4AF37',
        secondary: '#9F1239',
        background: '#160B0E',
        text: '#FFFBEB',
        mutedText: '#E5D3B3',
      },
      defaultEffects: {
        textAnimation: 'gradient-text',
        backgroundEffect: 'stars',
        backgroundIntensity: 'medium',
        cursorEffect: 'sparkle-trail',
        celebrationBurst: 'sparkles',
        burstTrigger: 'start',
        interactiveSurprise: 'hidden-message',
      },
      defaultLayout: {
        experienceMode: 'scroll',
        imageLayoutStyle: 'editorial-floral',
        carouselMode: '3d-carousel',
        autoplay: true,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'wedding-floral-garden',
      name: 'Floral Garden Wedding',
      category: 'wedding',
      description: 'Botanical rose & sage marriage invitation website. Free to customize & publish; AI invite writer and photo carousel unlock with Pro.',
      version: 1,
      isPremium: false,
      pricingTier: 'semi',
      priceInr: 0,
      tags: ['wedding', 'marriage', 'floral', 'invitation', 'semi'],
      rating: 4.8,
      salesCount: 365,
      previewImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
      features: ['Free Invitation Site', 'Venue & RSVP', 'AI Wishes (Pro)', 'Photo Carousel (Pro)'],
      isInvitation: true,
      status: 'published',
      themeId: 'floral',
      defaultTokens: {
        primary: '#FB7185',
        secondary: '#34D399',
        background: '#121816',
        text: '#FFF1F2',
        mutedText: '#D1FAE5',
      },
      defaultEffects: {
        textAnimation: 'fade-slide',
        backgroundEffect: 'hearts',
        backgroundIntensity: 'low',
        cursorEffect: 'heart-trail',
        celebrationBurst: 'hearts',
        burstTrigger: 'section',
        interactiveSurprise: 'surprise-photo',
      },
      defaultLayout: {
        experienceMode: 'scroll',
        imageLayoutStyle: 'stamp-floral',
        carouselMode: 'coverflow',
        autoplay: true,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'birthday-confetti-bash',
      name: 'Confetti Bash Birthday Invite',
      category: 'birthday',
      description: 'Vibrant, 100% free birthday party invitation website with party time, venue card, live countdown, and guest RSVP wishes.',
      version: 1,
      isPremium: false,
      pricingTier: 'free',
      priceInr: 0,
      tags: ['birthday', 'party', 'invitation', 'confetti', 'free'],
      rating: 4.8,
      salesCount: 615,
      previewImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80',
      features: ['100% Free', 'Party Venue & Time', 'Countdown Timer', 'Confetti Burst', 'Guest RSVP'],
      isInvitation: true,
      status: 'published',
      themeId: 'neon-party',
      defaultTokens: {
        primary: '#F04CA8',
        secondary: '#FF9B62',
        background: '#130A2A',
        text: '#FFFFFF',
        mutedText: '#E9D5FF',
      },
      defaultEffects: {
        textAnimation: 'bounce',
        backgroundEffect: 'confetti',
        backgroundIntensity: 'medium',
        cursorEffect: 'sparkle-trail',
        celebrationBurst: 'confetti',
        burstTrigger: 'start',
        interactiveSurprise: 'birthday-cake',
      },
      defaultLayout: {
        experienceMode: 'scroll',
        imageLayoutStyle: 'poster-bold',
        carouselMode: 'horizontal',
        autoplay: false,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'birthday-velvet-gala',
      name: 'Velvet Gala Milestone Invite',
      category: 'birthday',
      description: 'Luxury dark-velvet milestone birthday invitation. Base invitation site is free; AI tribute writer and coverflow carousel are Pro.',
      version: 1,
      isPremium: false,
      pricingTier: 'semi',
      priceInr: 0,
      tags: ['birthday', 'milestone', 'gala', 'invitation', 'semi'],
      rating: 4.9,
      salesCount: 244,
      previewImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
      features: ['Free Invitation Site', 'Dress Code & Venue', 'AI Tribute (Pro)', 'Coverflow Carousel (Pro)'],
      isInvitation: true,
      status: 'published',
      themeId: 'cinematic',
      defaultTokens: {
        primary: '#C084FC',
        secondary: '#F59E0B',
        background: '#0D0916',
        text: '#FAF5FF',
        mutedText: '#D8B4FE',
      },
      defaultEffects: {
        textAnimation: 'shimmer',
        backgroundEffect: 'stars',
        backgroundIntensity: 'medium',
        cursorEffect: 'glowing-cursor',
        celebrationBurst: 'sparkles',
        burstTrigger: 'start',
        interactiveSurprise: 'gift-box',
      },
      defaultLayout: {
        experienceMode: 'scroll',
        imageLayoutStyle: 'cinematic-strips',
        carouselMode: 'coverflow',
        autoplay: true,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'engagement-golden-ring',
      name: 'Golden Ring Engagement',
      category: 'engagement',
      description: 'Editorial split-screen engagement & save-the-date invitation with couple story, venue details, and full photo carousel.',
      version: 1,
      isPremium: true,
      pricingTier: 'paid',
      priceInr: 149,
      tags: ['engagement', 'save-the-date', 'invitation', 'couple', 'paid'],
      rating: 4.9,
      salesCount: 178,
      previewImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80',
      features: ['Save The Date', 'Couple Timeline', '3D & Fade Carousel', 'AI Love Story', 'Guest RSVP'],
      isInvitation: true,
      status: 'published',
      themeId: 'royal-gold',
      defaultTokens: {
        primary: '#FBBF24',
        secondary: '#F472B6',
        background: '#140F1C',
        text: '#FFFBEB',
        mutedText: '#FDE68A',
      },
      defaultEffects: {
        textAnimation: 'word-reveal',
        backgroundEffect: 'aurora',
        backgroundIntensity: 'low',
        cursorEffect: 'sparkle-trail',
        celebrationBurst: 'hearts',
        burstTrigger: 'start',
        interactiveSurprise: 'hidden-message',
      },
      defaultLayout: {
        experienceMode: 'scroll',
        imageLayoutStyle: 'split-editorial',
        carouselMode: 'fade',
        autoplay: true,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'baby-shower-little-star',
      name: 'Little Star Baby Shower',
      category: 'baby-shower',
      description: 'Soft pastel clouds & starlight baby shower invitation website with event details, surprise reveal, and warm guestbook wishes.',
      version: 1,
      isPremium: false,
      pricingTier: 'free',
      priceInr: 0,
      tags: ['baby-shower', 'pastel', 'invitation', 'family', 'free'],
      rating: 4.8,
      salesCount: 295,
      previewImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=80',
      features: ['100% Free', 'Venue & Time', 'Surprise Reveal', 'Guestbook Wishes'],
      isInvitation: true,
      status: 'published',
      themeId: 'pastel-dreams',
      defaultTokens: {
        primary: '#60A5FA',
        secondary: '#F472B6',
        background: '#0F172A',
        text: '#F8FAFC',
        mutedText: '#BAE6FD',
      },
      defaultEffects: {
        textAnimation: 'floating',
        backgroundEffect: 'bubbles',
        backgroundIntensity: 'low',
        cursorEffect: 'spotlight',
        celebrationBurst: 'balloons',
        burstTrigger: 'button',
        interactiveSurprise: 'balloon-release',
      },
      defaultLayout: {
        experienceMode: 'scroll',
        imageLayoutStyle: 'polaroid-stack',
        carouselMode: 'horizontal',
        autoplay: false,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'festival-lantern-soiree',
      name: 'Festive Lantern Soirée',
      category: 'festival',
      description: 'Warm golden-lantern celebration invite for Diwali, Eid, Christmas, or New Year gatherings. Free site with Pro AI & Carousel.',
      version: 1,
      isPremium: false,
      pricingTier: 'semi',
      priceInr: 0,
      tags: ['festival', 'diwali', 'party', 'invitation', 'semi'],
      rating: 4.7,
      salesCount: 231,
      previewImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
      features: ['Free Invitation Site', 'Fireworks Canvas', 'AI Invite Text (Pro)', 'Photo Carousel (Pro)'],
      isInvitation: true,
      status: 'published',
      themeId: 'fireworks',
      defaultTokens: {
        primary: '#F59E0B',
        secondary: '#EF4444',
        background: '#160B05',
        text: '#FFF7ED',
        mutedText: '#FED7AA',
      },
      defaultEffects: {
        textAnimation: 'glow',
        backgroundEffect: 'fireworks',
        backgroundIntensity: 'medium',
        cursorEffect: 'sparkle-trail',
        celebrationBurst: 'fireworks',
        burstTrigger: 'start',
        interactiveSurprise: 'gift-box',
      },
      defaultLayout: {
        experienceMode: 'scroll',
        imageLayoutStyle: 'carousel',
        carouselMode: 'parallax',
        autoplay: true,
        sections: defaultSections,
      },
      createdAt: now,
      updatedAt: now,
    },
  ];

  const music: MusicTrackRecord[] = [
    {
      id: 'track-birthday-joy',
      title: 'Birthday Joy Chimes',
      artist: 'Celebrations Studio',
      category: 'Birthday',
      durationSec: 48,
      tempoBpm: 112,
      synthPreset: 'birthday',
      licenseType: 'Platform Royalty-Free',
      attribution: 'Celebrations Studio Original',
      isPremium: false,
    },
    {
      id: 'track-warm-piano',
      title: 'Warm Memory Piano',
      artist: 'Celebrations Studio',
      category: 'Emotional piano',
      durationSec: 60,
      tempoBpm: 76,
      synthPreset: 'piano',
      licenseType: 'Platform Royalty-Free',
      attribution: 'Celebrations Studio Original',
      isPremium: false,
    },
    {
      id: 'track-starlight-romance',
      title: 'Starlight Waltz',
      artist: 'Celebrations Studio',
      category: 'Romantic',
      durationSec: 54,
      tempoBpm: 88,
      synthPreset: 'romance',
      licenseType: 'Platform Royalty-Free',
      attribution: 'Celebrations Studio Original',
      isPremium: false,
    },
    {
      id: 'track-neon-celebrate',
      title: 'Neon Confetti Beat',
      artist: 'Celebrations Studio',
      category: 'Celebration',
      durationSec: 45,
      tempoBpm: 124,
      synthPreset: 'party',
      licenseType: 'Platform Royalty-Free',
      attribution: 'Celebrations Studio Original',
      isPremium: false,
    },
    {
      id: 'track-midnight-fireworks',
      title: 'Midnight Countdown Anthem',
      artist: 'Celebrations Studio',
      category: 'New Year',
      durationSec: 64,
      tempoBpm: 108,
      synthPreset: 'fireworks',
      licenseType: 'Platform Royalty-Free',
      attribution: 'Celebrations Studio Original',
      isPremium: false,
    },
    {
      id: 'track-best-friends',
      title: 'Golden Days Acoustic',
      artist: 'Celebrations Studio',
      category: 'Friendship',
      durationSec: 52,
      tempoBpm: 100,
      synthPreset: 'friendship',
      licenseType: 'Platform Royalty-Free',
      attribution: 'Celebrations Studio Original',
      isPremium: false,
    },
  ];

  const celebrations: CelebrationRecord[] = [
    {
      id: 'cel-sample-1',
      userId: 'user-demo-1',
      slug: 'rahul-birthday-2026',
      category: 'birthday',
      templateId: 'birthday-dreamy',
      templateVersion: 1,
      status: 'published',
      visibility: 'public',
      recipient: {
        name: 'Rahul',
        displayName: 'Rahul',
        relationship: 'Best Friend',
        date: '2026-12-15',
        language: 'English',
      },
      sender: {
        name: 'Sunny',
      },
      content: {
        title: 'Happy Birthday, Rahul!',
        introduction: 'Today is all about celebrating the light, laughter, and unforgettable memories you bring into our lives.',
        message:
          'From late-night chai runs to chasing big dreams, every chapter with you has been an adventure worth cherishing.\n\nMay this new year bring you bold opportunities, genuine joy, and moments that make you smile from ear to ear.',
        quotes: [
          'Count your life by smiles, not tears. Count your age by friends, not years.',
          'The best memories are made with the people who feel like home.',
          'Here is to another year of laughing until our sides hurt!',
        ],
        closingMessage: 'Wishing you the brightest year ahead. Always cheering for you!',
        hiddenSurpriseMessage: 'Pack your bags — weekend road trip is officially on me next month!',
      },
      theme: {
        id: 'dreamy-pink',
        tokens: templates[0].defaultTokens,
        typography: { heading: 'display', body: 'sans' },
        borderRadius: 'rounded',
        cardStyle: 'glass',
      },
      music: {
        enabled: true,
        trackId: 'track-birthday-joy',
        volume: 0.45,
        loop: true,
        fadeIn: true,
      },
      layout: templates[0].defaultLayout,
      effects: templates[0].defaultEffects,
      media: [
        {
          id: 'sample-img-1',
          url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
          caption: 'Sparklers & late-night celebrations',
          altText: 'Colorful celebration sparklers at night',
          order: 0,
          animation: { entrance: 'zoom-in', transition: 'fade', durationMs: 800, delayMs: 100 },
        },
        {
          id: 'sample-img-2',
          url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
          caption: 'Balloons, confetti, and endless laughter',
          altText: 'Festive balloons floating in warm light',
          order: 1,
          animation: { entrance: 'ken-burns', transition: 'fade', durationMs: 1000, delayMs: 150 },
        },
        {
          id: 'sample-img-3',
          url: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=1200&q=80',
          caption: 'Make a wish and blow out the candles!',
          altText: 'Birthday cake with glowing candles',
          order: 2,
          animation: { entrance: 'blur-reveal', transition: 'zoom', durationMs: 900, delayMs: 150 },
        },
      ],
      settings: {
        passwordProtected: false,
        allowDownload: true,
        allowWishes: true,
        allowReactions: true,
        expiresAt: null,
        scheduledAt: null,
        imageLimit: 5,
      },
      visitorWishes: [
        {
          id: 'wish-1',
          author: 'Aarav',
          message: 'Happy Birthday legend! Have an amazing year ahead!',
          createdAt: now,
        },
      ],
      reactions: { '🎉': 12, '❤️': 9, '🎂': 7 },
      viewCount: 42,
      publishedAt: now,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'cel-sample-2',
      userId: 'user-demo-1',
      slug: 'new-year-2027-countdown',
      category: 'new-year',
      templateId: 'new-year-fireworks',
      templateVersion: 1,
      status: 'published',
      visibility: 'public',
      recipient: {
        name: 'Friends & Family',
        displayName: 'Everyone',
        relationship: 'Community',
        date: '2027-01-01T00:00:00',
        language: 'English',
      },
      sender: {
        name: 'Sunny',
      },
      content: {
        title: 'Welcome 2027!',
        introduction: 'Counting down the final moments to a brand-new chapter filled with hope and wonder.',
        message:
          'Thank you for every shared smile, every kind word, and every memory we built together this year.\n\nMay 2027 bring clarity, courage, and unforgettable celebrations.',
        quotes: ['Every new beginning comes from some other beginning’s end.'],
        closingMessage: 'Cheers to 2027!',
        hiddenSurpriseMessage: 'Here is to our biggest year yet!',
      },
      theme: {
        id: 'fireworks',
        tokens: templates[3].defaultTokens,
        typography: { heading: 'display', body: 'sans' },
        borderRadius: 'rounded',
        cardStyle: 'glass',
      },
      music: {
        enabled: true,
        trackId: 'track-midnight-fireworks',
        volume: 0.45,
        loop: true,
        fadeIn: true,
      },
      layout: templates[3].defaultLayout,
      effects: templates[3].defaultEffects,
      media: [
        {
          id: 'sample-ny-1',
          url: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=1200&q=80',
          caption: 'Midnight fireworks lighting up the sky',
          altText: 'Fireworks over night sky',
          order: 0,
          animation: { entrance: 'zoom-in', transition: 'fade', durationMs: 900, delayMs: 100 },
        },
      ],
      settings: {
        passwordProtected: false,
        allowDownload: false,
        allowWishes: true,
        allowReactions: true,
        expiresAt: null,
        scheduledAt: null,
        imageLimit: 5,
      },
      visitorWishes: [],
      reactions: { '🎆': 18, '🥂': 10 },
      viewCount: 28,
      publishedAt: now,
      createdAt: now,
      updatedAt: now,
    },
  ];

  return {
    users,
    celebrations,
    templates,
    music,
    analytics: [],
    aiUsage: [],
    reports: [],
    contacts: [],
  };
}

class LocalStore {
  private data: DatabaseSchema;
  private cache = new Map<string, { value: unknown; expiresAt: number }>();

  constructor() {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });

    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw) as DatabaseSchema;
        const seed = createSeedData();
        let dirty = false;
        for (const tpl of seed.templates) {
          const existingIdx = this.data.templates.findIndex((t) => t.id === tpl.id);
          if (existingIdx === -1) {
            this.data.templates.push(tpl);
            dirty = true;
          } else {
            const existing = this.data.templates[existingIdx];
            if (!existing.defaultLayout?.imageLayoutStyle) {
              existing.defaultLayout = tpl.defaultLayout;
              dirty = true;
            }
            if (!existing.pricingTier) {
              existing.pricingTier = tpl.pricingTier;
              existing.priceInr = tpl.priceInr;
              existing.tags = tpl.tags;
              existing.rating = tpl.rating;
              existing.salesCount = tpl.salesCount;
              existing.previewImage = tpl.previewImage;
              existing.features = tpl.features;
              existing.isInvitation = tpl.isInvitation;
              existing.isPremium = tpl.isPremium;
              dirty = true;
            }
          }
        }
        if (!this.data.contacts) {
          this.data.contacts = [];
          dirty = true;
        }
        if (dirty) this.save();
      } catch {
        this.data = createSeedData();
        this.save();
      }
    } else {
      this.data = createSeedData();
      this.save();
    }
  }

  get db(): DatabaseSchema {
    return this.data;
  }

  save(): void {
    fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
  }

  getCache<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return entry.value as T;
  }

  setCache(key: string, value: unknown, ttlMs = 30_000): void {
    this.cache.set(key, { value, expiresAt: Date.now() + ttlMs });
  }

  invalidateCache(prefix: string): void {
    for (const key of this.cache.keys()) {
      if (key.startsWith(prefix)) {
        this.cache.delete(key);
      }
    }
  }
}

export const store = new LocalStore();
