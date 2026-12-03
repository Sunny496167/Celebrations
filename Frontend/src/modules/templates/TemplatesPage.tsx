import { ArrowRight, Heart, Lock, Monitor, Palette, Smartphone, Sparkles, Wand2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../app/providers/AuthProvider';
import { EXPERIENCE_FORMAT_REGISTRY } from '../../celebration-engine/experiences/experienceRegistry';
import { ScreenExperienceEngine } from '../../celebration-engine/experiences/ScreenExperienceEngine';
import { CelebrationRenderer } from '../../celebration-engine/renderer/CelebrationRenderer';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';
import { apiFetch } from '../../services/api';
import type { CelebrationConfig, ExperienceMode, TemplateItem } from '../../types/celebration';
import { Navbar } from '../landing/components/Navbar';

export const COLOR_PALETTES = [
  { id: 'moonlit-neon', name: 'Moonlit Neon', primary: '#FF2E93', secondary: '#EC4899', background: '#140510', text: '#FFF1F7', mutedText: '#F5B8D5' },
  { id: 'candlelight', name: 'Candlelight Crimson', primary: '#F59E0B', secondary: '#DC2626', background: '#120607', text: '#FEF3C7', mutedText: '#D6B69C' },
  { id: 'dreamy-violet', name: 'Dreamy Violet', primary: '#E879B9', secondary: '#8B5CF6', background: '#17152A', text: '#FFFFFF', mutedText: '#E9C8E2' },
  { id: 'royal-gold', name: 'Royal Gold', primary: '#F59E0B', secondary: '#FDE68A', background: '#12100E', text: '#FFFBEB', mutedText: '#D6C7A9' },
  { id: 'cyber-cyan', name: 'Cyber Neon', primary: '#22D3EE', secondary: '#F43F5E', background: '#09090B', text: '#FAFAFA', mutedText: '#A1A1AA' },
  { id: 'pastel-rose', name: 'Pastel Rose', primary: '#FB7185', secondary: '#34D399', background: '#131629', text: '#F8FAFC', mutedText: '#CBD5E1' },
];

export function TemplatesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedTpl, setSelectedTpl] = useState<TemplateItem | null>(null);
  const [tokens, setTokens] = useState(COLOR_PALETTES[0]);
  const [experienceMode, setExperienceMode] = useState<ExperienceMode>('screens');
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [previewView, setPreviewView] = useState<'live' | 'chapters'>('live');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    apiFetch<TemplateItem[]>('/api/v1/templates').then((list) => {
      setTemplates(list);
      const moonlit = list.find((t) => t.id === 'moonlit-memories') ?? list[0];
      if (moonlit) {
        setSelectedTpl(moonlit);
        setTokens({
          id: moonlit.id,
          name: moonlit.name,
          ...moonlit.defaultTokens,
        });
      }
    });
  }, []);

  const filtered = useMemo(() => {
    if (categoryFilter === 'all') return templates;
    return templates.filter((t) => t.category === categoryFilter);
  }, [templates, categoryFilter]);

  const previewConfig: CelebrationConfig | null = useMemo(() => {
    if (!selectedTpl) return null;
    return {
      id: 'template-preview',
      slug: 'preview',
      category: selectedTpl.category,
      templateId: selectedTpl.id,
      templateVersion: selectedTpl.version,
      status: 'published',
      visibility: 'public',
      recipient: { name: 'Manishaa', displayName: 'Manishaa', relationship: 'Special Someone', date: '2026-07-08', language: 'English' },
      sender: { name: 'Sunny' },
      content: {
        title: selectedTpl.id === 'letters-of-us' ? 'Letters Of Us' : `Happy ${selectedTpl.category.replace(/-/g, ' ')}, Manishaa!`,
        introduction: 'Turn their special day into a memory they will never forget.',
        message: 'Every day with you feels like a gift I never want to unwrap too fast. Here is to our brightest memories and every chapter still ahead.',
        quotes: ['Every memory has a story. We turn it into a gift.', 'Wishing you a day as beautiful as you are.'],
        closingMessage: 'Forever & Always ♡',
        hiddenSurpriseMessage: 'You are my favorite chapter! ✨',
      },
      theme: {
        id: selectedTpl.themeId,
        tokens: {
          primary: tokens.primary,
          secondary: tokens.secondary,
          background: tokens.background,
          text: tokens.text,
          mutedText: tokens.mutedText,
        },
        typography: { heading: 'display', body: 'sans' },
        borderRadius: 'rounded',
        cardStyle: 'glass',
      },
      music: { enabled: true, trackId: 'track-birthday-joy', volume: 0.4, loop: true, fadeIn: true },
      layout: {
        ...selectedTpl.defaultLayout,
        experienceMode: selectedTpl.id === 'midnight-garden' ? 'scroll' : experienceMode,
      },
      effects: selectedTpl.defaultEffects,
      media: [
        {
          id: 'tpl-m1',
          url: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80',
          caption: 'Our Smile',
          altText: 'Celebration cake',
          order: 0,
          animation: { entrance: 'zoom-in', transition: 'fade', durationMs: 800, delayMs: 100 },
        },
        {
          id: 'tpl-m2',
          url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
          caption: 'Our Favourite Moment',
          altText: 'Sunset together',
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
      settings: { passwordProtected: false, allowDownload: false, allowWishes: false, allowReactions: false, imageLimit: 5 },
      visitorWishes: [],
      reactions: {},
      viewCount: 0,
      publishedAt: null,
    };
  }, [selectedTpl, tokens]);

  const handleUseTemplate = async () => {
    if (!selectedTpl) return;
    if (!user) {
      navigate('/auth?mode=register');
      return;
    }
    setCreating(true);
    try {
      const created = await apiFetch<CelebrationConfig>('/api/v1/celebrations', {
        method: 'POST',
        body: JSON.stringify({
          category: selectedTpl.category,
          templateId: selectedTpl.id,
          experienceMode,
          themeTokens: {
            primary: tokens.primary,
            secondary: tokens.secondary,
            background: tokens.background,
            text: tokens.text,
            mutedText: tokens.mutedText,
          },
        }),
      });
      navigate(`/builder/${created.id}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Could not create from template');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#100B24] text-white">
      <AuroraBackground primary={tokens.primary} secondary={tokens.secondary} background="#100B24" intensity="medium" />
      <Navbar />

      <main className="mx-auto max-w-[1500px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#FF9B62]">
              <Sparkles className="h-3.5 w-3.5" /> Interactive Template Gallery
            </span>
            <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Preview Templates & Color Palettes Before Creating
            </h1>
          </div>
          <button
            type="button"
            onClick={handleUseTemplate}
            disabled={!selectedTpl || creating}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F04CA8] to-[#A855F7] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(240,76,168,0.5)] transition hover:scale-[1.02] disabled:opacity-50"
          >
            <Wand2 className="h-4 w-4" />
            {creating ? 'Preparing Builder...' : `Use "${selectedTpl?.name ?? 'Template'}"`}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* LEFT: Template List + Color Palette Selection */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {['all', 'birthday', 'anniversary', 'new-year', 'friendship'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize transition ${
                    categoryFilter === cat
                      ? 'bg-[#F04CA8] text-white'
                      : 'border border-white/15 bg-white/5 text-[#C4B8D9] hover:text-white'
                  }`}
                >
                  {cat.replace(/-/g, ' ')}
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {filtered.map((tpl) => {
                const isSelected = selectedTpl?.id === tpl.id;
                return (
                  <motion.button
                    key={tpl.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    onClick={() => {
                      setSelectedTpl(tpl);
                      setTokens({ id: tpl.id, name: tpl.name, ...tpl.defaultTokens });
                      setExperienceMode(tpl.defaultLayout?.experienceMode ?? 'screens');
                    }}
                    className={`rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-[#F04CA8] bg-[#F04CA8]/15 shadow-[0_0_24px_rgba(240,76,168,0.3)]'
                        : 'border-white/10 bg-[#170F30]/75 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-white">{tpl.name}</span>
                      <div className="flex gap-1">
                        <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: tpl.defaultTokens.primary }} />
                        <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: tpl.defaultTokens.secondary }} />
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C4B8D9]">{tpl.description}</p>
                    <div className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-wider text-white/60">
                      <span className="rounded-full bg-white/10 px-2 py-0.5">{tpl.category}</span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5">
                        {tpl.defaultLayout?.imageLayoutStyle ?? 'carousel'}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Experience Format Selector */}
            <SpotlightCard className="bg-[#170F30]/80 p-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Experience Format
              </h2>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {EXPERIENCE_FORMAT_REGISTRY.map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => {
                      setExperienceMode(fmt.id);
                      setPreviewView('live');
                    }}
                    className={`rounded-xl border p-3 text-left transition ${
                      experienceMode === fmt.id
                        ? 'border-[#F04CA8] bg-[#F04CA8]/15'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-white">{fmt.label}</span>
                    </div>
                    <span className="mt-1 inline-block rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/75">
                      {fmt.badge}
                    </span>
                  </button>
                ))}
              </div>
            </SpotlightCard>

            {/* Color Palette Selector */}
            <SpotlightCard className="bg-[#170F30]/80 p-5">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-white">
                <Palette className="h-4 w-4 text-[#F04CA8]" /> Choose Color Palette
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {COLOR_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => setTokens(pal)}
                    className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left text-xs transition ${
                      tokens.primary === pal.primary && tokens.background === pal.background
                        ? 'border-[#F04CA8] bg-white/10'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="flex -space-x-1">
                      <span className="h-4 w-4 rounded-full border border-white/30" style={{ backgroundColor: pal.primary }} />
                      <span className="h-4 w-4 rounded-full border border-white/30" style={{ backgroundColor: pal.secondary }} />
                    </div>
                    <span className="font-medium">{pal.name}</span>
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-xs">
                <label className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5">
                  <span className="text-white/70">Primary</span>
                  <input
                    type="color"
                    value={tokens.primary}
                    onChange={(e) => setTokens((t) => ({ ...t, primary: e.target.value }))}
                    className="h-6 w-8 cursor-pointer bg-transparent"
                  />
                </label>
                <label className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5">
                  <span className="text-white/70">Accent</span>
                  <input
                    type="color"
                    value={tokens.secondary}
                    onChange={(e) => setTokens((t) => ({ ...t, secondary: e.target.value }))}
                    className="h-6 w-8 cursor-pointer bg-transparent"
                  />
                </label>
                <label className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5">
                  <span className="text-white/70">Canvas</span>
                  <input
                    type="color"
                    value={tokens.background}
                    onChange={(e) => setTokens((t) => ({ ...t, background: e.target.value }))}
                    className="h-6 w-8 cursor-pointer bg-transparent"
                  />
                </label>
              </div>
            </SpotlightCard>
          </div>

          {/* RIGHT: Sticky Interactive Preview Section */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-black/70 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5 text-xs">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPreviewView('live')}
                    className={`rounded-full px-3 py-1 font-medium ${
                      previewView === 'live' ? 'bg-[#F04CA8] text-white' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {experienceMode === 'screens' ? '6-Screen Interactive' : experienceMode === 'landing' ? 'Landing Style' : 'Scroll Story'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewView('chapters')}
                    className={`rounded-full px-3 py-1 font-medium ${
                      previewView === 'chapters' ? 'bg-[#F04CA8] text-white' : 'text-white/60 hover:text-white'
                    }`}
                  >
                    Chapter Overview
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    className={`rounded-md p-1.5 ${viewport === 'desktop' ? 'bg-white/20 text-white' : 'text-white/50'}`}
                    title="Desktop view"
                  >
                    <Monitor className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    className={`rounded-md p-1.5 ${viewport === 'mobile' ? 'bg-white/20 text-white' : 'text-white/50'}`}
                    title="Mobile view"
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div
                className={`mx-auto h-[560px] transition-all ${
                  previewView === 'live' && experienceMode === 'screens' ? 'overflow-hidden' : 'overflow-y-auto'
                } ${viewport === 'mobile' ? 'max-w-[390px] border-x border-white/10' : 'w-full'}`}
                style={{ backgroundColor: tokens.background }}
              >
                {previewView === 'live' && previewConfig ? (
                  experienceMode === 'screens' ? (
                    <ScreenExperienceEngine config={previewConfig} contained />
                  ) : (
                    <CelebrationRenderer config={previewConfig} isPreview />
                  )
                ) : selectedTpl ? (
                  <div className="p-5 sm:p-6">
                    <div className="text-center">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.28em]" style={{ color: tokens.mutedText }}>
                        {selectedTpl.category} Experience
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-wide" style={{ color: tokens.text }}>
                        {selectedTpl.name.toUpperCase()}
                      </h3>
                      <p className="font-script text-lg" style={{ color: tokens.primary }}>
                        Turn their special day into a memory they’ll never forget.
                      </p>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {[
                        { num: '01', title: 'ACCESS OUR WORLD', body: 'Unlock Surprise', icon: Lock },
                        { num: '02', title: 'HERO REVEAL', body: 'Happy Birthday, [Name]', icon: Heart },
                        { num: '03', title: 'PRECIOUS MEMORIES', body: `${selectedTpl.defaultLayout?.imageLayoutStyle ?? 'Polaroids'}`, icon: Sparkles },
                        { num: '04', title: 'A LETTER FROM THE HEART', body: 'AI-crafted or personal note', icon: Heart },
                      ].map((ch) => (
                        <motion.div
                          key={ch.num}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setPreviewView('live')}
                          className="cursor-pointer rounded-2xl border p-4 text-center backdrop-blur-md transition"
                          style={{
                            borderColor: `${tokens.primary}66`,
                            backgroundColor: `${tokens.primary}12`,
                            boxShadow: `0 0 22px ${tokens.primary}22`,
                          }}
                        >
                          <div className="text-left text-[10px] font-bold opacity-60">{ch.num}</div>
                          <ch.icon className="mx-auto h-5 w-5" style={{ color: tokens.primary }} />
                          <div className="mt-2 text-xs font-bold tracking-wider">{ch.title}</div>
                          <div className="mt-1 font-script text-base" style={{ color: tokens.mutedText }}>
                            {ch.body}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setPreviewView('live')}
                      className="mt-5 w-full rounded-full py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-lg"
                      style={{ background: `linear-gradient(135deg, ${tokens.primary}, ${tokens.secondary})` }}
                    >
                      Test Interactive Full Preview →
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
