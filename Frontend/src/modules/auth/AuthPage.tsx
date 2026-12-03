import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../app/providers/AuthProvider';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';

export function AuthPage() {
  const [params] = useSearchParams();
  const [isRegister, setIsRegister] = useState(params.get('mode') === 'register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = isRegister ? await register(name, email, password) : await login(email, password);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setSubmitting(false);
    }
  };

  const quickLogin = async (demoEmail: string, demoPass: string) => {
    setError('');
    setSubmitting(true);
    try {
      const user = await login(demoEmail, demoPass);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Demo login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center p-6 text-white">
      <AuroraBackground />
      <SpotlightCard className="w-full max-w-md p-8">
        <Link to="/" className="text-xs text-white/50 hover:text-white">
          ← Back to Home
        </Link>
        <h1 className="mt-4 font-display text-2xl font-bold">
          {isRegister ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mt-1 text-sm text-white/60">
          {isRegister ? 'Start building interactive celebrations in minutes.' : 'Sign in to manage your celebrations.'}
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {isRegister && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              required
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm focus:border-pink-400 focus:outline-none"
            />
          )}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            required
            className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm focus:border-pink-400 focus:outline-none"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 chars)"
            required
            className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm focus:border-pink-400 focus:outline-none"
          />

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => void quickLogin('demo@celebrations.app', 'demo1234')}
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs hover:bg-white/10"
          >
            Demo Creator
          </button>
          <button
            type="button"
            onClick={() => void quickLogin('admin@celebrations.app', 'admin1234')}
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs hover:bg-white/10"
          >
            Demo Admin
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-white/60">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            type="button"
            onClick={() => setIsRegister((v) => !v)}
            className="font-semibold text-pink-400 hover:underline"
          >
            {isRegister ? 'Sign in' : 'Sign up'}
          </button>
        </p>
      </SpotlightCard>
    </div>
  );
}
