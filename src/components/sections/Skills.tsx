import type { JSX } from 'react';

const SKILL_CATEGORIES = [
  {
    index: '01',
    title: 'Frontend & Motion',
    skills: ['React 19', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'HTML5 / CSS3'],
  },
  {
    index: '02',
    title: 'Backend & Databases',
    skills: ['Java', 'Python', 'C', 'JSP / Servlets', 'Oracle DB', 'REST APIs'],
  },
  {
    index: '03',
    title: 'AI & Automation',
    skills: ['Groq LLaMA3', 'OpenAI API', 'GNews API', 'Make.com', 'Prompt Engineering'],
  },
  {
    index: '04',
    title: 'Tooling & Testing',
    skills: ['Vite', 'Vitest', 'ESLint', 'Git & GitHub', 'Vercel', 'Responsive Audits'],
  },
] as const;

export function Skills(): JSX.Element {
  return (
    <section id="skills" className="scroll-mt-28 py-20 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10">
      <div className="container mx-auto max-w-6xl space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">
            04 // Technical Stack
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Core Capabilities</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category) => (
            <article key={category.title} className="glass-panel glass-interactive p-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-cyan-600 dark:text-cyan-300">{category.index}</span>
                <span className="text-slate-500 dark:text-slate-400">{category.skills.length} skills</span>
              </div>
              <h3 className="font-display text-lg font-bold">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
