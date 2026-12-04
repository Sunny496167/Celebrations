import { CheckCircle2, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';
import { AuroraBackground } from '../../components/reactbits/AuroraBackground';
import { SpotlightCard } from '../../components/reactbits/SpotlightCard';
import { apiFetch } from '../../services/api';
import { Navbar } from '../landing/components/Navbar';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await apiFetch('/api/v1/contact', {
        method: 'POST',
        body: JSON.stringify({ name, email, subject, message }),
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send message. Please check your inputs.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0D081D] text-white">
      <AuroraBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F04CA8]/40 bg-[#F04CA8]/15 px-4 py-1 text-xs font-semibold text-[#F9A8D4]">
            <MessageSquare className="h-3.5 w-3.5" /> Get In Touch
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">Contact &amp; Custom Template Requests</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#C4B8D9] sm:text-base">
            Need a bespoke wedding invitation, bulk event templates, or help with your plan? Send us a note.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <SpotlightCard className="bg-[#16102B]/80 p-6">
              <Mail className="h-5 w-5 text-[#F04CA8]" />
              <h2 className="mt-3 font-display text-lg font-bold">Email Support</h2>
              <p className="mt-1 text-sm text-[#C4B8D9]">hello@celebrateme.app</p>
            </SpotlightCard>
            <SpotlightCard className="bg-[#16102B]/80 p-6">
              <MapPin className="h-5 w-5 text-[#A855F7]" />
              <h2 className="mt-3 font-display text-lg font-bold">Studio</h2>
              <p className="mt-1 text-sm text-[#C4B8D9]">Bengaluru &amp; Remote Worldwide</p>
            </SpotlightCard>
          </div>

          <div className="rounded-3xl border border-white/15 bg-[#16102B]/85 p-7 sm:p-9 lg:col-span-3">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h2 className="mt-4 font-display text-2xl font-bold">Message Received!</h2>
                <p className="mt-2 text-sm text-[#C4B8D9]">
                  Thanks for reaching out. Our team will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-xs font-semibold hover:bg-white/10"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/70">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sunny Kumar"
                      className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#F04CA8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/70">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#F04CA8] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/70">Subject</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Custom Wedding Template / Plan Question"
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#F04CA8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/70">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your event or question..."
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#F04CA8] focus:outline-none"
                  />
                </div>
                {error && <p className="text-xs text-rose-400">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F04CA8] to-[#A855F7] px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
