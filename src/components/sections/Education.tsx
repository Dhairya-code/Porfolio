import type { JSX } from 'react';
import { Award, GraduationCap } from 'lucide-react';

const EDUCATION_ITEMS = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Shri Ram Group of Colleges, Muzaffarnagar (Lateral Entry)',
    period: 'Current',
    description:
      'Focusing on modern web architecture, data structures, and AI-powered application engineering.',
    icon: GraduationCap,
  },
  {
    degree: 'Diploma in Computer Science & Engineering',
    institution: 'S.D. College of Engineering and Technology, Muzaffarnagar',
    period: 'Completed',
    description:
      'Built core foundations in programming, databases, and full-stack software development.',
    icon: Award,
  },
  {
    degree: 'Secondary School Education',
    institution: 'S.D. Public School, Muzaffarnagar',
    period: 'Completed',
    description:
      'Mathematics, Science, and strong English communication skills.',
    icon: Award,
  },
] as const;

export function Education(): JSX.Element {
  return (
    <section id="education" className="scroll-mt-28 py-20 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10">
      <div className="container mx-auto max-w-6xl space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">
            05 // Academic Track
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Education</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {EDUCATION_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.degree} className="glass-panel glass-interactive p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="h-10 w-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-cyan-500 dark:text-cyan-300" />
                  </span>
                  <span className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 font-mono text-[11px] text-indigo-600 dark:text-indigo-300">
                    {item.period}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug">{item.degree}</h3>
                  <p className="font-mono text-xs text-cyan-600 dark:text-cyan-300 mt-1">{item.institution}</p>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
