import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Gift,
  Image as ImageIcon,
  Layers,
  Link2,
  Music,
  Play,
  Sliders,
  Sparkles,
  Star,
  Upload,
  Wand2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../app/providers/AuthProvider';
import { BackgroundEffects } from '../../celebration-engine/effects/BackgroundEffects';
import { TypingText } from '../../components/reactbits/AnimatedText';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';
import { AnimationAndCarouselShowcase } from './components/AnimationAndCarouselShowcase';
import { HeroShowcase } from './components/HeroShowcase';
import { LaptopMockup } from './components/LaptopMockup';
import { Navbar } from './components/Navbar';

const FEATURE_STRIP = [
  {
    icon: Wand2,
    title: 'AI-Powered Wishes',
    desc: 'Generate beautiful, personalized messages & quotes',
  },
  {
    icon: Layers,
    title: 'Rich Animations',
    desc: 'Text, images, effects, and stunning transitions',
  },
  {
    icon: Music,
    title: 'Music & Effects',
    desc: 'Add background music, confetti, fireworks & more',
  },
  {
    icon: ImageIcon,
    title: 'Photo Memories',
    desc: 'Upload 5, 10 or 15 photos with custom animations',
  },
  {
    icon: Link2,
    title: 'Shareable URL',
    desc: 'Get a unique link to share with anyone, anywhere',
  },
];

const CATEGORIES = [
  {
    title: 'Birthday',
    desc: 'Make birthdays unforgettable',
    image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=700&q=80',
    to: '/c/rahul-birthday-2026',
  },
  {
    title: 'New Year',
    desc: 'Welcome the new year with a grand wish',
    image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=700&q=80',
    to: '/c/new-year-2027-countdown',
  },
  {
    title: 'Anniversary',
    desc: 'Celebrate your journey of love',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=700&q=80',
    to: '/dashboard',
  },
  {
    title: 'Wedding',
    desc: 'Share best wishes for the new beginning',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80',
    to: '/dashboard',
  },
  {
    title: 'Friendship',
    desc: 'A special surprise for your besties',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80',
    to: '/dashboard',
  },
];

const STEPS = [
  {
    icon: ClipboardList,
    title: 'Fill the Form',
    desc: 'Add celebration details (name, date, message, etc.)',
  },
  {
    icon: Upload,
    title: 'Upload Photos',
    desc: 'Add 5, 10 or 15 of your favorite memories',
  },
  {
    icon: Sliders,
    title: 'Customize',
    desc: 'Choose music, animations, themes and effects',
  },
  {
    icon: Link2,
    title: 'Publish & Share',
    desc: 'Get a unique URL and share it with loved ones',
  },
];

const TESTIMONIALS = [
  {
    name: 'Priya S.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
    quote:
      'I created a birthday surprise for my best friend, and he absolutely loved it! The animations and music made it so special.',
  },
  {
    name: 'Rohan M.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
    quote:
      'Super easy to use and the AI messages were amazing. I made a New Year wish for my team in just a few minutes!',
  },
  {
    name: 'Ananya K.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80',
    quote:
      'Beautiful templates, smooth animations and a truly magical experience. Highly recommended for any special occasion!',
  },
];

export function LandingPage() {
  const { user } = useAuth();
  const createHref = user ? '/dashboard' : '/auth?mode=register';

  return (
    <div id="home" className="relative min-h-screen overflow-x-hidden bg-[#100B24] text-white">
      <BackgroundEffects
        effect="particles"
        intensity="low"
        primary="#F04CA8"
        secondary="#A855F7"
        background="#100B24"
      />

      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 3. HERO SECTION */}
        <section className="grid items-center gap-12 pb-16 pt-12 lg:grid-cols-2 lg:pb-20 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F04CA8]/40 bg-[#170F30]/80 px-4 py-1.5 text-xs font-medium text-[#C4B8D9] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9B62]" />
              Create • Customize • Share
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Turn Special Moments into Magical{' '}
              <span className="font-script bg-gradient-to-r from-[#F04CA8] via-[#FF9B62] to-[#A855F7] bg-clip-text pr-2 text-5xl font-bold text-transparent sm:text-6xl lg:text-7xl">
                Celebrations
              </span>
              <span className="inline-block">🎉</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C4B8D9] sm:text-lg">
              Create stunning, animated celebration websites for{' '}
              <TypingText
                phrases={[
                  'magical birthdays 🎂',
                  'New Year countdowns 🎆',
                  'romantic anniversaries ❤️',
                  'unforgettable weddings 💐',
                  'best-friend surprises 🤝',
                ]}
                className="font-semibold text-white"
              />{' '}
              — with photos, music, animations, and AI-generated wishes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={createHref}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F04CA8] via-[#D946EF] to-[#A855F7] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(240,76,168,0.5)] transition hover:scale-[1.03]"
              >
                + Create a Celebration <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/c/rahul-birthday-2026"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#170F30]/70 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#F04CA8] hover:bg-white/10"
              >
                <Play className="h-4 w-4 fill-current text-[#F04CA8]" /> Watch Demo
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-8 flex items-center gap-3.5">
              <div className="flex -space-x-2.5">
                {TESTIMONIALS.map((t) => (
                  <img
                    key={t.name}
                    src={t.avatar}
                    alt={t.name}
                    className="h-9 w-9 rounded-full border-2 border-[#100B24] object-cover"
                  />
                ))}
              </div>
              <div className="text-xs text-[#C4B8D9]">
                <strong className="text-white">Trusted by 10,000+ creators</strong>
                <div>for their special moments</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <HeroShowcase />
          </motion.div>
        </section>

        {/* 4. FEATURE HIGHLIGHTS STRIP */}
        <section id="features" className="pb-20">
          <div className="grid gap-4 rounded-3xl border border-white/15 bg-[#170F30]/70 p-5 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-5">
            {FEATURE_STRIP.map((feat) => (
              <div
                key={feat.title}
                className="group flex items-start gap-3.5 rounded-2xl p-3 transition hover:bg-white/[0.05]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F04CA8]/40 bg-gradient-to-br from-[#F04CA8]/25 to-[#A855F7]/25 text-[#F04CA8] shadow-[0_0_20px_rgba(240,76,168,0.25)] transition group-hover:scale-110">
                  <feat.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">{feat.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#C4B8D9]">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. CELEBRATION CATEGORIES */}
        <section id="templates" className="pb-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              <span className="text-[#FF9B62]">✨</span> Choose Your Celebration{' '}
              <span className="text-[#FF9B62]">✨</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#C4B8D9] sm:text-base">
              Beautiful, ready-to-use templates for every special occasion.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.title}
                to={cat.to}
                className="group relative h-60 overflow-hidden rounded-2xl border border-white/15 bg-[#170F30] transition-all hover:-translate-y-1 hover:border-[#F04CA8] hover:shadow-[0_0_30px_rgba(240,76,168,0.35)]"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#100B24] via-[#100B24]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">{cat.title}</h3>
                    <p className="mt-0.5 text-[11px] text-[#C4B8D9]">{cat.desc}</p>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#F04CA8] to-[#A855F7] text-white transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}

            {/* 6th Card: More Celebrations */}
            <Link
              to={createHref}
              className="group relative flex h-60 flex-col items-center justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#2A1B54]/80 to-[#170F30] p-5 text-center transition-all hover:-translate-y-1 hover:border-[#F04CA8] hover:shadow-[0_0_30px_rgba(240,76,168,0.35)]"
            >
              <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F04CA8]/40 bg-[#F04CA8]/15 text-[#F04CA8] shadow-[0_0_24px_rgba(240,76,168,0.35)]">
                <Gift className="h-7 w-7" />
              </div>
              <div className="flex w-full items-end justify-between text-left">
                <div>
                  <h3 className="font-display text-base font-bold text-white">More</h3>
                  <p className="text-[11px] text-[#C4B8D9]">Many more celebrations</p>
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-[#F04CA8] to-[#A855F7] text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* 6. HOW IT WORKS */}
        <section className="pb-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Create in 4 Simple Steps</h2>
            <p className="mt-2.5 text-sm text-[#C4B8D9] sm:text-base">
              From idea to a stunning celebration in just a few minutes.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((st, idx) => (
              <div key={st.title} className="relative flex flex-col items-center text-center">
                {idx < STEPS.length - 1 && (
                  <div
                    className="pointer-events-none absolute left-[62%] top-8 hidden h-[2px] w-[76%] bg-gradient-to-r from-[#F04CA8]/60 to-[#A855F7]/20 lg:block"
                    aria-hidden="true"
                  />
                )}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#F04CA8]/50 bg-[#170F30] text-[#F04CA8] shadow-[0_0_30px_rgba(240,76,168,0.35)]"
                >
                  <st.icon className="h-7 w-7" />
                </motion.div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">{st.title}</h3>
                <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-[#C4B8D9]">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. PRODUCT SHOWCASE */}
        <section className="grid items-center gap-12 pb-24 lg:grid-cols-2">
          <LaptopMockup />

          <div>
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              A Complete Celebration{' '}
              <span className="font-script bg-gradient-to-r from-[#F04CA8] to-[#FF9B62] bg-clip-text text-4xl text-transparent sm:text-5xl">
                Experience
              </span>
            </h2>

            <ul className="mt-6 space-y-3.5 text-sm text-[#C4B8D9] sm:text-base">
              {[
                'Stunning text & image animations',
                'Beautiful carousel and memory timeline',
                'Background music and sound effects',
                'Magic cursor and background effects',
                'AI-generated quotes and personal messages',
                'Works perfectly on mobile and desktop',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F04CA8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7B. INTERACTIVE TEXT ANIMATION & MULTI-CAROUSEL PLAYGROUND */}
        <AnimationAndCarouselShowcase />

        {/* 8. PRICING SECTION */}
        <section id="pricing" className="pb-24">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Simple & Flexible Pricing</h2>
            <p className="mt-2.5 text-sm text-[#C4B8D9] sm:text-base">
              Choose the plan that fits your celebration needs.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
            {/* Free */}
            <SpotlightCard className="flex flex-col justify-between bg-[#170F30]/75 p-7">
              <div>
                <h3 className="font-display text-xl font-bold">Free</h3>
                <p className="mt-1 text-xs text-[#C4B8D9]">Get started with the basics.</p>
                <div className="mt-5 font-display text-4xl font-bold">₹0</div>
                <ul className="mt-6 space-y-3 text-sm text-[#C4B8D9]">
                  {['1 Celebration', 'Up to 5 photos', 'Basic templates & effects', 'AI messages (limited)'].map(
                    (f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-[#F04CA8]" /> {f}
                      </li>
                    )
                  )}
                </ul>
              </div>
              <Link
                to={createHref}
                className="mt-8 block rounded-full border border-white/20 bg-white/5 py-3 text-center text-xs font-semibold text-white transition hover:bg-white/10"
              >
                Get Started
              </Link>
            </SpotlightCard>

            {/* Popular: Single Celebration */}
            <div className="relative rounded-2xl bg-gradient-to-b from-[#F04CA8] via-[#A855F7] to-[#F04CA8]/40 p-[1.5px] shadow-[0_0_45px_rgba(240,76,168,0.35)]">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-[#1A1038] p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold">Single Celebration</h3>
                    <span className="rounded-full bg-gradient-to-r from-[#FF9B62] to-[#F04CA8] px-3 py-0.5 text-[11px] font-bold text-white">
                      Popular
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#C4B8D9]">Create a premium celebration.</p>
                  <div className="mt-5 font-display text-4xl font-bold">₹99</div>
                  <ul className="mt-6 space-y-3 text-sm text-white/90">
                    {[
                      '1 Premium celebration',
                      'Up to 15 photos',
                      'Premium templates & animations',
                      'Full music library',
                      'AI messages (higher limit)',
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-[#FF9B62]" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={createHref}
                  className="mt-8 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#F04CA8] to-[#A855F7] py-3 text-xs font-semibold text-white shadow-lg transition hover:opacity-90"
                >
                  Create Now <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Creator Monthly */}
            <SpotlightCard className="flex flex-col justify-between bg-[#170F30]/75 p-7">
              <div>
                <h3 className="font-display text-xl font-bold">Creator (Monthly)</h3>
                <p className="mt-1 text-xs text-[#C4B8D9]">For frequent creators & special moments.</p>
                <div className="mt-5 font-display text-4xl font-bold">
                  ₹299<span className="text-sm font-normal text-[#C4B8D9]">/month</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-[#C4B8D9]">
                  {[
                    'Multiple celebrations',
                    'Up to 15 photos each',
                    'All premium templates & effects',
                    'Advanced AI & custom themes',
                    'Analytics & no branding',
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-[#A855F7]" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={createHref}
                className="mt-8 block rounded-full border border-white/20 bg-white/5 py-3 text-center text-xs font-semibold text-white transition hover:bg-white/10"
              >
                Subscribe Now
              </Link>
            </SpotlightCard>
          </div>
        </section>

        {/* 9. TESTIMONIALS */}
        <section className="pb-24">
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">
            Loved by People Like You <span className="text-[#A855F7]">💜</span>
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <SpotlightCard
                key={t.name}
                className="flex flex-col justify-between bg-[#170F30]/75 p-6 transition hover:-translate-y-1"
              >
                <p className="text-sm leading-relaxed text-[#C4B8D9]">“{t.quote}”</p>
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                    <span className="text-sm font-semibold text-white">{t.name}</span>
                  </div>
                  <div className="flex gap-0.5 text-[#FF9B62]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* 10. FINAL CTA */}
        <section className="pb-20">
          <div className="relative overflow-hidden rounded-3xl border border-[#F04CA8]/40 bg-gradient-to-r from-[#2D1554] via-[#4C1D6E] to-[#8C2D67] px-6 py-14 text-center shadow-[0_0_60px_rgba(240,76,168,0.3)] sm:px-12">
            <div className="pointer-events-none absolute -left-8 -top-8 h-36 w-36 rounded-full bg-[#FF9B62]/25 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-[#F04CA8]/30 blur-2xl" />

            <h2 className="relative z-10 font-display text-3xl font-bold sm:text-4xl">
              Ready to Create Your Own Magical Celebration? 🎉
            </h2>
            <p className="relative z-10 mx-auto mt-3 max-w-xl text-sm text-[#E9D8FD] sm:text-base">
              Craft a personalized, animated surprise in minutes and share it with someone you love.
            </p>
            <Link
              to={createHref}
              className="relative z-10 mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F04CA8] to-[#FF9B62] px-8 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(240,76,168,0.6)] transition hover:scale-105"
            >
              Create a Celebration Now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer id="about" className="border-t border-white/10 bg-[#0B071A]/90 py-14 text-sm text-[#C4B8D9]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <Gift className="h-5 w-5 text-[#F04CA8]" /> CelebrateMe
            </Link>
            <p className="mt-3 text-xs leading-relaxed">
              An AI-powered celebration website builder turning memories, photos, music, and wishes into shareable
              digital experiences.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">Product</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#templates" className="hover:text-white">Templates</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><Link to="/c/rahul-birthday-2026" className="hover:text-white">Live Demo</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">Celebrations</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link to="/c/rahul-birthday-2026" className="hover:text-white">Birthday</Link></li>
              <li><Link to="/c/new-year-2027-countdown" className="hover:text-white">New Year</Link></li>
              <li><Link to="/dashboard" className="hover:text-white">Anniversary</Link></li>
              <li><Link to="/dashboard" className="hover:text-white">Wedding & Friendship</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-white">Support & Legal</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link to="/auth" className="hover:text-white">Creator Login</Link></li>
              <li><a href="#home" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#home" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-4 pt-6 text-xs text-white/50 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} CelebrateMe. All rights reserved.</p>
          <p>Crafted with ✨ for unforgettable moments</p>
        </div>
      </footer>
    </div>
  );
}
