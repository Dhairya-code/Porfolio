import { useState, type JSX } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Cpu, Layers, Sparkles, Terminal } from 'lucide-react';
import type { GitHubUserProfile } from '@/services/githubApi';

interface HeroAboutStageProps {
  profile: GitHubUserProfile;
  isLoadingProfile: boolean;
}

const FALLBACK_SVG_DATA_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#090d16"/>
          <stop offset="100%" stop-color="#1e1b4b"/>
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#g)"/>
      <circle cx="200" cy="180" r="64" fill="#22d3ee" fill-opacity="0.22"/>
      <text x="200" y="198" text-anchor="middle" font-family="sans-serif" font-size="52" font-weight="800" fill="#ffffff">DV</text>
      <text x="200" y="320" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#e2e8f0">Dhairya Verma</text>
    </svg>`,
  );

const HIGHLIGHTS = [
  {
    icon: Terminal,
    title: 'React & TypeScript UI',
    description: 'Interactive interfaces with Framer Motion, responsive breakpoints, and Vitest coverage.',
  },
  {
    icon: Cpu,
    title: 'AI & REST Integrations',
    description: 'Live GitHub API sync, Groq LLaMA3 news verification, and Make.com + OpenAI automations.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Foundations',
    description: 'Java, JSP/Servlets, Python, and Oracle SQL backed by clean modular engineering.',
  },
  {
    icon: Sparkles,
    title: 'Creative Execution',
    description: 'Founder of Mind Fuel media brand; shipping fast without sacrificing visual craft.',
  },
] as const;

export function HeroAboutStage({ profile, isLoadingProfile }: HeroAboutStageProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion();
  const [failedSrcs, setFailedSrcs] = useState<string[]>([]);

  // Global page scroll progress: only the background portrait moves smoothly left on scroll
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Image starts on the right in the hero and glides smoothly left as user scrolls down the site
  const imageX = useTransform(smoothScroll, [0, 1], ['18vw', '-24vw']);
  const imageOpacity = useTransform(smoothScroll, [0, 0.25, 1], [0.85, 0.35, 0.22]);

  const photoCandidates = ['/profile.jpg', profile.avatarUrl, FALLBACK_SVG_DATA_URI];
  const resolvedPhotoSrc =
    photoCandidates.find((src) => src && !failedSrcs.includes(src)) ?? FALLBACK_SVG_DATA_URI;

  const handlePhotoError = (): void => {
    setFailedSrcs((prev) =>
      prev.includes(resolvedPhotoSrc) ? prev : [...prev, resolvedPhotoSrc],
    );
  };

  const scrollToSection = (id: string): void => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative border-b border-slate-200 dark:border-white/10">
      {/* Stationary background mesh; ONLY the portrait image inside glides left on scroll */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-spatial-mesh"
      >
        <div className="w-full h-full flex items-center justify-center">
          <motion.div
            data-testid="scroll-portrait-stage"
            style={
              prefersReducedMotion
                ? { x: '18vw', opacity: 0.75 }
                : { x: imageX, opacity: imageOpacity }
            }
            className="relative w-[78vw] sm:w-[54vw] lg:w-[38vw] max-w-[540px] aspect-[4/4.8] will-change-transform"
          >
            <img
              src={resolvedPhotoSrc}
              alt="Dhairya Verma portrait"
              onError={handlePhotoError}
              style={{
                maskImage: 'radial-gradient(ellipse 64% 68% at 50% 48%, #000 35%, transparent 92%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 64% 68% at 50% 48%, #000 35%, transparent 92%)',
              }}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* Foreground Hero & About Content */}
      <div className="relative z-10 container mx-auto max-w-6xl px-4 sm:px-6 pt-28 pb-20">
        <div className="max-w-2xl space-y-24">
          {/* HERO */}
          <section id="hero" className="min-h-[72vh] flex flex-col justify-center space-y-8">
            <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-cyan-400/30 bg-cyan-400/10 backdrop-blur-md px-4 py-1.5 font-mono text-xs text-cyan-700 dark:text-cyan-300">
              <span
                className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
                aria-hidden="true"
              />
              <span>AVAILABLE FOR SOFTWARE &amp; AI ROLES</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight">
                Dhairya{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                  Verma
                </span>
              </h1>
              <p className="font-mono text-sm sm:text-base uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-300">
                Creative Web Developer · API &amp; AI Systems
              </p>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 max-w-lg leading-relaxed">
                B.Tech CSE builder crafting interactive React experiences, live API integrations,
                and AI-driven automation pipelines. Scroll down to see the background portrait glide smoothly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="touch-target pressable inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-mono text-xs uppercase tracking-wider font-bold px-6 py-3.5 shadow-glow-cyan hover:brightness-110"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="touch-target pressable inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-md px-6 py-3.5 font-mono text-xs uppercase tracking-wider font-semibold hover:border-cyan-400/60"
              >
                <span>Contact Me</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-lg pt-2">
              <div className="glass-panel p-4">
                <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                  Repos
                </p>
                <p className="font-display text-2xl font-bold tabular-nums mt-0.5 text-cyan-600 dark:text-cyan-300">
                  {isLoadingProfile ? '—' : profile.publicRepos}
                </p>
              </div>
              <div className="glass-panel p-4">
                <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                  Followers
                </p>
                <p className="font-display text-2xl font-bold tabular-nums mt-0.5 text-indigo-600 dark:text-indigo-300">
                  {isLoadingProfile ? '—' : profile.followers}
                </p>
              </div>
              <div className="glass-panel p-4">
                <p className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                  Explore
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="touch-target inline-flex items-center gap-1 font-mono text-xs text-cyan-600 dark:text-cyan-300 mt-1"
                >
                  <span>Scroll</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section id="about" className="scroll-mt-28 space-y-8 pt-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">
                02 // About &amp; Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Shipping interfaces &amp; AI systems that feel alive
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <article className="glass-panel glass-interactive p-6 space-y-2.5">
                <h3 className="font-display text-lg font-bold">Background</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  B.Tech CSE student (Lateral Entry) at Shri Ram Group of Colleges, Muzaffarnagar.
                  Graduated from a CSE Diploma straight into building live hackathon apps and full-stack software.
                </p>
              </article>
              <article className="glass-panel glass-interactive p-6 space-y-2.5">
                <h3 className="font-display text-lg font-bold">Focus</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Combining React + TypeScript UI engineering with REST APIs, LLM workflows, and
                  my faceless content brand Mind Fuel on YouTube &amp; Instagram.
                </p>
              </article>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="glass-panel glass-interactive p-5 flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-cyan-500 dark:text-cyan-300" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-bold">{item.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
