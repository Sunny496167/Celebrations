import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CelebrationRenderer } from '../../celebration-engine/renderer/CelebrationRenderer';
import { apiFetch } from '../../services/api';
import type { CelebrationConfig, MusicTrack } from '../../types/celebration';

export function PublicCelebrationPage() {
  const { slug } = useParams<{ slug: string }>();
  const [config, setConfig] = useState<CelebrationConfig | null>(null);
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    Promise.all([
      apiFetch<CelebrationConfig>(`/api/v1/public/celebrations/${slug}`),
      apiFetch<MusicTrack[]>('/api/v1/music').catch(() => []),
    ])
      .then(([cel, mus]) => {
        setConfig(cel);
        setTracks(mus);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Celebration not found'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090f] text-white">
        <Loader2 className="h-8 w-8 animate-spin text-pink-400" />
      </div>
    );
  }

  if (error || !config) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#09090f] p-6 text-center text-white">
        <h1 className="font-display text-3xl font-bold">Celebration Unavailable</h1>
        <p className="mt-3 max-w-md text-sm text-white/60">
          {error || 'This celebration link may have been unpublished or expired.'}
        </p>
        <Link
          to="/"
          className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black hover:bg-white/90"
        >
          Create Your Own Celebration
        </Link>
      </div>
    );
  }

  return (
    <CelebrationRenderer
      config={config}
      tracks={tracks}
      onUnlockPassword={async (password) => {
        const unlocked = await apiFetch<CelebrationConfig>(
          `/api/v1/public/celebrations/${slug}/verify-password`,
          { method: 'POST', body: JSON.stringify({ password }) }
        );
        setConfig(unlocked);
      }}
    />
  );
}
