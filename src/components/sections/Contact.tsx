import { useState, type JSX } from 'react';
import { Github, Instagram, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import {
  submitContactMessage,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from '@/services/contactApi';

const SOCIAL_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'vdhairyaofficial@gmail.com',
    href: 'mailto:vdhairyaofficial@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Dhairya Verma',
    href: 'https://www.linkedin.com/in/dhairya-verma-7664993ba/',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'Dhairya-code',
    href: 'https://github.com/Dhairya-code',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@thedhairyaverma',
    href: 'https://instagram.com/thedhairyaverma',
  },
] as const;

export function Contact(): JSX.Element {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    const fieldName = e.target.name as keyof ContactFormData;
    setFormData((prev) => ({
      ...prev,
      [fieldName]: e.target.value,
    }));
    if (fieldErrors[fieldName]) {
      setFieldErrors((prev) => ({ ...prev, [fieldName]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setSubmitStatus('idle');
    setStatusMessage('');

    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmitStatus('error');
      setStatusMessage('Please fix the highlighted fields before sending.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      await submitContactMessage(validation.sanitized);
      setSubmitStatus('success');
      setStatusMessage('Message sent successfully. I will reply within 24–48 hours.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
      setStatusMessage(
        err instanceof Error ? err.message : 'Unable to send message right now. Please email directly.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-28 py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">
            07 // Connect
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Get In Touch</h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Open to frontend, full-stack, and AI systems roles or freelance builds.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel lg:col-span-2 p-6 sm:p-8 space-y-5"
          >
            <h3 className="font-display text-xl font-bold">Send a Message</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="name" className="block font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                  className="touch-target w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3.5 py-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                />
                {fieldErrors.name && (
                  <p id="name-error" className="font-mono text-xs text-rose-500 dark:text-rose-400">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="block font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                  className="touch-target w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3.5 py-2.5 text-sm focus:border-cyan-400 focus:outline-none"
                />
                {fieldErrors.email && (
                  <p id="email-error" className="font-mono text-xs text-rose-500 dark:text-rose-400">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="subject" className="block font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                placeholder="Project inquiry or role opportunity"
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? 'subject-error' : undefined}
                className="touch-target w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3.5 py-2.5 text-sm focus:border-cyan-400 focus:outline-none"
              />
              {fieldErrors.subject && (
                <p id="subject-error" className="font-mono text-xs text-rose-500 dark:text-rose-400">
                  {fieldErrors.subject}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="block font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about the project or opportunity..."
                rows={4}
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/80 dark:bg-white/5 px-3.5 py-2.5 text-sm resize-none focus:border-cyan-400 focus:outline-none"
              />
              {fieldErrors.message && (
                <p id="message-error" className="font-mono text-xs text-rose-500 dark:text-rose-400">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {submitStatus === 'success' && (
              <div
                role="status"
                className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
              >
                {statusMessage}
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                role="alert"
                className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300"
              >
                {statusMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="touch-target pressable w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-mono text-xs uppercase tracking-wider font-bold py-3.5 shadow-glow-cyan hover:brightness-110 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>

          <div className="space-y-5">
            <div className="glass-panel p-6 space-y-3">
              <h3 className="font-display text-lg font-bold">Location</h3>
              <div className="flex items-start gap-3">
                <span className="h-10 w-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-cyan-500 dark:text-cyan-300" />
                </span>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  India · Open to Remote &amp; On-Site Opportunities
                </p>
              </div>
            </div>

            <div className="glass-panel p-6 space-y-2">
              <h3 className="font-display text-lg font-bold mb-2">Channels</h3>
              {SOCIAL_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="touch-target pressable flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5"
                  >
                    <Icon className="h-4 w-4 text-cyan-500 dark:text-cyan-300 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                        {link.label}
                      </p>
                      <p className="text-sm font-medium truncate">{link.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
