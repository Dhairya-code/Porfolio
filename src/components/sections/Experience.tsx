import type { JSX } from 'react';
import { Code, Lightbulb, Trophy } from 'lucide-react';

const INITIATIVES = [
  {
    icon: Trophy,
    title: 'Innovate Bharat Hackathon 2026',
    subtitle: 'Team JustShip · Sharda University',
    description:
      'Built ZenithFeed — an AI news aggregator with fake news detection via Groq LLaMA3, handling API integration and Vercel deployment.',
    tags: ['Hackathon', 'TypeScript', 'Groq', 'Vercel'],
  },
  {
    icon: Lightbulb,
    title: 'Mind Fuel',
    subtitle: 'Founder · YouTube & Instagram',
    description:
      'Created and run a faceless self-improvement and tech media brand covering scripting, editing workflows, and growth.',
    tags: ['Media', 'Strategy', 'Growth'],
  },
  {
    icon: Code,
    title: 'Freelance Automation',
    subtitle: 'Fiverr · Self-Employed',
    description:
      'Delivered client automation workflows including a Resume Formatter powered by Make.com and OpenAI GPT APIs.',
    tags: ['Make.com', 'OpenAI API', 'Automation'],
  },
] as const;

export function Experience(): JSX.Element {
  return (
    <section id="experience" className="scroll-mt-28 py-20 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10">
      <div className="container mx-auto max-w-6xl space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">
            06 // Initiatives
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Experience &amp; Hackathons</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {INITIATIVES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="glass-panel glass-interactive p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-400/10 border border-indigo-400/25 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-indigo-500 dark:text-indigo-300" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    <p className="font-mono text-xs text-cyan-600 dark:text-cyan-300 mt-0.5">{item.subtitle}</p>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
