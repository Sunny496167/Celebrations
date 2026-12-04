import {
  BarChart3,
  Copy,
  CopyPlus,
  Edit3,
  ExternalLink,
  Globe,
  LogOut,
  Plus,
  QrCode,
  Shield,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../app/providers/AuthProvider';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import { QRCodeCard } from '../../components/QRCodeCard';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';
import { apiFetch } from '../../services/api';
import type { CelebrationConfig } from '../../types/celebration';

interface AnalyticsSummary {
  totalViews: number;
  uniqueVisitors: number;
  audioStarts: number;
  carouselInteractions: number;
  surpriseOpens: number;
  wishesCount: number;
}

export function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [celebrations, setCelebrations] = useState<CelebrationConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [analyticsModal, setAnalyticsModal] = useState<{ title: string; data: AnalyticsSummary } | null>(null);
  const [qrModal, setQrModal] = useState<CelebrationConfig | null>(null);

  const loadCelebrations = async () => {
    try {
      const list = await apiFetch<CelebrationConfig[]>('/api/v1/celebrations');
      setCelebrations(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCelebrations();
  }, []);

  const handleCreate = async () => {
    setCreating(true);
    try {
      const created = await apiFetch<CelebrationConfig>('/api/v1/celebrations', {
        method: 'POST',
        body: JSON.stringify({ category: 'birthday', templateId: 'birthday-dreamy', recipientName: 'Friend' }),
      });
      navigate(`/builder/${created.id}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to create celebration');
    } finally {
      setCreating(false);
    }
  };

  const publishedCount = celebrations.filter((c) => c.status === 'published').length;
  const totalViews = celebrations.reduce((sum, c) => sum + (c.viewCount || 0), 0);

  return (
    <div className="relative min-h-screen text-white">
      <AuroraBackground intensity="low" />

      <header className="border-b border-white/10 bg-black/30 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <Sparkles className="h-5 w-5 text-pink-400" /> Celebrations
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden text-white/60 sm:inline">
              {user?.name} ({user?.planId} plan)
            </span>
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-1 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-medium text-amber-300"
              >
                <Shield className="h-3.5 w-3.5" /> Admin
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold">Creator Dashboard</h1>
            <p className="text-sm text-white/60">Create, customize, and share your interactive celebrations.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              <Sparkles className="h-4 w-4 text-pink-400" /> Browse Templates
            </Link>
            <button
              type="button"
              onClick={handleCreate}
              disabled={creating}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-xl hover:opacity-90 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              {creating ? 'Creating...' : 'New Celebration'}
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <SpotlightCard className="p-5">
            <div className="text-xs text-white/60">Total Celebrations</div>
            <div className="mt-2 font-display text-3xl font-bold">{celebrations.length}</div>
          </SpotlightCard>
          <SpotlightCard className="p-5">
            <div className="text-xs text-white/60">Published Live</div>
            <div className="mt-2 font-display text-3xl font-bold text-emerald-400">{publishedCount}</div>
          </SpotlightCard>
          <SpotlightCard className="p-5">
            <div className="text-xs text-white/60">Total Page Views</div>
            <div className="mt-2 font-display text-3xl font-bold text-pink-400">{totalViews}</div>
          </SpotlightCard>
        </div>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold">My Celebrations</h2>
          {loading ? (
            <p className="text-sm text-white/60">Loading celebrations...</p>
          ) : celebrations.length === 0 ? (
            <SpotlightCard className="p-10 text-center">
              <p className="text-white/70">You haven’t created any celebrations yet.</p>
              <button
                type="button"
                onClick={handleCreate}
                className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-semibold text-black"
              >
                Create Your First Celebration
              </button>
            </SpotlightCard>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {celebrations.map((c) => (
                <SpotlightCard key={c.id} className="p-5">
                  <div className="flex items-start gap-4">
                    <div
                      className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black/40"
                      style={{
                        background: c.media?.[0]?.url
                          ? undefined
                          : `linear-gradient(135deg, ${c.theme?.tokens?.primary ?? '#F04CA8'}, ${
                              c.theme?.tokens?.secondary ?? '#A855F7'
                            })`,
                      }}
                    >
                      {c.media?.[0]?.url && (
                        <img
                          src={c.media[0].url}
                          alt={c.content.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                            c.status === 'published'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-white/10 text-white/70'
                          }`}
                        >
                          {c.status}
                        </span>
                        <span className="truncate text-[11px] text-white/45">{c.templateId}</span>
                      </div>
                      <h3 className="mt-1.5 truncate font-display text-lg font-bold">{c.content.title}</h3>
                      <p className="text-xs text-white/60">
                        For {c.recipient.name} • {c.category} • {c.viewCount} views
                        {c.createdAt ? ` • ${new Date(c.createdAt).toLocaleDateString()}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Link
                      to={`/builder/${c.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-white/90"
                    >
                      <Edit3 className="h-3.5 w-3.5" /> Edit
                    </Link>

                    <button
                      type="button"
                      onClick={async () => {
                        const endpoint =
                          c.status === 'published'
                            ? `/api/v1/celebrations/${c.id}/unpublish`
                            : `/api/v1/celebrations/${c.id}/publish`;
                        await apiFetch(endpoint, { method: 'POST' });
                        void loadCelebrations();
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10"
                    >
                      <Globe className="h-3.5 w-3.5" /> {c.status === 'published' ? 'Unpublish' : 'Publish'}
                    </button>

                    {c.status === 'published' && (
                      <>
                        <a
                          href={`/s/${c.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> View
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            void navigator.clipboard.writeText(`${window.location.origin}/s/${c.slug}`);
                            setCopiedId(c.id);
                            setTimeout(() => setCopiedId(null), 1800);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10"
                        >
                          <Copy className="h-3.5 w-3.5" /> {copiedId === c.id ? 'Copied' : 'Copy URL'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setQrModal(c)}
                          className="inline-flex items-center gap-1 rounded-lg border border-pink-400/30 bg-pink-500/15 px-3 py-1.5 text-xs text-pink-200 hover:bg-pink-500/25"
                        >
                          <QrCode className="h-3.5 w-3.5" /> QR
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={async () => {
                        const data = await apiFetch<AnalyticsSummary>(`/api/v1/celebrations/${c.id}/analytics`);
                        setAnalyticsModal({ title: c.content.title, data });
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10"
                    >
                      <BarChart3 className="h-3.5 w-3.5" /> Analytics
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        await apiFetch(`/api/v1/celebrations/${c.id}/duplicate`, { method: 'POST' });
                        void loadCelebrations();
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs hover:bg-white/10"
                      title="Duplicate"
                    >
                      <CopyPlus className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm('Delete this celebration permanently?')) return;
                        await apiFetch(`/api/v1/celebrations/${c.id}`, { method: 'DELETE' });
                        void loadCelebrations();
                      }}
                      className="ml-auto inline-flex items-center gap-1 rounded-lg bg-rose-500/15 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/25"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          )}
        </section>
      </main>

      {analyticsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <SpotlightCard className="w-full max-w-md p-6">
            <h3 className="font-display text-lg font-bold">{analyticsModal.title} — Analytics</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-xs text-white/60">Total Views</div>
                <div className="text-xl font-bold">{analyticsModal.data.totalViews}</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-xs text-white/60">Unique Visitors</div>
                <div className="text-xl font-bold">{analyticsModal.data.uniqueVisitors}</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-xs text-white/60">Audio Starts</div>
                <div className="text-xl font-bold">{analyticsModal.data.audioStarts}</div>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-xs text-white/60">Surprise Opens</div>
                <div className="text-xl font-bold">{analyticsModal.data.surpriseOpens}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAnalyticsModal(null)}
              className="mt-5 w-full rounded-xl bg-white py-2.5 text-xs font-semibold text-black"
            >
              Close
            </button>
          </SpotlightCard>
        </div>
      )}

      {qrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <SpotlightCard className="w-full max-w-sm p-6 text-center">
            <h3 className="font-display text-lg font-bold">{qrModal.content.title}</h3>
            <p className="mt-1 text-xs text-white/60">Scan or download this printable QR code.</p>
            <div className="mt-5 flex justify-center">
              <QRCodeCard
                url={`${window.location.origin}/s/${qrModal.slug}`}
                filename={`${qrModal.slug}-qr.png`}
                size={200}
              />
            </div>
            <button
              type="button"
              onClick={() => setQrModal(null)}
              className="mt-5 w-full rounded-xl bg-white py-2.5 text-xs font-semibold text-black"
            >
              Close
            </button>
          </SpotlightCard>
        </div>
      )}
    </div>
  );
}
