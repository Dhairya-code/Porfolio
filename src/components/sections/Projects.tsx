import { useMemo, useState, type JSX } from 'react';
import { ExternalLink, GitFork, Github, RefreshCw, Search, Star } from 'lucide-react';
import {
  filterPortfolioProjects,
  isSafeHttpUrl,
  type GitHubUserProfile,
  type PortfolioProject,
} from '@/services/githubApi';

interface ProjectsProps {
  profile: GitHubUserProfile;
  projects: PortfolioProject[];
  isLoading: boolean;
  fromFallback: boolean;
  errorMessage?: string;
  syncedAt: string;
  onRefresh: () => void;
}

const FILTER_TABS = ['All', 'Featured', 'TypeScript', 'JavaScript', 'Java', 'CSS'] as const;

export function Projects({
  profile,
  projects,
  isLoading,
  fromFallback,
  errorMessage,
  syncedAt,
  onRefresh,
}: ProjectsProps): JSX.Element {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { visibleProjects, filterError } = useMemo(() => {
    try {
      return {
        visibleProjects: filterPortfolioProjects(projects, {
          filter: activeFilter,
          query: searchQuery,
        }),
        filterError: '',
      };
    } catch (err) {
      return {
        visibleProjects: [] as PortfolioProject[],
        filterError: err instanceof Error ? err.message : 'Invalid project search input.',
      };
    }
  }, [projects, activeFilter, searchQuery]);

  return (
    <section
      id="projects"
      className="scroll-mt-28 py-20 px-4 sm:px-6 border-b border-slate-200 dark:border-white/10"
    >
      <div className="container mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">
              03 // Live GitHub API
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Featured &amp; Synced Projects
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              Fetched from <code className="font-mono text-xs">api.github.com/users/{profile.login}</code> and
              merged with featured case studies.
            </p>
          </div>

          <div className="glass-panel px-4 py-2.5 flex items-center gap-3 self-start md:self-auto">
            <div className="font-mono text-xs">
              <p className="font-semibold text-cyan-600 dark:text-cyan-300">
                {fromFallback ? 'Cached Fallback' : 'Live Synced'} · {profile.publicRepos} repos
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Updated {syncedAt || 'just now'}
              </p>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              aria-label="Refresh GitHub projects"
              className="touch-target pressable inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-white/15 px-3 hover:border-cyan-400/60"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {fromFallback && (
          <div
            role="status"
            className="glass-panel border-amber-400/40 px-4 py-3 text-sm text-amber-700 dark:text-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <span>
              GitHub live sync unavailable ({errorMessage || 'rate-limit/network fallback'}). Showing curated showcase.
            </span>
            <button
              type="button"
              onClick={onRefresh}
              className="touch-target pressable rounded-xl border border-current px-3.5 py-1.5 font-mono text-xs uppercase self-start sm:self-auto"
            >
              Retry Sync
            </button>
          </div>
        )}

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab)}
                  className={`touch-target pressable px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider border ${
                    active
                      ? 'bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 border-transparent font-bold shadow-glow-cyan'
                      : 'border-slate-300 dark:border-white/10 bg-white/60 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:border-cyan-400/50'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              aria-hidden="true"
              className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or stack..."
              aria-label="Search projects by title or technology"
              className="touch-target w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 dark:border-white/10 bg-white/80 dark:bg-white/5 font-mono text-xs focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        {filterError && (
          <p role="alert" className="font-mono text-xs text-rose-500 dark:text-rose-400">
            {filterError}
          </p>
        )}

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="Loading projects">
            {[1, 2, 3].map((slot) => (
              <div key={slot} className="glass-panel p-6 space-y-4 animate-pulse">
                <div className="h-5 w-2/3 rounded bg-slate-300/40 dark:bg-white/10" />
                <div className="h-16 w-full rounded bg-slate-300/40 dark:bg-white/10" />
                <div className="flex gap-2">
                  <div className="h-6 w-16 rounded-full bg-slate-300/40 dark:bg-white/10" />
                  <div className="h-6 w-16 rounded-full bg-slate-300/40 dark:bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        ) : visibleProjects.length === 0 ? (
          <div className="glass-panel p-10 text-center space-y-4">
            <p className="font-display text-xl font-bold">No matching projects found</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Try clearing your search input or switching back to All.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="touch-target pressable rounded-xl border border-slate-300 dark:border-white/15 px-5 py-2 font-mono text-xs uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="glass-panel glass-interactive p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-cyan-600 dark:text-cyan-300">
                      <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden="true" />
                      {project.language}
                    </span>
                    <span className="inline-flex items-center gap-3 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5" />
                        {project.stars}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5" />
                        {project.forks}
                      </span>
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug">{project.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    {isSafeHttpUrl(project.githubUrl) && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="touch-target pressable flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-3 py-2 font-mono text-xs uppercase tracking-wider hover:border-cyan-400/60"
                      >
                        <Github className="h-4 w-4" />
                        <span>Code</span>
                      </a>
                    )}
                    {isSafeHttpUrl(project.liveUrl) && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="touch-target pressable flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold px-3 py-2 font-mono text-xs uppercase tracking-wider hover:brightness-110"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
