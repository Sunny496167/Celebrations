import { ArrowRight, Gift, Heart, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';
import { Navbar } from '../landing/components/Navbar';

export function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#0D081D] text-white">
      <AuroraBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F04CA8]/40 bg-[#F04CA8]/15 px-4 py-1 text-xs font-semibold text-[#F9A8D4]">
            <Gift className="h-3.5 w-3.5" /> About CelebrateMe
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            Turning Life&apos;s Milestones Into Interactive Invitations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#C4B8D9] sm:text-base">
            CelebrateMe is an invitation &amp; celebration website marketplace built so anyone can craft stunning,
            animated digital invitations for weddings, birthdays, engagements, baby showers, and festivals in minutes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {[
            { icon: Sparkles, stat: '16+', label: 'Curated Website Templates' },
            { icon: Heart, stat: '8+', label: 'Celebration & Event Categories' },
            { icon: Users, stat: '3 Tiers', label: 'Free, Semi & Paid Flexibility' },
          ].map((item) => (
            <SpotlightCard key={item.label} className="bg-[#16102B]/80 p-6 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F04CA8]/20 text-[#F04CA8]">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="mt-4 font-display text-3xl font-bold text-white">{item.stat}</div>
              <div className="mt-1 text-xs text-[#C4B8D9]">{item.label}</div>
            </SpotlightCard>
          ))}
        </div>

        <section className="mt-12 rounded-3xl border border-white/15 bg-[#16102B]/85 p-8 sm:p-10">
          <h2 className="font-display text-2xl font-bold">Why We Built a Free, Semi &amp; Paid Marketplace</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C4B8D9] sm:text-base">
            Static PDF invites feel outdated, and custom-coded event websites take weeks. Our marketplace gives hosts
            instant access to designer-crafted templates: start 100% free, launch a Semi invitation site at zero cost
            and optionally unlock AI writing &amp; 3D photo carousels, or pick a Paid flagship wedding suite.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F04CA8] to-[#A855F7] px-6 py-3 text-xs font-semibold text-white"
            >
              Explore Templates <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold text-white hover:bg-white/10"
            >
              Contact Our Team
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
