import { Gift, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../app/providers/AuthProvider';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Templates', href: '#templates' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
];

export function Navbar() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#100B24]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F04CA8] to-[#A855F7] shadow-[0_0_20px_rgba(240,76,168,0.5)] transition-transform group-hover:scale-105">
            <Gift className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Celebrate<span className="text-[#F04CA8]">Me</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) =>
            item.label === 'Templates' ? (
              <Link
                key={item.label}
                to="/templates"
                className="text-sm font-medium text-[#C4B8D9] transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#C4B8D9] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <Link
              to="/dashboard"
              className="rounded-full bg-gradient-to-r from-[#F04CA8] to-[#A855F7] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_22px_rgba(240,76,168,0.45)] transition hover:scale-[1.03]"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/auth"
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10"
              >
                Log In
              </Link>
              <Link
                to="/auth?mode=register"
                className="rounded-full bg-gradient-to-r from-[#F04CA8] via-[#D946EF] to-[#A855F7] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(240,76,168,0.5)] transition hover:scale-[1.03]"
              >
                Create Celebration
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#170F30]/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#C4B8D9] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex gap-3 border-t border-white/10 pt-3">
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full border border-white/20 py-2 text-center text-xs font-medium"
              >
                Log In
              </Link>
              <Link
                to="/auth?mode=register"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-gradient-to-r from-[#F04CA8] to-[#A855F7] py-2 text-center text-xs font-semibold"
              >
                Create Celebration
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
