import { ArrowLeft, Plus, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';
import { apiFetch } from '../../services/api';
import type { TemplateItem } from '../../types/celebration';

interface AdminOverview {
  totalUsers: number;
  totalCelebrations: number;
  publishedCelebrations: number;
  totalViews: number;
  openReports: number;
  totalAiGenerations: number;
}

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  planId: string;
  suspended: boolean;
}

interface AdminReport {
  id: string;
  slug: string;
  reason: string;
  status: string;
}

export function AdminPage() {
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [newTplName, setNewTplName] = useState('');

  const loadAll = async () => {
    const [ov, us, tpls, reps] = await Promise.all([
      apiFetch<AdminOverview>('/api/v1/admin/overview'),
      apiFetch<AdminUser[]>('/api/v1/admin/users'),
      apiFetch<TemplateItem[]>('/api/v1/admin/templates'),
      apiFetch<AdminReport[]>('/api/v1/admin/reports'),
    ]);
    setOverview(ov);
    setUsers(us);
    setTemplates(tpls);
    setReports(reps);
  };

  useEffect(() => {
    void loadAll();
  }, []);

  return (
    <div className="relative min-h-screen text-white">
      <AuroraBackground intensity="low" />
      <header className="border-b border-white/10 bg-black/40 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Dashboard
            </Link>
            <h1 className="flex items-center gap-2 font-display text-lg font-bold">
              <Shield className="h-5 w-5 text-amber-400" /> Admin Panel
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-8">
        {overview && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ['Users', overview.totalUsers],
              ['Celebrations', overview.totalCelebrations],
              ['Published', overview.publishedCelebrations],
              ['Views', overview.totalViews],
              ['Open Reports', overview.openReports],
              ['AI Gens', overview.totalAiGenerations],
            ].map(([label, val]) => (
              <SpotlightCard key={String(label)} className="p-4">
                <div className="text-[11px] text-white/60">{label}</div>
                <div className="mt-1 font-display text-2xl font-bold">{val}</div>
              </SpotlightCard>
            ))}
          </div>
        )}

        <SpotlightCard className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-lg font-bold">Template Management</h2>
            <form
              className="flex gap-2"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newTplName.trim()) return;
                await apiFetch('/api/v1/admin/templates', {
                  method: 'POST',
                  body: JSON.stringify({
                    name: newTplName,
                    category: 'birthday',
                    description: 'Custom admin template',
                  }),
                });
                setNewTplName('');
                void loadAll();
              }}
            >
              <input
                value={newTplName}
                onChange={(e) => setNewTplName(e.target.value)}
                placeholder="New template name"
                className="rounded-lg border border-white/15 bg-black/40 px-3 py-1.5 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-lg bg-pink-500 px-3 py-1.5 text-xs font-semibold"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </form>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((t) => (
              <div key={t.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-white/50">
                    {t.category} • v{t.version}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await apiFetch(`/api/v1/admin/templates/${t.id}/status`, {
                      method: 'PATCH',
                      body: JSON.stringify({ status: t.status === 'published' ? 'retired' : 'published' }),
                    });
                    void loadAll();
                  }}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    t.status === 'published' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/10 text-white/50'
                  }`}
                >
                  {t.status}
                </button>
              </div>
            ))}
          </div>
        </SpotlightCard>

        <div className="grid gap-6 lg:grid-cols-2">
          <SpotlightCard className="p-6">
            <h2 className="font-display text-lg font-bold">Users</h2>
            <div className="mt-4 space-y-2">
              {users.map((u) => (
                <div key={u.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs">
                  <div>
                    <div className="font-semibold">{u.name}</div>
                    <div className="text-white/50">
                      {u.email} • {u.role} • {u.planId}
                    </div>
                  </div>
                  {u.role !== 'admin' && (
                    <button
                      type="button"
                      onClick={async () => {
                        await apiFetch(`/api/v1/admin/users/${u.id}/suspend`, {
                          method: 'PATCH',
                          body: JSON.stringify({ suspended: !u.suspended }),
                        });
                        void loadAll();
                      }}
                      className={`rounded-lg px-2.5 py-1 ${
                        u.suspended ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {u.suspended ? 'Unsuspend' : 'Suspend'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <h2 className="font-display text-lg font-bold">Moderation Reports</h2>
            <div className="mt-4 space-y-2">
              {reports.length === 0 ? (
                <p className="text-xs text-white/50">No moderation reports.</p>
              ) : (
                reports.map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs">
                    <div>
                      <div className="font-semibold">/c/{r.slug}</div>
                      <div className="text-white/60">
                        {r.reason} ({r.status})
                      </div>
                    </div>
                    {r.status === 'open' && (
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={async () => {
                            await apiFetch(`/api/v1/admin/reports/${r.id}/resolve`, {
                              method: 'POST',
                              body: JSON.stringify({ action: 'unpublish' }),
                            });
                            void loadAll();
                          }}
                          className="rounded bg-rose-500/20 px-2 py-1 text-rose-300"
                        >
                          Unpublish
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await apiFetch(`/api/v1/admin/reports/${r.id}/resolve`, {
                              method: 'POST',
                              body: JSON.stringify({ action: 'dismiss' }),
                            });
                            void loadAll();
                          }}
                          className="rounded bg-white/10 px-2 py-1"
                        >
                          Dismiss
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </SpotlightCard>
        </div>
      </main>
    </div>
  );
}
