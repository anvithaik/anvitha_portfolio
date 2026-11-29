import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { contactInfo, personalProfile } from '../data/portfolioData';
import { Reveal, SectionHeader } from './MotionPrimitives';

const CURRENT_YEAR = new Date().getFullYear();

export default function ContactAndFooter({ onPlaceholderAction }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      setStatusMessage({
        type: 'error',
        text: 'Email service keys are missing. Please populate VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env and restart Vite.',
      });
      return;
    }

    const senderName = formState.name.trim();
    const senderEmail = formState.email.trim();
    const messageBody = formState.message.trim();

    setIsSending(true);
    setStatusMessage(null);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: senderName,
          from_email: senderEmail,
          reply_to: senderEmail,
          to_name: personalProfile.displayName,
          to_email: contactInfo.email,
          name: senderName,
          email: senderEmail,
          title: `Portfolio Inquiry from ${senderName}`,
          message: messageBody,
        },
        { publicKey }
      );

      setStatusMessage({
        type: 'success',
        text: 'Your message has been sent directly to Anvitha’s inbox. Thank you for reaching out!',
      });
      setFormState({ name: '', email: '', message: '' });
    } catch (error) {
      const detail =
        error?.text || error?.message || 'Unable to send message right now. Please try again or email directly.';
      setStatusMessage({
        type: 'error',
        text: `Failed to send message: ${detail}`,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="py-24 sm:py-32 relative border-t border-white/[0.06] bg-[#060608]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <SectionHeader
            eyebrow="06 / CONTACT"
            title="LET'S CONNECT"
            subtitle="Open to internships, entry-level software engineering roles, and collaborative AI/ML & Full Stack projects."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Minimal Contact Channels */}
            <Reveal className="lg:col-span-5 min-w-0 space-y-3.5" delay={0.08}>
              {/* Email */}
              <div className="editorial-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3">
                <a
                  href={contactInfo.emailHref}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center text-[#e2c07d] shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-white group-hover:text-[#e2c07d] transition-colors truncate">
                      {contactInfo.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg border border-white/10 text-zinc-400 hover:text-[#e2c07d] hover:border-[#d4af37]/40 transition-colors cursor-pointer shrink-0"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={contactInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 group transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-200 group-hover:text-[#e2c07d] group-hover:border-[#d4af37]/30 transition-colors shrink-0">
                    <LinkedInIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-white group-hover:text-[#e2c07d] transition-colors truncate">
                      {contactInfo.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-[#e2c07d] shrink-0" />
              </a>

              {/* GitHub */}
              <a
                href={contactInfo.githubUrl || '#github-placeholder'}
                target={contactInfo.githubUrl ? '_blank' : undefined}
                rel={contactInfo.githubUrl ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!contactInfo.githubUrl) {
                    e.preventDefault();
                    onPlaceholderAction(
                      'GitHub Profile URL',
                      'Update contactInfo.githubUrl in src/data/portfolioData.js to link your GitHub profile.'
                    );
                  }
                }}
                className="editorial-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 group transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-200 group-hover:text-[#e2c07d] group-hover:border-[#d4af37]/30 transition-colors shrink-0">
                    <GitHubIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      GitHub
                    </p>
                    <p className="text-sm font-semibold text-zinc-300 group-hover:text-[#e2c07d] transition-colors truncate">
                      {contactInfo.githubUrl || contactInfo.githubPlaceholderLabel}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-zinc-600 shrink-0" />
              </a>

              {/* Location */}
              <div className="editorial-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center text-[#e2c07d] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {contactInfo.location}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Right: Minimal Message Form powered by EmailJS */}
            <Reveal className="lg:col-span-7 min-w-0" delay={0.14}>
              <form
                onSubmit={handleSubmit}
                className="editorial-card rounded-3xl p-6 sm:p-8 space-y-5"
              >
                <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white">
                  Send a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="from_name"
                      type="text"
                      required
                      disabled={isSending}
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#d4af37]/70 transition-colors disabled:opacity-60"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="from_email"
                      type="email"
                      required
                      disabled={isSending}
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#d4af37]/70 transition-colors disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    disabled={isSending}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Share an internship, project collaboration, or software opportunity..."
                    className="w-full rounded-xl border border-white/10 bg-[#060608] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#d4af37]/70 transition-colors resize-y disabled:opacity-60"
                  />
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 text-xs font-mono rounded-xl px-4 py-3 border ${
                      statusMessage.type === 'success'
                        ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25'
                        : 'text-rose-300 bg-rose-500/10 border-rose-500/25'
                    }`}
                  >
                    {statusMessage.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={isSending ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={isSending ? undefined : { scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e6c767] text-[#08080a] font-semibold text-sm tracking-wide hover:shadow-[0_12px_36px_-10px_rgba(212,175,55,0.55)] transition-shadow cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] bg-[#040406] py-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs font-mono text-zinc-500">
          <p>
            © {CURRENT_YEAR} <span className="text-zinc-200">{personalProfile.name}</span> · {personalProfile.location}
          </p>
          <p className="uppercase tracking-[0.18em]">
            Full Stack Development · AI/ML Enthusiast
          </p>
        </div>
      </footer>
    </>
  );
}
