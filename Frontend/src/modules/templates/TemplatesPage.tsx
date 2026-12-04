import {
  ArrowRight,
  Check,
  Crown,
  Eye,
  Heart,
  LayoutGrid,
  List,
  Lock,
  Maximize2,
  Minimize2,
  Monitor,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Tablet,
  Wand2,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../app/providers/AuthProvider';
import { CelebrationRenderer } from '../../celebration-engine/renderer/CelebrationRenderer';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import { apiFetch } from '../../services/api';
import type { CelebrationConfig, TemplateItem, TemplatePricingTier } from '../../types/celebration';
import { Navbar } from '../landing/components/Navbar';

export const COLOR_PALETTES = [
  { id: 'moonlit-neon', name: 'Moonlit Neon', primary: '#FF2E93', secondary: '#EC4899', background: '#140510', text: '#FFF1F7', mutedText: '#F5B8D5' },
  { id: 'royal-gold', name: 'Royal Gold', primary: '#D4AF37', secondary: '#9F1239', background: '#160B0E', text: '#FFFBEB', mutedText: '#E5D3B3' },
  { id: 'botanical-sage', name: 'Botanical Sage', primary: '#FB7185', secondary: '#34D399', background: '#121816', text: '#FFF1F2', mutedText: '#D1FAE5' },
  { id: 'dreamy-violet', name: 'Dreamy Violet', primary: '#E879B9', secondary: '#8B5CF6', background: '#17152A', text: '#FFFFFF', mutedText: '#E9C8E2' },
  { id: 'cyber-cyan', name: 'Cyber Neon', primary: '#22D3EE', secondary: '#F43F5E', background: '#09090B', text: '#FAFAFA', mutedText: '#A1A1AA' },
  { id: 'pastel-sky', name: 'Pastel Sky', primary: '#60A5FA', secondary: '#F472B6', background: '#0F172A', text: '#F8FAFC', mutedText: '#BAE6FD' },
];

const CATEGORY_OPTIONS = [
  { id: 'all', label: 'All Events' },
  { id: 'valentines-day', label: 'Valentine' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'wedding', label: 'Marriage & Wedding' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'friendship', label: 'Friendship' },
  { id: 'baby-shower', label: 'Baby Shower' },
  { id: 'festival', label: 'Festival' },
  { id: 'new-year', label: 'New Year' },
];

const TIER_OPTIONS: Array<{ id: 'all' | TemplatePricingTier; label: string; hint: string }> = [
  { id: 'all', label: 'All Tiers', hint: 'Every template' },
  { id: 'free', label: 'Free', hint: '100% Free website' },
  { id: 'semi', label: 'Semi (Free + Paid AI & Carousel)', hint: 'Free site · Pro AI & Carousel' },
  { id: 'paid', label: 'Paid', hint: 'Premium templates' },
];

const STYLE_OPTIONS = ['all', 'romantic', 'royal', 'modern', 'cute', 'minimal', 'cinematic'] as const;
const FEATURE_FILTERS = ['Music', 'Carousel', 'Interactive', 'RSVP', 'Gift', 'Countdown'];

function TierBadge({ tier, priceInr }: { tier: TemplatePricingTier; priceInr: number }) {
  if (tier === 'free') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
        FREE
      </span>
    );
  }
  if (tier === 'semi') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
        <Wand2 className="h-3 w-3" /> SEMI · Free Site
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/40 bg-gradient-to-r from-[#F04CA8]/30 to-[#F59E0B]/30 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
      <Crown className="h-3 w-3 text-[#F59E0B]" /> PAID · ₹{priceInr || 99}
    </span>
  );
}

export function TemplatesPage() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [tierFilter, setTierFilter] = useState<'all' | TemplatePricingTier>('all');
  const [styleFilter, setStyleFilter] = useState<string>('all');
  const [screenFilter, setScreenFilter] = useState<'all' | '4-5' | '6-7'>('all');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'popular' | 'trending' | 'newest' | 'rating'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('celebrationx_favorites') || '[]') as string[];
    } catch {
      return [];
    }
  });
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [previewTpl, setPreviewTpl] = useState<TemplateItem | null>(null);
  const [tokens, setTokens] = useState(COLOR_PALETTES[0]);
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [fullscreenPreview, setFullscreenPreview] = useState(false);
  const [creatingId, setCreatingId] = useState<string | null>(null);
  const [upgrading, setUpgrading] = useState(false);

  useEffect(() => {
    apiFetch<TemplateItem[]>('/api/v1/templates')
      .then((list) => setTemplates(list))
      .finally(() => setLoading(false));
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem('celebrationx_favorites', JSON.stringify(next));
      return next;
    });
  };

  const toggleFeatureFilter = (feat: string) => {
    setSelectedFeatures((prev) => (prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]));
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = templates.filter((t) => {
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      if (tierFilter !== 'all' && t.pricingTier !== tierFilter) return false;
      if (styleFilter !== 'all' && t.style !== styleFilter) return false;
      if (onlyFavorites && !favorites.includes(t.id)) return false;
      const sc = t.screenCount ?? 6;
      if (screenFilter === '4-5' && sc > 5) return false;
      if (screenFilter === '6-7' && sc < 6) return false;
      if (selectedFeatures.length > 0) {
        const featText = `${(t.features ?? []).join(' ')} ${(t.tags ?? []).join(' ')} ${t.description}`.toLowerCase();
        if (!selectedFeatures.every((f) => featText.includes(f.toLowerCase()))) return false;
      }
      if (q) {
        const hay = `${t.name} ${t.description} ${t.category} ${(t.tags ?? []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return (b.rating ?? 4.8) - (a.rating ?? 4.8);
      if (sortBy === 'trending') return (b.isInvitation ? 1 : 0) - (a.isInvitation ? 1 : 0) || (b.salesCount ?? 0) - (a.salesCount ?? 0);
      if (sortBy === 'newest') return (b.isInvitation ? 1 : 0) - (a.isInvitation ? 1 : 0);
      return (b.salesCount ?? 0) - (a.salesCount ?? 0);
    });
  }, [templates, categoryFilter, tierFilter, styleFilter, screenFilter, selectedFeatures, searchQuery, sortBy, onlyFavorites, favorites]);

  const openPreview = (tpl: TemplateItem) => {
    setPreviewTpl(tpl);
    setTokens({
      id: tpl.id,
      name: tpl.name,
      ...tpl.defaultTokens,
    });
    setViewport('desktop');
    setFullscreenPreview(false);
  };

  const previewConfig: CelebrationConfig | null = useMemo(() => {
    if (!previewTpl) return null;
    const isWedding = previewTpl.category === 'wedding' || previewTpl.category === 'engagement';
    return {
      id: 'template-preview',
      slug: 'preview',
      category: previewTpl.category,
      templateId: previewTpl.id,
      templateVersion: previewTpl.version,
      status: 'published',
      visibility: 'public',
      recipient: {
        name: isWedding ? 'Aarav & Ananya' : 'Manishaa',
        displayName: isWedding ? 'Aarav & Ananya' : 'Manishaa',
        relationship: isWedding ? 'Bride & Groom' : 'Guest of Honor',
        date: '2026-11-24',
        language: 'English',
      },
      sender: { name: 'Sunny Kumar' },
      eventDetails: previewTpl.isInvitation
        ? {
            eventTime: '6:30 PM onwards',
            venueName: 'The Grand Rosewood Lawn',
            venueAddress: '14 Heritage Avenue, Garden District',
            dressCode: isWedding ? 'Royal Traditional / Formal' : 'Festive Chic',
            rsvpEnabled: true,
          }
        : undefined,
      content: {
        title: isWedding
          ? 'Aarav & Ananya — Save The Date'
          : previewTpl.id === 'letters-of-us'
            ? 'Letters Of Us'
            : `You're Invited: ${previewTpl.name}`,
        introduction: 'Join us for an unforgettable evening filled with joy, music, and cherished memories.',
        message:
          'Your presence means the world to us. Come celebrate this milestone together with laughter, warm wishes, and a touch of magic.',
        quotes: [
          'Every celebration is brighter when shared with the people we love.',
          'Here is to new chapters and unforgettable memories.',
        ],
        closingMessage: 'With love & warm regards ♡',
        hiddenSurpriseMessage: 'Can’t wait to celebrate with you! ✨',
      },
      theme: {
        id: previewTpl.themeId,
        tokens: {
          primary: tokens.primary,
          secondary: tokens.secondary,
          background: tokens.background,
          text: tokens.text,
          mutedText: tokens.mutedText,
        },
        typography: { heading: isWedding ? 'serif' : 'display', body: 'sans' },
        borderRadius: 'rounded',
        cardStyle: 'glass',
      },
      music: { enabled: true, trackId: 'track-birthday-joy', volume: 0.4, loop: true, fadeIn: true },
      layout: previewTpl.defaultLayout,
      effects: previewTpl.defaultEffects,
      media: [
        {
          id: 'tpl-m1',
          url: previewTpl.previewImage || 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80',
          caption: 'Celebration Highlights',
          altText: 'Celebration highlight',
          order: 0,
          animation: { entrance: 'zoom-in', transition: 'fade', durationMs: 800, delayMs: 100 },
        },
        {
          id: 'tpl-m2',
          url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
          caption: 'Cherished Moments',
          altText: 'Cherished moments',
          order: 1,
          animation: { entrance: 'ken-burns', transition: 'fade', durationMs: 900, delayMs: 100 },
        },
        {
          id: 'tpl-m3',
          url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
          caption: 'Together Forever',
          altText: 'Sparklers',
          order: 2,
          animation: { entrance: 'blur-reveal', transition: 'fade', durationMs: 800, delayMs: 100 },
        },
      ],
      settings: { passwordProtected: false, allowDownload: false, allowWishes: true, allowReactions: true, imageLimit: 5 },
      visitorWishes: [
        { id: 'w-1', author: 'Rohan M.', message: 'So excited to celebrate with you!', createdAt: new Date().toISOString() },
      ],
      reactions: {},
      viewCount: 0,
      publishedAt: null,
    };
  }, [previewTpl, tokens]);

  const handleUpgradePlan = async (planId: 'single' | 'creator') => {
    if (!user) {
      navigate('/auth?mode=register');
      return;
    }
    setUpgrading(true);
    try {
      await apiFetch('/api/v1/users/me', {
        method: 'PATCH',
        body: JSON.stringify({ planId }),
      });
      await refreshUser();
    } finally {
      setUpgrading(false);
    }
  };

  const handleUseTemplate = async (tpl: TemplateItem) => {
    if (!user) {
      navigate('/auth?mode=register');
      return;
    }
    if (tpl.pricingTier === 'paid' && user.planId === 'free') {
      openPreview(tpl);
      return;
    }
    setCreatingId(tpl.id);
    try {
      const created = await apiFetch<CelebrationConfig>('/api/v1/celebrations', {
        method: 'POST',
        body: JSON.stringify({
          category: tpl.category,
          templateId: tpl.id,
          experienceMode: tpl.defaultLayout?.experienceMode ?? 'scroll',
          themeTokens:
            previewTpl?.id === tpl.id
              ? {
                  primary: tokens.primary,
                  secondary: tokens.secondary,
                  background: tokens.background,
                  text: tokens.text,
                  mutedText: tokens.mutedText,
                }
              : tpl.defaultTokens,
        }),
      });
      navigate(`/builder/${created.id}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Unable to create from template');
    } finally {
      setCreatingId(null);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0D081D] text-white">
      <AuroraBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 4-Step Journey Banner */}
        <div className="mb-8 hidden grid-cols-4 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-xs backdrop-blur-md md:grid">
          {[
            ['1', 'Choose a Template', true],
            ['2', 'Fill Your Details', false],
            ['3', 'Generate & Publish', false],
            ['4', 'Share Link & QR', false],
          ].map(([num, label, active]) => (
            <div
              key={String(num)}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 ${
                active ? 'bg-gradient-to-r from-[#F04CA8]/25 to-[#A855F7]/25 text-white' : 'text-white/60'
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                  active ? 'bg-[#F04CA8] text-white' : 'bg-white/10 text-white/70'
                }`}
              >
                {num}
              </span>
              <span className="font-medium">{label}</span>
            </div>
          ))}
        </div>

        {/* Marketplace Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F04CA8]/40 bg-[#F04CA8]/15 px-3.5 py-1 text-xs font-semibold text-[#F9A8D4]">
              <Sparkles className="h-3.5 w-3.5" /> No-Code Celebration &amp; Invitation Marketplace
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
              Create Beautiful Celebration Websites
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#C4B8D9] sm:text-base">
              Pick a template, customize your story &amp; photos without writing a single line of code, and publish with
              a shareable URL &amp; printable QR code.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Valentine, Birthday, Wedding..."
              className="w-full rounded-2xl border border-white/15 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-[#F04CA8] focus:outline-none"
            />
          </div>
        </div>

        {/* Tier Filter Bar */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TIER_OPTIONS.map((t) => {
            const active = tierFilter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTierFilter(t.id)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  active
                    ? 'border-[#F04CA8] bg-[#F04CA8]/15 shadow-[0_0_24px_rgba(240,76,168,0.25)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <div className="text-sm font-semibold text-white">{t.label}</div>
                <div className="mt-0.5 text-xs text-white/55">{t.hint}</div>
              </button>
            );
          })}
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                categoryFilter === cat.id
                  ? 'bg-gradient-to-r from-[#F04CA8] to-[#A855F7] text-white shadow-md'
                  : 'border border-white/15 bg-white/5 text-white/75 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Marketplace Layout: Sidebar Filters + Results Grid/List */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
          {/* Left Filter Sidebar */}
          <aside className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5 h-fit">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/70">Style</h3>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {STYLE_OPTIONS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStyleFilter(st)}
                    className={`rounded-lg px-2.5 py-1 text-xs capitalize transition ${
                      styleFilter === st
                        ? 'bg-[#F04CA8] font-semibold text-white'
                        : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/70">Screens</h3>
              <div className="mt-2 space-y-1.5 text-xs">
                {[
                  ['all', 'All Screen Counts'],
                  ['4-5', '4 – 5 Screens'],
                  ['6-7', '6 – 7 Screens'],
                ].map(([val, label]) => (
                  <label key={val} className="flex cursor-pointer items-center gap-2 text-white/80">
                    <input
                      type="radio"
                      name="screenCount"
                      checked={screenFilter === val}
                      onChange={() => setScreenFilter(val as 'all' | '4-5' | '6-7')}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/70">Features</h3>
              <div className="mt-2 space-y-1.5 text-xs">
                {FEATURE_FILTERS.map((feat) => (
                  <label key={feat} className="flex cursor-pointer items-center gap-2 text-white/80">
                    <input
                      type="checkbox"
                      checked={selectedFeatures.includes(feat)}
                      onChange={() => toggleFeatureFilter(feat)}
                    />
                    {feat}
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setOnlyFavorites((v) => !v)}
                className={`flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  onlyFavorites
                    ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                    : 'border-white/15 bg-white/5 text-white/75 hover:bg-white/10'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-current' : ''}`} />
                Favorites ({favorites.length})
              </button>
            </div>
          </aside>

          {/* Main Catalog Area */}
          <div>
            {/* Toolbar: Count, Sort, Grid/List */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs">
              <span className="text-white/70">
                <strong className="text-white">{filtered.length}</strong> templates found
              </span>

              <div className="flex items-center gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'popular' | 'trending' | 'newest' | 'rating')}
                  className="rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white"
                >
                  <option value="popular">Sort: Popular</option>
                  <option value="trending">Sort: Trending</option>
                  <option value="newest">Sort: Newest</option>
                  <option value="rating">Sort: Top Rated</option>
                </select>

                <div className="flex rounded-lg border border-white/15 bg-black/30 p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`rounded-md p-1.5 ${viewMode === 'grid' ? 'bg-white/15 text-white' : 'text-white/50'}`}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`rounded-md p-1.5 ${viewMode === 'list' ? 'bg-white/15 text-white' : 'text-white/50'}`}
                    aria-label="List view"
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-96 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-12 text-center">
                <p className="text-base font-medium text-white">No templates match your filters.</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter('all');
                    setTierFilter('all');
                    setStyleFilter('all');
                    setScreenFilter('all');
                    setSelectedFeatures([]);
                    setOnlyFavorites(false);
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-full bg-white/10 px-5 py-2 text-xs font-semibold hover:bg-white/20"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3'
                    : 'mt-6 space-y-4'
                }
              >
                {filtered.map((tpl) => {
                  const lockedPaid = tpl.pricingTier === 'paid' && (!user || user.planId === 'free');
                  const isFav = favorites.includes(tpl.id);
                  return (
                    <motion.article
                      key={tpl.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`group overflow-hidden rounded-3xl border border-white/12 bg-[#16102B]/90 shadow-xl transition hover:-translate-y-0.5 hover:border-[#F04CA8]/50 ${
                        viewMode === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'
                      }`}
                    >
                      {/* Thumbnail */}
                      <div
                        className={`relative overflow-hidden bg-black/40 ${
                          viewMode === 'list' ? 'aspect-[16/10] sm:w-72 sm:shrink-0' : 'aspect-[16/10]'
                        }`}
                      >
                        <img
                          src={tpl.previewImage}
                          alt={tpl.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#16102B] via-black/20 to-transparent" />

                        <div className="absolute left-3 top-3 flex items-center gap-1.5">
                          <TierBadge tier={tpl.pricingTier} priceInr={tpl.priceInr} />
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(tpl.id)}
                          aria-label="Toggle favorite"
                          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition hover:scale-110"
                        >
                          <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-white/80'}`} />
                        </button>

                        <span className="absolute bottom-2.5 right-3 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                          {tpl.screenCount ?? 6} Screens
                        </span>

                        <button
                          type="button"
                          onClick={() => openPreview(tpl)}
                          className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition group-hover:opacity-100"
                        >
                          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#100B24] shadow-lg">
                            <Eye className="h-3.5 w-3.5" /> Live Preview
                          </span>
                        </button>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-white/60">
                            <span className="uppercase tracking-wider">
                              {tpl.category.replace(/-/g, ' ')} {tpl.style ? `· ${tpl.style}` : ''}
                            </span>
                            <span className="flex items-center gap-1 text-amber-300">
                              <Star className="h-3.5 w-3.5 fill-current" /> {tpl.rating?.toFixed(1) ?? '4.8'}
                              <span className="text-white/40">({tpl.salesCount ?? 120})</span>
                            </span>
                          </div>

                          <h2 className="mt-1.5 font-display text-lg font-bold text-white">{tpl.name}</h2>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#C4B8D9]">
                            {tpl.description}
                          </p>

                          {tpl.pricingTier === 'semi' && (
                            <div className="mt-3 rounded-xl border border-amber-400/25 bg-amber-500/10 px-3 py-1.5 text-[11px] text-amber-200">
                              Website is <strong>Free</strong> · AI Wishes &amp; Carousel require Pro
                            </div>
                          )}

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {(tpl.features ?? []).slice(0, 3).map((feat) => (
                              <span
                                key={feat}
                                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/75"
                              >
                                {feat}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                          <button
                            type="button"
                            onClick={() => openPreview(tpl)}
                            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                          >
                            <Eye className="h-3.5 w-3.5" /> Preview
                          </button>
                          <button
                            type="button"
                            disabled={creatingId === tpl.id}
                            onClick={() => handleUseTemplate(tpl)}
                            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition ${
                              lockedPaid
                                ? 'border border-rose-400/40 bg-rose-500/20 hover:bg-rose-500/30'
                                : 'bg-gradient-to-r from-[#F04CA8] to-[#A855F7] hover:opacity-90'
                            }`}
                          >
                            {lockedPaid ? (
                              <>
                                <Lock className="h-3.5 w-3.5" /> Unlock (₹{tpl.priceInr || 99})
                              </>
                            ) : creatingId === tpl.id ? (
                              'Creating...'
                            ) : (
                              <>
                                Use Template <ArrowRight className="h-3.5 w-3.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Live Preview Modal */}
      {previewTpl && previewConfig && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md ${
            fullscreenPreview ? 'p-0' : 'p-4'
          }`}
        >
          <div
            className={`flex flex-col overflow-hidden border border-white/15 bg-[#120D24] shadow-2xl ${
              fullscreenPreview ? 'h-screen w-screen rounded-none' : 'h-[90vh] w-full max-w-6xl rounded-3xl'
            }`}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <TierBadge tier={previewTpl.pricingTier} priceInr={previewTpl.priceInr} />
                <div>
                  <h3 className="font-display text-base font-bold text-white">{previewTpl.name}</h3>
                  <p className="text-[11px] text-white/60">
                    {previewTpl.screenCount ?? 6} Screens ·{' '}
                    {previewTpl.pricingTier === 'semi'
                      ? 'Free site · AI & Carousel unlocked on Pro'
                      : previewTpl.pricingTier === 'paid'
                        ? 'Premium template · Unlocked with Single (₹99) or Creator (₹299)'
                        : '100% Free template'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Palette Swatches */}
                <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 md:flex">
                  {COLOR_PALETTES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      title={p.name}
                      onClick={() => setTokens(p)}
                      className={`h-4 w-4 rounded-full border ${tokens.id === p.id ? 'scale-125 border-white' : 'border-white/30'}`}
                      style={{ background: `linear-gradient(135deg, ${p.primary}, ${p.secondary})` }}
                    />
                  ))}
                </div>

                {/* Viewport Switcher: Desktop, Tablet, Mobile */}
                <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    className={`rounded-md p-1.5 ${viewport === 'desktop' ? 'bg-white/15 text-white' : 'text-white/50'}`}
                    aria-label="Desktop view"
                  >
                    <Monitor className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('tablet')}
                    className={`rounded-md p-1.5 ${viewport === 'tablet' ? 'bg-white/15 text-white' : 'text-white/50'}`}
                    aria-label="Tablet view"
                  >
                    <Tablet className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    className={`rounded-md p-1.5 ${viewport === 'mobile' ? 'bg-white/15 text-white' : 'text-white/50'}`}
                    aria-label="Mobile view"
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setFullscreenPreview((v) => !v)}
                  className="rounded-lg border border-white/10 p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
                  aria-label="Toggle fullscreen"
                >
                  {fullscreenPreview ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>

                {previewTpl.pricingTier === 'paid' && (!user || user.planId === 'free') ? (
                  <button
                    type="button"
                    disabled={upgrading}
                    onClick={() => handleUpgradePlan('single')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#F04CA8] px-4 py-2 text-xs font-bold text-white"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    {upgrading ? 'Upgrading...' : user ? 'Upgrade Plan (Demo ₹99)' : 'Sign Up to Unlock'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={creatingId === previewTpl.id}
                    onClick={() => handleUseTemplate(previewTpl)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F04CA8] to-[#A855F7] px-4 py-2 text-xs font-bold text-white"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {creatingId === previewTpl.id ? 'Creating...' : 'Use This Template'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPreviewTpl(null)}
                  className="rounded-lg border border-white/10 p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
                  aria-label="Close preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Preview Canvas */}
            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#07040F] p-4">
              <div
                className={`h-full overflow-y-auto rounded-2xl border border-white/15 transition-all ${
                  viewport === 'mobile' ? 'w-[390px]' : viewport === 'tablet' ? 'w-[768px]' : 'w-full'
                }`}
              >
                <CelebrationRenderer config={previewConfig} isPreview />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
