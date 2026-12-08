import type { JSX } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function Footer(): JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-white/60 dark:bg-[#050508]">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
          <p className="font-mono text-xs">
            © {currentYear} Dhairya Verma · React, TypeScript &amp; Vite
          </p>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-wider">
            <a
              href="https://github.com/Dhairya-code"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dhairya Verma on GitHub"
              className="touch-target inline-flex items-center gap-1 hover:text-cyan-400 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/dhairya-verma-7664993ba/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dhairya Verma on LinkedIn"
              className="touch-target inline-flex items-center gap-1 hover:text-cyan-400 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="mailto:vdhairyaofficial@gmail.com"
              aria-label="Email Dhairya Verma"
              className="touch-target inline-flex items-center gap-1 hover:text-cyan-400 transition-colors"
            >
              <span>Email</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
