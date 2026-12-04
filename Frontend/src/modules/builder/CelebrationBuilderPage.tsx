import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  ExternalLink,
  Globe,
  ImagePlus,
  Loader2,
  Lock,
  Monitor,
  Music,
  Palette,
  Play,
  Plus,
  RotateCcw,
  Share2,
  Smartphone,
  Sparkles,
  Square,
  Tablet,
  Trash2,
  Wand2,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../app/providers/AuthProvider';
import { audioEngine } from '../../celebration-engine/audio/AudioEngine';
import { EXPERIENCE_FORMAT_REGISTRY } from '../../celebration-engine/experiences/experienceRegistry';
import { CelebrationRenderer } from '../../celebration-engine/renderer/CelebrationRenderer';
import { QRCodeCard } from '../../components/QRCodeCard';
import { apiFetch, getAuthToken } from '../../services/api';
import type {
  BackgroundEffect,
  CarouselMode,
  CelebrationCategory,
  CelebrationConfig,
  CursorEffect,
  ExperienceMode,
  ImageAnimationPreset,
  ImageLayoutStyle,
  MusicTrack,
  SurpriseType,
  TemplateItem,
  TextAnimationPreset,
  ThemeId,
} from '../../types/celebration';

const STEPS = [
  'Type & Template',
  'Recipient & Info',
  'Messages & AI',
  'Photos & Motion',
  'Music',
  'Theme & Layout',
  'Effects',
  'Privacy & Publish',
];

const CATEGORIES: Array<{ id: CelebrationCategory; label: string; emoji: string }> = [
  { id: 'birthday', label: 'Birthday', emoji: '🎂' },
  { id: 'new-year', label: 'New Year', emoji: '🎆' },
  { id: 'anniversary', label: 'Anniversary', emoji: '💍' },
  { id: 'wedding', label: 'Wedding', emoji: '💐' },
  { id: 'friendship', label: 'Friendship', emoji: '🤝' },
  { id: 'graduation', label: 'Graduation', emoji: '🎓' },
  { id: 'valentines-day', label: "Valentine's", emoji: '❤️' },
  { id: 'congratulations', label: 'Congrats', emoji: '🏆' },
  { id: 'farewell', label: 'Farewell', emoji: '👋' },
  { id: 'custom', label: 'Custom', emoji: '✨' },
];

const THEME_PRESETS: Array<{ id: ThemeId; name: string; primary: string; secondary: string; bg: string }> = [
  { id: 'dreamy-pink', name: 'Dreamy Pink', primary: '#E879B9', secondary: '#8B5CF6', bg: '#17152A' },
  { id: 'royal-gold', name: 'Royal Gold', primary: '#F59E0B', secondary: '#FDE68A', bg: '#12100E' },
  { id: 'neon-party', name: 'Neon Party', primary: '#22D3EE', secondary: '#F43F5E', bg: '#09090B' },
  { id: 'pastel-dreams', name: 'Pastel Dreams', primary: '#A78BFA', secondary: '#34D399', bg: '#131629' },
  { id: 'floral', name: 'Floral Rose', primary: '#FB7185', secondary: '#FDA4AF', bg: '#1F1016' },
  { id: 'fireworks', name: 'Midnight Sky', primary: '#38BDF8', secondary: '#FBBF24', bg: '#050816' },
  { id: 'cinematic', name: 'Cinematic', primary: '#E2E8F0', secondary: '#94A3B8', bg: '#0B0D13' },
  { id: 'minimal', name: 'Minimal', primary: '#6366F1', secondary: '#EC4899', bg: '#111827' },
];

export function CelebrationBuilderPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();

  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<CelebrationConfig | null>(null);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'tablet' | 'mobile' | 'closed'>('desktop');
  const [publishStage, setPublishStage] = useState<'idle' | 'generating' | 'ready'>('idle');
  const [copiedShare, setCopiedShare] = useState(false);

  const [aiTone, setAiTone] = useState('emotional');
  const [aiNote, setAiNote] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [previousContent, setPreviousContent] = useState<CelebrationConfig['content'] | null>(null);
  const [previewTrackId, setPreviewTrackId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [publishing, setPublishing] = useState(false);

  const saveTimer = useRef<number | null>(null);

  useEffect(() => {
    Promise.all([
      apiFetch<CelebrationConfig>(`/api/v1/celebrations/${id}`),
      apiFetch<TemplateItem[]>('/api/v1/templates'),
      apiFetch<MusicTrack[]>('/api/v1/music'),
    ])
      .then(([cel, tpls, mus]) => {
        setConfig(cel);
        setTemplates(tpls);
        setTracks(mus);
      })
      .catch(() => navigate('/dashboard'))
      .finally(() => setLoading(false));

    return () => {
      audioEngine.stop();
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [id, navigate]);

  const persistUpdate = useCallback(
    async (next: CelebrationConfig) => {
      setSaveState('saving');
      try {
        const updated = await apiFetch<CelebrationConfig>(`/api/v1/celebrations/${next.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            category: next.category,
            templateId: next.templateId,
            slug: next.slug,
            visibility: next.visibility,
            recipient: next.recipient,
            sender: next.sender,
            content: next.content,
            theme: next.theme,
            music: next.music,
            layout: next.layout,
            effects: next.effects,
            media: next.media,
            settings: next.settings,
          }),
        });
        setConfig(updated);
        setSaveState('saved');
      } catch {
        setSaveState('error');
      }
    },
    []
  );

  const updateConfig = (updater: (prev: CelebrationConfig) => CelebrationConfig) => {
    setConfig((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      if (saveTimer.current) clearTimeout(saveTimer.current);
      setSaveState('saving');
      saveTimer.current = window.setTimeout(() => {
        void persistUpdate(next);
      }, 650);
      return next;
    });
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || !config) return;
    setUploadError('');
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await fetch(`/api/v1/media/upload/${config.id}`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${getAuthToken()}` },
          body: formData,
        });
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.error?.message || 'Upload failed');
        }
        setConfig((prev) => (prev ? { ...prev, media: [...prev.media, json.data] } : prev));
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleAiGenerate = async () => {
    if (!config) return;
    setAiLoading(true);
    setPreviousContent(config.content);
    try {
      const res = await apiFetch<{
        headline: string;
        introduction: string;
        message: string;
        quotes: string[];
        closingMessage: string;
      }>('/api/v1/ai/generate-message', {
        method: 'POST',
        body: JSON.stringify({
          category: config.category,
          recipientName: config.recipient.name,
          senderName: config.sender.name,
          relationship: config.recipient.relationship || 'friend',
          tone: aiTone,
          language: config.recipient.language || 'English',
          contextNote: aiNote,
          templateId: config.templateId,
        }),
      });
      updateConfig((prev) => ({
        ...prev,
        content: {
          ...prev.content,
          title: res.headline,
          introduction: res.introduction,
          message: res.message,
          quotes: res.quotes,
          closingMessage: res.closingMessage,
        },
      }));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'AI generation failed');
    } finally {
      setAiLoading(false);
    }
  };

  const togglePublish = async () => {
    if (!config) return;
    const isPublishingNow = config.status !== 'published';
    if (isPublishingNow && (!config.recipient.name.trim() || !config.content.title.trim())) {
      alert('Please fill in Recipient Name and Celebration Title before publishing.');
      return;
    }
    setPublishing(true);
    if (isPublishingNow) setPublishStage('generating');
    try {
      await persistUpdate(config);
      const endpoint =
        config.status === 'published'
          ? `/api/v1/celebrations/${config.id}/unpublish`
          : `/api/v1/celebrations/${config.id}/publish`;
      const updated = await apiFetch<CelebrationConfig>(endpoint, { method: 'POST' });
      setConfig(updated);
      if (isPublishingNow) {
        setPublishStage('ready');
      }
    } catch (err) {
      setPublishStage('idle');
      alert(err instanceof Error ? err.message : 'Failed to update publication status');
    } finally {
      setPublishing(false);
    }
  };

  if (loading || !config) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090f] text-white">
        <Loader2 className="h-8 w-8 animate-spin text-pink-400" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#09090f] text-white">
      {/* Top Builder Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#09090f]/90 px-4 py-3 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Dashboard
            </button>
            <div>
              <h1 className="font-display text-sm font-semibold sm:text-base">{config.content.title}</h1>
              <p className="text-[11px] text-white/50">
                {saveState === 'saving' && 'Saving changes...'}
                {saveState === 'saved' && 'All changes saved'}
                {saveState === 'error' && 'Save failed — check connection'}
                {saveState === 'idle' && `Status: ${config.status}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center rounded-lg border border-white/10 bg-white/5 p-0.5 lg:flex">
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                className={`rounded-md p-1.5 ${previewMode === 'desktop' ? 'bg-pink-500 text-white' : 'text-white/60'}`}
                title="Desktop Preview"
              >
                <Monitor className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('tablet')}
                className={`rounded-md p-1.5 ${previewMode === 'tablet' ? 'bg-pink-500 text-white' : 'text-white/60'}`}
                title="Tablet Preview"
              >
                <Tablet className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`rounded-md p-1.5 ${previewMode === 'mobile' ? 'bg-pink-500 text-white' : 'text-white/60'}`}
                title="Mobile Preview"
              >
                <Smartphone className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('closed')}
                className={`rounded-md px-2 py-1 text-xs ${previewMode === 'closed' ? 'bg-pink-500 text-white' : 'text-white/60'}`}
              >
                Hide
              </button>
            </div>

            {config.status === 'published' && (
              <a
                href={`/c/${config.slug}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25"
              >
                <Eye className="h-3.5 w-3.5" /> Live Page
              </a>
            )}

            <button
              type="button"
              onClick={togglePublish}
              disabled={publishing}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-pink-500 to-violet-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg hover:opacity-90 disabled:opacity-50"
            >
              <Globe className="h-3.5 w-3.5" />
              {publishing ? 'Updating...' : config.status === 'published' ? 'Unpublish' : 'Publish'}
            </button>
          </div>
        </div>

        {/* Stepper */}
        <div className="mx-auto mt-3 flex max-w-[1600px] gap-1.5 overflow-x-auto pb-1">
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(idx)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                step === idx
                  ? 'bg-pink-500 text-white'
                  : idx < step
                  ? 'bg-white/10 text-white/90'
                  : 'bg-white/[0.04] text-white/50 hover:text-white'
              }`}
            >
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-black/25 text-[10px]">
                {idx < step ? <Check className="h-2.5 w-2.5" /> : idx + 1}
              </span>
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-6 p-4 sm:p-6 lg:flex-row">
        {/* Left Editor Panel */}
        <div className="flex-1 space-y-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-7">
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold">1. Choose Celebration Category</h2>
                <p className="text-sm text-white/60">Select the occasion to tailor templates and effects.</p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => updateConfig((p) => ({ ...p, category: cat.id }))}
                      className={`rounded-xl border p-3 text-left transition ${
                        config.category === cat.id
                          ? 'border-pink-500 bg-pink-500/15'
                          : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                      }`}
                    >
                      <div className="text-2xl">{cat.emoji}</div>
                      <div className="mt-1 text-xs font-semibold">{cat.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold">Select Template</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {templates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() =>
                        updateConfig((p) => ({
                          ...p,
                          templateId: tpl.id,
                          templateVersion: tpl.version,
                          theme: { ...p.theme, id: tpl.themeId, tokens: tpl.defaultTokens },
                          effects: tpl.defaultEffects,
                          layout: tpl.defaultLayout,
                        }))
                      }
                      className={`rounded-xl border p-4 text-left transition ${
                        config.templateId === tpl.id
                          ? 'border-pink-500 bg-pink-500/10'
                          : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{tpl.name}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                            tpl.isPremium ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {tpl.isPremium ? 'Premium' : 'Free'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-white/60">{tpl.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold">Color Palette</h3>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {[
                    { name: 'Moonlit Neon', primary: '#FF2E93', secondary: '#EC4899', background: '#140510' },
                    { name: 'Candlelight', primary: '#F59E0B', secondary: '#DC2626', background: '#120607' },
                    { name: 'Dreamy Violet', primary: '#E879B9', secondary: '#8B5CF6', background: '#17152A' },
                    { name: 'Royal Gold', primary: '#F59E0B', secondary: '#FDE68A', background: '#12100E' },
                    { name: 'Cyber Neon', primary: '#22D3EE', secondary: '#F43F5E', background: '#09090B' },
                    { name: 'Pastel Rose', primary: '#FB7185', secondary: '#34D399', background: '#131629' },
                  ].map((pal) => (
                    <button
                      key={pal.name}
                      type="button"
                      onClick={() =>
                        updateConfig((p) => ({
                          ...p,
                          theme: {
                            ...p.theme,
                            tokens: {
                              ...p.theme.tokens,
                              primary: pal.primary,
                              secondary: pal.secondary,
                              background: pal.background,
                            },
                          },
                        }))
                      }
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
                        config.theme.tokens.primary === pal.primary &&
                        config.theme.tokens.background === pal.background
                          ? 'border-pink-500 bg-pink-500/15'
                          : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: pal.primary }} />
                      <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: pal.secondary }} />
                      <span>{pal.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold">2. Recipient & Sender Details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs">
                  <span className="text-white/70">Recipient Name *</span>
                  <input
                    value={config.recipient.name}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, recipient: { ...p.recipient, name: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="text-white/70">Display Nickname</span>
                  <input
                    value={config.recipient.displayName || ''}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, recipient: { ...p.recipient, displayName: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="text-white/70">Sender Name</span>
                  <input
                    value={config.sender.name}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, sender: { ...p.sender, name: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="text-white/70">Relationship</span>
                  <input
                    value={config.recipient.relationship || ''}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, recipient: { ...p.recipient, relationship: e.target.value } }))
                    }
                    placeholder="Best Friend, Partner, Sister..."
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="text-white/70">Celebration Date (enables countdown)</span>
                  <input
                    type="datetime-local"
                    value={config.recipient.date || ''}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, recipient: { ...p.recipient, date: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="text-white/70">Language</span>
                  <select
                    value={config.recipient.language}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, recipient: { ...p.recipient, language: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                  </select>
                </label>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="text-sm font-semibold text-white">Event &amp; Invitation Details</h3>
                <p className="mt-0.5 text-xs text-white/55">
                  Used in invitation templates (Weddings, Birthdays, Engagements, Baby Showers &amp; Festivals).
                </p>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5 text-xs">
                    <span className="text-white/70">Event Time</span>
                    <input
                      value={config.eventDetails?.eventTime || ''}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          eventDetails: { ...p.eventDetails, eventTime: e.target.value },
                        }))
                      }
                      placeholder="6:30 PM onwards"
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                    />
                  </label>
                  <label className="space-y-1.5 text-xs">
                    <span className="text-white/70">Dress Code</span>
                    <input
                      value={config.eventDetails?.dressCode || ''}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          eventDetails: { ...p.eventDetails, dressCode: e.target.value },
                        }))
                      }
                      placeholder="Royal Traditional / Festive Chic"
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                    />
                  </label>
                  <label className="space-y-1.5 text-xs">
                    <span className="text-white/70">Venue Name</span>
                    <input
                      value={config.eventDetails?.venueName || ''}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          eventDetails: { ...p.eventDetails, venueName: e.target.value },
                        }))
                      }
                      placeholder="The Grand Rosewood Lawn"
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                    />
                  </label>
                  <label className="space-y-1.5 text-xs">
                    <span className="text-white/70">Venue Address</span>
                    <input
                      value={config.eventDetails?.venueAddress || ''}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          eventDetails: { ...p.eventDetails, venueAddress: e.target.value },
                        }))
                      }
                      placeholder="14 Heritage Avenue, Garden District"
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold">3. Messages & AI Assistant</h2>
                  <p className="text-xs text-white/60">Write your own words or generate personalized wishes with AI.</p>
                </div>
                {previousContent && (
                  <button
                    type="button"
                    onClick={() => {
                      updateConfig((p) => ({ ...p, content: previousContent }));
                      setPreviousContent(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Restore Previous
                  </button>
                )}
              </div>

              <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 p-4 space-y-3">
                {templates.find((t) => t.id === config.templateId)?.pricingTier === 'semi' &&
                  user?.planId === 'free' && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                      <span className="flex items-center gap-1.5">
                        <Lock className="h-3.5 w-3.5" /> Semi Template: Website is free, AI generation requires Pro.
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiFetch('/api/v1/users/me', {
                            method: 'PATCH',
                            body: JSON.stringify({ planId: 'single' }),
                          });
                          await refreshUser();
                        }}
                        className="rounded-md bg-amber-400/20 px-2.5 py-1 font-semibold text-amber-100 hover:bg-amber-400/30"
                      >
                        Unlock Pro (Demo)
                      </button>
                    </div>
                  )}
                <div className="flex flex-wrap items-center gap-3">
                  <select
                    value={aiTone}
                    onChange={(e) => setAiTone(e.target.value)}
                    className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs"
                  >
                    <option value="emotional">Emotional</option>
                    <option value="funny">Funny</option>
                    <option value="romantic">Romantic</option>
                    <option value="short-and-sweet">Short & Sweet</option>
                    <option value="professional">Professional</option>
                  </select>
                  <input
                    value={aiNote}
                    onChange={(e) => setAiNote(e.target.value)}
                    placeholder="Optional memory or hint (e.g. loves coffee & travel)"
                    className="flex-1 min-w-[200px] rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAiGenerate}
                    disabled={
                      aiLoading ||
                      (templates.find((t) => t.id === config.templateId)?.pricingTier === 'semi' &&
                        user?.planId === 'free')
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold hover:bg-violet-500 disabled:opacity-50"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    {aiLoading ? 'Generating...' : 'Generate with AI'}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block space-y-1 text-xs">
                  <span className="text-white/70">Celebration Title *</span>
                  <input
                    value={config.content.title}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, content: { ...p.content, title: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <span className="text-white/70">Introduction</span>
                  <input
                    value={config.content.introduction}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, content: { ...p.content, introduction: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <span className="text-white/70">Main Message</span>
                  <textarea
                    rows={5}
                    value={config.content.message}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, content: { ...p.content, message: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <span className="text-white/70">Closing Message</span>
                  <input
                    value={config.content.closingMessage}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, content: { ...p.content, closingMessage: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <span className="text-white/70">Hidden Surprise Reveal Note</span>
                  <input
                    value={config.content.hiddenSurpriseMessage}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        content: { ...p.content, hiddenSurpriseMessage: e.target.value },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold">4. Photos & Per-Image Animations</h2>
                  <p className="text-xs text-white/60">
                    Upload JPEG, PNG, or WebP (max 10 MB). Current: {config.media.length} / {config.settings.imageLimit}
                  </p>
                </div>
                <select
                  value={config.settings.imageLimit}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      settings: { ...p.settings, imageLimit: Number(e.target.value) },
                    }))
                  }
                  className="rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs"
                >
                  <option value={5}>5 Photos Plan</option>
                  <option value={10}>10 Photos Plan</option>
                  <option value={15}>15 Photos Plan</option>
                </select>
              </div>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-white/[0.02] p-6 text-center hover:border-pink-400">
                <ImagePlus className="h-8 w-8 text-pink-400" />
                <span className="mt-2 text-sm font-medium">
                  {uploading ? 'Uploading...' : 'Click or drop photos here'}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="hidden"
                  onChange={(e) => void handleFileUpload(e.target.files)}
                />
              </label>
              {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}

              <div className="space-y-3">
                {config.media.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:flex-row sm:items-center"
                  >
                    <img src={item.url} alt={item.altText} className="h-20 w-28 rounded-lg object-cover" />
                    <div className="flex-1 space-y-2">
                      <input
                        value={item.caption}
                        placeholder="Caption..."
                        onChange={(e) =>
                          updateConfig((p) => ({
                            ...p,
                            media: p.media.map((m) => (m.id === item.id ? { ...m, caption: e.target.value } : m)),
                          }))
                        }
                        className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs"
                      />
                      <div className="flex flex-wrap gap-2">
                        <select
                          value={item.animation.entrance}
                          onChange={(e) =>
                            updateConfig((p) => ({
                              ...p,
                              media: p.media.map((m) =>
                                m.id === item.id
                                  ? {
                                      ...m,
                                      animation: { ...m.animation, entrance: e.target.value as ImageAnimationPreset },
                                    }
                                  : m
                              ),
                            }))
                          }
                          className="rounded-lg border border-white/15 bg-black/40 px-2.5 py-1 text-xs"
                        >
                          {[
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
                          ].map((preset) => (
                            <option key={preset} value={preset}>
                              {preset}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() =>
                            updateConfig((p) => {
                              const arr = [...p.media];
                              [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                              return { ...p, media: arr.map((m, i) => ({ ...m, order: i })) };
                            })
                          }
                          className="rounded-lg border border-white/10 px-2 py-1 text-xs disabled:opacity-30"
                        >
                          Move Up
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await apiFetch(`/api/v1/media/${config.id}/${item.id}`, { method: 'DELETE' }).catch(() => {});
                            updateConfig((p) => ({
                              ...p,
                              media: p.media.filter((m) => m.id !== item.id),
                            }));
                          }}
                          className="ml-auto inline-flex items-center gap-1 rounded-lg bg-rose-500/15 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-500/25"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold">5. Music & Audio</h2>
                  <p className="text-xs text-white/60">Select a licensed celebration soundtrack.</p>
                </div>
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={config.music.enabled}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, music: { ...p.music, enabled: e.target.checked } }))
                    }
                  />
                  Enable Music
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {tracks.map((tr) => {
                  const isSelected = config.music.trackId === tr.id;
                  const isPreviewing = previewTrackId === tr.id;
                  return (
                    <div
                      key={tr.id}
                      className={`flex items-center justify-between rounded-xl border p-3.5 ${
                        isSelected ? 'border-pink-500 bg-pink-500/15' : 'border-white/10 bg-white/[0.03]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          updateConfig((p) => ({ ...p, music: { ...p.music, trackId: tr.id, enabled: true } }))
                        }
                        className="text-left"
                      >
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <Music className="h-4 w-4 text-pink-400" /> {tr.title}
                        </div>
                        <div className="mt-0.5 text-xs text-white/60">
                          {tr.category} • {tr.durationSec}s
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (isPreviewing) {
                            audioEngine.stop();
                            setPreviewTrackId(null);
                          } else {
                            audioEngine.start(tr.synthPreset, config.music.volume, true, false);
                            setPreviewTrackId(tr.id);
                          }
                        }}
                        className="rounded-full bg-white/10 p-2 hover:bg-white/20"
                        aria-label={isPreviewing ? 'Stop preview' : 'Preview track'}
                      >
                        {isPreviewing ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Volume ({Math.round(config.music.volume * 100)}%)</span>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.05"
                    value={config.music.volume}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      audioEngine.setVolume(v);
                      updateConfig((p) => ({ ...p, music: { ...p.music, volume: v } }));
                    }}
                    className="w-full"
                  />
                </label>
                <div className="flex items-center gap-6 text-xs">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={config.music.loop}
                      onChange={(e) =>
                        updateConfig((p) => ({ ...p, music: { ...p.music, loop: e.target.checked } }))
                      }
                    />
                    Loop Audio
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={config.music.fadeIn}
                      onChange={(e) =>
                        updateConfig((p) => ({ ...p, music: { ...p.music, fadeIn: e.target.checked } }))
                      }
                    />
                    Smooth Fade-In
                  </label>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                <Palette className="h-5 w-5 text-pink-400" /> 6. Theme & Layout
              </h2>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {THEME_PRESETS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      updateConfig((p) => ({
                        ...p,
                        theme: {
                          ...p.theme,
                          id: t.id,
                          tokens: { ...p.theme.tokens, primary: t.primary, secondary: t.secondary, background: t.bg },
                        },
                      }))
                    }
                    className={`rounded-xl border p-3 text-left ${
                      config.theme.id === t.id ? 'border-pink-500 bg-white/10' : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex gap-1.5">
                      <span className="h-4 w-4 rounded-full" style={{ backgroundColor: t.primary }} />
                      <span className="h-4 w-4 rounded-full" style={{ backgroundColor: t.secondary }} />
                      <span className="h-4 w-4 rounded-full border border-white/20" style={{ backgroundColor: t.bg }} />
                    </div>
                    <div className="mt-2 text-xs font-semibold">{t.name}</div>
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Heading Font</span>
                  <select
                    value={config.theme.typography.heading}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        theme: {
                          ...p.theme,
                          typography: { ...p.theme.typography, heading: e.target.value as 'display' | 'serif' | 'sans' },
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs"
                  >
                    <option value="display">Space Grotesk (Display)</option>
                    <option value="serif">Playfair Display (Editorial)</option>
                    <option value="sans">Inter (Clean Sans)</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs">
                  <span className="flex items-center justify-between text-white/70">
                    <span>Carousel Style</span>
                    {templates.find((t) => t.id === config.templateId)?.pricingTier === 'semi' &&
                      user?.planId === 'free' && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-amber-300">
                          <Lock className="h-3 w-3" /> Pro Only
                        </span>
                      )}
                  </span>
                  <select
                    disabled={
                      templates.find((t) => t.id === config.templateId)?.pricingTier === 'semi' &&
                      user?.planId === 'free'
                    }
                    value={config.layout.carouselMode}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        layout: { ...p.layout, carouselMode: e.target.value as CarouselMode },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs disabled:opacity-50"
                  >
                    <option value="coverflow">Coverflow</option>
                    <option value="horizontal">Horizontal Slider</option>
                    <option value="3d-carousel">3D Carousel</option>
                    <option value="fade">Fade Slider</option>
                    <option value="slideshow">Auto Slideshow</option>
                    <option value="vertical">Vertical Slider</option>
                    <option value="parallax">Parallax</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Experience Mode</span>
                  <select
                    value={config.layout.experienceMode ?? 'screens'}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        layout: { ...p.layout, experienceMode: e.target.value as ExperienceMode },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs"
                  >
                    {EXPERIENCE_FORMAT_REGISTRY.map((fmt) => (
                      <option key={fmt.id} value={fmt.id}>
                        {fmt.label} ({fmt.badge})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-2 pt-5 text-xs">
                  <input
                    type="checkbox"
                    checked={config.layout.autoplay}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, layout: { ...p.layout, autoplay: e.target.checked } }))
                    }
                  />
                  Autoplay Carousel
                </label>
              </div>

              <div>
                <span className="text-xs text-white/70">Image Section Editorial Layout</span>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(
                    [
                      ['stamp-floral', 'Stamp Floral'],
                      ['poster-bold', 'Bold Poster'],
                      ['editorial-floral', 'Editorial Floral'],
                      ['cinematic-strips', 'Cinematic Strips'],
                      ['polaroid-stack', 'Polaroid Stack'],
                      ['split-editorial', 'Split Editorial'],
                      ['carousel', 'Classic Carousel'],
                    ] as Array<[ImageLayoutStyle, string]>
                  ).map(([styleId, label]) => (
                    <button
                      key={styleId}
                      type="button"
                      onClick={() =>
                        updateConfig((p) => ({ ...p, layout: { ...p.layout, imageLayoutStyle: styleId } }))
                      }
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                        (config.layout.imageLayoutStyle ?? 'carousel') === styleId
                          ? 'border-pink-500 bg-pink-500/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.06]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold">Color Palette</h3>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {[
                    { name: 'Moonlit Neon', primary: '#FF2E93', secondary: '#EC4899', background: '#140510' },
                    { name: 'Candlelight', primary: '#F59E0B', secondary: '#DC2626', background: '#120607' },
                    { name: 'Dreamy Violet', primary: '#E879B9', secondary: '#8B5CF6', background: '#17152A' },
                    { name: 'Royal Gold', primary: '#F59E0B', secondary: '#FDE68A', background: '#12100E' },
                    { name: 'Cyber Neon', primary: '#22D3EE', secondary: '#F43F5E', background: '#09090B' },
                    { name: 'Pastel Rose', primary: '#FB7185', secondary: '#34D399', background: '#131629' },
                  ].map((pal) => (
                    <button
                      key={pal.name}
                      type="button"
                      onClick={() =>
                        updateConfig((p) => ({
                          ...p,
                          theme: {
                            ...p.theme,
                            tokens: {
                              ...p.theme.tokens,
                              primary: pal.primary,
                              secondary: pal.secondary,
                              background: pal.background,
                            },
                          },
                        }))
                      }
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
                        config.theme.tokens.primary === pal.primary &&
                        config.theme.tokens.background === pal.background
                          ? 'border-pink-500 bg-pink-500/15'
                          : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: pal.primary }} />
                      <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: pal.secondary }} />
                      <span>{pal.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                <Sparkles className="h-5 w-5 text-pink-400" /> 7. Animations & Interactive Effects
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Hero Text Animation</span>
                  <select
                    value={config.effects.textAnimation}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        effects: { ...p.effects, textAnimation: e.target.value as TextAnimationPreset },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-sm"
                  >
                    {[
                      'word-reveal',
                      'letter-reveal',
                      'typewriter',
                      'gradient-text',
                      'glow',
                      'bounce',
                      'fade-slide',
                      'blur-reveal',
                      'wave',
                      'floating',
                      'scale-pop',
                      'shimmer',
                      'none',
                    ].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Background Effect</span>
                  <select
                    value={config.effects.backgroundEffect}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        effects: { ...p.effects, backgroundEffect: e.target.value as BackgroundEffect },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-sm"
                  >
                    {[
                      'aurora',
                      'particles',
                      'confetti',
                      'hearts',
                      'fireworks',
                      'stars',
                      'snowfall',
                      'balloons',
                      'bubbles',
                      'none',
                    ].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Desktop Cursor Effect</span>
                  <select
                    value={config.effects.cursorEffect}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        effects: { ...p.effects, cursorEffect: e.target.value as CursorEffect },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-sm"
                  >
                    {['sparkle-trail', 'heart-trail', 'particle-trail', 'glowing-cursor', 'spotlight', 'none'].map(
                      (opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      )
                    )}
                  </select>
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Interactive Surprise Component</span>
                  <select
                    value={config.effects.interactiveSurprise}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        effects: { ...p.effects, interactiveSurprise: e.target.value as SurpriseType },
                      }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-sm"
                  >
                    <option value="birthday-cake">Birthday Cake with Candles</option>
                    <option value="gift-box">Opening Gift Box</option>
                    <option value="balloon-release">Tap-to-Release Balloons</option>
                    <option value="hidden-message">Hidden Message Reveal</option>
                  </select>
                </label>
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-5">
              <h2 className="font-display text-xl font-bold">8. Privacy & Publishing</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Custom URL Slug</span>
                  <div className="flex items-center rounded-xl border border-white/15 bg-black/40 px-3">
                    <span className="text-white/40">/s/</span>
                    <input
                      value={config.slug}
                      onChange={(e) => updateConfig((p) => ({ ...p, slug: e.target.value.toLowerCase() }))}
                      className="w-full bg-transparent py-2.5 pl-1 text-sm focus:outline-none"
                    />
                  </div>
                </label>

                <label className="space-y-1 text-xs">
                  <span className="text-white/70">Visibility</span>
                  <select
                    value={config.visibility}
                    onChange={(e) => {
                      const nextVis = e.target.value as 'public' | 'unlisted' | 'password';
                      updateConfig((p) => ({
                        ...p,
                        visibility: nextVis,
                        settings: { ...p.settings, passwordProtected: nextVis === 'password' },
                      }));
                    }}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-sm"
                  >
                    <option value="public">Public</option>
                    <option value="unlisted">Unlisted (only with link)</option>
                    <option value="password">Password Protected</option>
                  </select>
                </label>
              </div>

              {config.visibility === 'password' && (
                <label className="block space-y-1 text-xs">
                  <span className="text-white/70">Access Password</span>
                  <input
                    type="password"
                    value={config.settings.password || ''}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        settings: { ...p.settings, passwordProtected: true, password: e.target.value },
                      }))
                    }
                    placeholder="Enter a secret password for guests"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm"
                  />
                </label>
              )}

              <div className="flex flex-wrap gap-5 text-xs">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={config.settings.allowWishes}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, settings: { ...p.settings, allowWishes: e.target.checked } }))
                    }
                  />
                  Allow Visitor Wishes
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={config.settings.allowReactions}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, settings: { ...p.settings, allowReactions: e.target.checked } }))
                    }
                  />
                  Allow Emoji Reactions
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={config.settings.allowDownload}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, settings: { ...p.settings, allowDownload: e.target.checked } }))
                    }
                  />
                  Allow Photo Downloads
                </label>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold">
                      Status: <span className="capitalize text-pink-400">{config.status}</span>
                    </div>
                    <div className="text-xs text-white/60">
                      Share URL: {window.location.origin}/s/{config.slug}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={togglePublish}
                    disabled={publishing}
                    className="rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    {config.status === 'published' ? 'Unpublish Page' : 'Publish Celebration'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step Footer Navigation */}
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-xs font-medium hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
            <button
              type="button"
              disabled={step === STEPS.length - 1}
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2 text-xs font-semibold text-black hover:bg-white/90 disabled:opacity-30"
            >
              Continue <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right Live Preview Panel */}
        {previewMode !== 'closed' && (
          <div
            className={`hidden lg:block ${
              previewMode === 'mobile'
                ? 'w-[390px]'
                : previewMode === 'tablet'
                  ? 'w-[480px] xl:w-[540px]'
                  : 'w-[540px] xl:w-[620px]'
            } shrink-0`}
          >
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2 text-xs text-white/60">
                <span>Live Preview ({previewMode})</span>
                <span>/s/{config.slug}</span>
              </div>
              <div
                className={`h-[72vh] ${
                  config.layout.experienceMode === 'screens' ? 'overflow-hidden' : 'overflow-y-auto'
                }`}
              >
                <CelebrationRenderer config={config} tracks={tracks} isPreview />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Generating / Publish Success Modal */}
      {publishStage !== 'idle' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          {publishStage === 'generating' ? (
            <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#16102B] p-8 text-center shadow-2xl">
              <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#F04CA8]" />
              <h2 className="mt-4 font-display text-2xl font-bold">Generating Website...</h2>
              <ul className="mt-5 space-y-2.5 text-left text-xs text-white/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Preparing your template
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Binding your details and photos
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Personalizing content &amp; animations
                </li>
                <li className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-[#F04CA8]" /> Publishing your unique URL &amp; QR code
                </li>
              </ul>
            </div>
          ) : (
            <div className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#16102B] p-6 shadow-2xl sm:p-8">
              <div className="text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Your Website is Ready!</h2>
                <p className="mt-1 text-xs text-white/65 sm:text-sm">
                  Share your personalized celebration link or printable QR code with friends and family.
                </p>
              </div>

              <div className="mt-6 grid items-center gap-6 rounded-2xl border border-white/10 bg-black/30 p-5 sm:grid-cols-[1fr_auto]">
                <div className="space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/60">Public Share Link</div>
                  <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs">
                    <span className="flex-1 truncate text-white">{`${window.location.origin}/s/${config.slug}`}</span>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(`${window.location.origin}/s/${config.slug}`);
                        setCopiedShare(true);
                        setTimeout(() => setCopiedShare(false), 1800);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 font-semibold hover:bg-white/20"
                    >
                      <Copy className="h-3 w-3" /> {copiedShare ? 'Copied!' : 'Copy'}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `Check out this special celebration website I made for you: ${window.location.origin}/s/${config.slug}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      <Share2 className="h-3.5 w-3.5" /> Share via WhatsApp
                    </a>
                    <a
                      href={`/s/${config.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F04CA8] to-[#A855F7] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Open Website
                    </a>
                  </div>
                </div>

                <QRCodeCard
                  url={`${window.location.origin}/s/${config.slug}`}
                  filename={`${config.slug}-qr.png`}
                  size={150}
                />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setPublishStage('idle')}
                  className="rounded-xl border border-white/15 bg-white/5 py-2.5 font-semibold hover:bg-white/10"
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/templates')}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 py-2.5 font-semibold hover:bg-white/10"
                >
                  <Plus className="h-3.5 w-3.5" /> Create Another
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="rounded-xl bg-white py-2.5 font-semibold text-black hover:bg-white/90"
                >
                  My Creations
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
