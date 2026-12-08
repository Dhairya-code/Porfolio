import { useState, useEffect, type JSX } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';

const getInitialTheme = (): boolean => {
  if (typeof window === 'undefined') {
    return true;
  }
  const savedTheme = window.localStorage.getItem('theme');
  if (savedTheme === 'light') return false;
  if (savedTheme === 'dark') return true;
  return true;
};

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
] as const;

export function Header(): JSX.Element {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = (): void => {
    setIsDark((prev) => !prev);
  };

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3">
      <div
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-200 ${
          isScrolled
            ? 'bg-white/85 dark:bg-[#0B0E18]/80 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-lg dark:shadow-glass-dark'
            : 'bg-transparent border border-transparent'
        }`}
      >
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="h-[2px] rounded-t-2xl bg-gradient-to-r from-cyan-400 via-indigo-400 to-cyan-400 origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        )}

        <div className="px-4 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            aria-label="Go to top of portfolio"
            className="touch-target pressable inline-flex items-center gap-2.5 text-left"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 text-slate-950 font-mono text-xs font-bold shadow-glow-cyan">
              DV
            </span>
            <span className="font-display font-bold text-base sm:text-lg tracking-tight">
              Dhairya Verma
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="touch-target pressable px-3 py-2 rounded-xl font-mono text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-300 hover:bg-slate-200/50 dark:hover:bg-white/5"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="touch-target pressable inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 px-3 hover:border-cyan-400/50"
            >
              {isDark ? <Sun className="h-4 w-4 text-cyan-300" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden touch-target pressable inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5 px-3"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="lg:hidden px-4 pb-4 pt-2 flex flex-col gap-1 border-t border-slate-200 dark:border-white/10"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="touch-target pressable w-full text-left px-3 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider text-slate-700 dark:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-white/5"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
