import { ArrowRight, Calendar, Check, Layers, Link2, MapPin, Music, Sparkles, Wand2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';
import { Navbar } from '../landing/components/Navbar';

const FEATURE_CARDS = [
  {
    icon: Wand2,
    title: 'AI Invitation & Wish Writer',
    desc: 'Generate heartfelt wedding invites, birthday tributes, and photo captions tailored to your tone and language.',
  },
  {
    icon: Layers,
    title: 'Multi-Mode Photo Carousels',
    desc: 'Showcase memories in 3D Carousel, Coverflow, Fade, Parallax, or Polaroid Stack layouts.',
  },
  {
    icon: MapPin,
    title: 'Venue, Time & Dress Code',
    desc: 'Dedicated invitation cards with event date, time, venue address, dress code, and live countdown.',
  },
  {
    icon: Calendar,
    title: 'Interactive Guest RSVP',
    desc: 'Collect guest attendance confirmations and warm wishes directly on your published invitation URL.',
  },
  {
    icon: Music,
    title: 'Ambient Music & Effects',
    desc: 'Pair your invitation with synthesized background melodies, confetti bursts, fireworks, and magic cursors.',
  },
  {
    icon: Link2,
    title: 'Instant Shareable Link',
    desc: 'Publish in one click to get a custom `/c/your-event` link ready for WhatsApp, email, and social media.',
  },
];

const TIER_MATRIX = [
  { feature: 'Custom Invitation Website & Shareable URL', free: true, semi: true, paid: true },
  { feature: 'Event Venue, Date, Time & Countdown', free: true, semi: true, paid: true },
  { feature: 'Guest RSVP & Wishes Wall', free: true, semi: true, paid: true },
  { feature: 'AI Invitation & Caption Generator', free: 'Limited', semi: 'Pro Only', paid: 'Included' },
  { feature: '3D / Coverflow Multi-Photo Carousel', free: 'Basic', semi: 'Pro Only', paid: 'Included' },
  { feature: 'Premium Royal & Editorial Designs', free: false, semi: false, paid: true },
];

export function FeaturesPage() {
  return (
    <div className="relative min-h-screen bg-[#0D081D] text-white">
      <AuroraBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F04CA8]/40 bg-[#F04CA8]/15 px-4 py-1 text-xs font-semibold text-[#F9A8D4]">
            <Sparkles className="h-3.5 w-3.5" /> Built for Every Celebration
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            Everything You Need for Magical Invitation Websites
          </h1>
          <p className="mt-4 text-sm text-[#C4B8D9] sm:text-base">
            From 100% free birthday invites to Semi templates with Pro AI &amp; Carousels and luxury Paid wedding
            experiences.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((f) => (
            <SpotlightCard key={f.title} className="bg-[#16102B]/80 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F04CA8]/25 to-[#A855F7]/25 text-[#F04CA8]">
                <f.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#C4B8D9]">{f.desc}</p>
            </SpotlightCard>
          ))}
        </div>

        {/* Tier Comparison Table */}
        <section className="mt-20">
          <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">
            How Free, Semi &amp; Paid Templates Work
          </h2>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-white/15 bg-[#16102B]/85">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/60">
                  <th className="px-6 py-4">Capability</th>
                  <th className="px-6 py-4 text-emerald-300">Free</th>
                  <th className="px-6 py-4 text-amber-200">Semi (Free Site)</th>
                  <th className="px-6 py-4 text-rose-300">Paid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {TIER_MATRIX.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-4 font-medium text-white">{row.feature}</td>
                    {(['free', 'semi', 'paid'] as const).map((col) => {
                      const val = row[col];
                      return (
                        <td key={col} className="px-6 py-4">
                          {val === true ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : val === false ? (
                            <X className="h-4 w-4 text-white/25" />
                          ) : (
                            <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs text-white/80">
                              {val}
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F04CA8] to-[#A855F7] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
            >
              Browse All Templates <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
