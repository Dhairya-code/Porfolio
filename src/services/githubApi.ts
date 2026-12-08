import axios from 'axios';

export const DEFAULT_GITHUB_USERNAME = 'Dhairya-code';
export const MAX_SEARCH_QUERY_LENGTH = 80;

export interface GitHubUserProfile {
  login: string;
  name: string;
  avatarUrl: string;
  bio: string;
  publicRepos: number;
  followers: number;
  following: number;
  htmlUrl: string;
}

export interface GitHubRepoRaw {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
  topics?: string[];
}

export interface PortfolioProject {
  id: string;
  name: string;
  title: string;
  description: string;
  techStack: string[];
  language: string;
  githubUrl: string;
  liveUrl?: string;
  stars: number;
  forks: number;
  updatedAt: string;
  featured: boolean;
  source: 'curated+live' | 'github-live' | 'fallback';
}

export interface GitHubPortfolioPayload {
  profile: GitHubUserProfile;
  projects: PortfolioProject[];
  fromFallback: boolean;
  errorMessage?: string;
  syncedAt: string;
}

interface CuratedMeta {
  repoName: string;
  title: string;
  description: string;
  techStack: string[];
  language: string;
  liveUrl?: string;
  featured: boolean;
}

const CURATED_PROJECTS: CuratedMeta[] = [
  {
    repoName: 'zenithfeed',
    title: 'ZenithFeed — AI News Aggregator',
    description:
      'AI-powered news aggregator that fetches live headlines and flags misleading articles using Groq LLaMA3. Built for Innovate Bharat Hackathon 2026.',
    techStack: ['TypeScript', 'GNews API', 'Groq LLaMA3', 'Vercel'],
    language: 'TypeScript',
    liveUrl: 'https://zenithfeed.vercel.app',
    featured: true,
  },
  {
    repoName: 'Online-Banking-System',
    title: 'Online Banking System',
    description:
      'Full-stack banking platform with account management, fund transfers, transaction history, and an admin control panel backed by Oracle DB.',
    techStack: ['Java', 'JSP', 'Servlets', 'Oracle DB'],
    language: 'Java',
    featured: true,
  },
  {
    repoName: 'TEN-Day3-Task1-Vite-Configuration-Environments',
    title: 'Vite Configuration & Environments',
    description:
      'Vite 8 compile-time environment setup with path aliases, vendor chunk splitting, asset inlining limits, and Vitest automated checks.',
    techStack: ['Vite', 'JavaScript', 'Vitest', 'Asset Optimization'],
    language: 'JavaScript',
    featured: true,
  },
  {
    repoName: 'TEN-Day3-Task2-Mobile-Breakpoint-Layouts',
    title: 'AdaptiveUI — Mobile Breakpoint Layouts',
    description:
      'Mobile-first CSS architecture with ascending min-width breakpoints, pointer/hover media gating, 44px touch targets, and automated layout tests.',
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Node Test Runner'],
    language: 'CSS',
    featured: true,
  },
  {
    repoName: 'TEN-Day2-Task1-Asynchronous-Fetch-Operations',
    title: 'DevConnect — Async Fetch Directory',
    description:
      'Responsive REST API user directory demonstrating async/await Fetch workflows, loading states, retry recovery, and live search filtering.',
    techStack: ['JavaScript', 'Fetch API', 'REST API', 'CSS3'],
    language: 'JavaScript',
    featured: false,
  },
  {
    repoName: 'TEN-Day1-Task2-Vanilla-JS',
    title: 'TaskFlow — Productivity Dashboard',
    description:
      'Client-side task manager with localStorage persistence, live completion statistics, status tabs, and real-time search.',
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'LocalStorage'],
    language: 'JavaScript',
    featured: false,
  },
  {
    repoName: 'Expense_Tracker',
    title: 'Expense Tracker',
    description:
      'Interactive personal finance tracker for logging and reviewing daily spending categories in vanilla JavaScript.',
    techStack: ['JavaScript', 'HTML5', 'CSS3'],
    language: 'JavaScript',
    featured: false,
  },
];

export const FALLBACK_PROFILE: GitHubUserProfile = {
  login: DEFAULT_GITHUB_USERNAME,
  name: 'Dhairya Verma',
  avatarUrl: 'https://github.com/Dhairya-code.png',
  bio: 'B.Tech CSE Student · React, TypeScript & AI Systems Builder',
  publicRepos: 12,
  followers: 10,
  following: 8,
  htmlUrl: 'https://github.com/Dhairya-code',
};

/**
 * Validate a GitHub username against GitHub handle syntax rules.
 */
export function validateGitHubUsername(username: unknown): string {
  if (typeof username !== 'string') {
    throw new TypeError('GitHub username must be a string.');
  }
  const trimmed = username.trim();
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(trimmed)) {
    throw new RangeError('Invalid GitHub username format.');
  }
  return trimmed;
}

/**
 * Ensure external URLs use safe HTTP/HTTPS protocols before rendering or opening.
 */
export function isSafeHttpUrl(url: unknown): url is string {
  if (typeof url !== 'string' || !url.trim()) {
    return false;
  }
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Validate project filter inputs (category + search query).
 */
export function validateProjectFilter(input: {
  filter?: unknown;
  query?: unknown;
}): { filter: string; query: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('Filter criteria must be an object.');
  }

  const filter = typeof input.filter === 'string' && input.filter.trim() ? input.filter.trim() : 'All';
  const rawQuery = input.query ?? '';

  if (typeof rawQuery !== 'string') {
    throw new TypeError('Search query must be a string.');
  }

  const normalizedQuery = rawQuery.trim();
  if (normalizedQuery.length > MAX_SEARCH_QUERY_LENGTH) {
    throw new RangeError(`Search query cannot exceed ${MAX_SEARCH_QUERY_LENGTH} characters.`);
  }

  return {
    filter,
    query: normalizedQuery.toLowerCase(),
  };
}

/**
 * Merge live GitHub API repositories with curated project descriptions and demo links.
 */
export function mergeProjectsWithRepos(
  repos: GitHubRepoRaw[],
  username = DEFAULT_GITHUB_USERNAME,
): PortfolioProject[] {
  const validUser = validateGitHubUsername(username);
  const repoMap = new Map<string, GitHubRepoRaw>();

  repos
    .filter((repo) => !repo.fork)
    .forEach((repo) => {
      repoMap.set(repo.name.toLowerCase(), repo);
    });

  const merged: PortfolioProject[] = [];
  const consumed = new Set<string>();

  for (const curated of CURATED_PROJECTS) {
    const key = curated.repoName.toLowerCase();
    const live = repoMap.get(key);
    if (live) {
      consumed.add(key);
    }

    const resolvedLiveUrl =
      live && isSafeHttpUrl(live.homepage) ? live.homepage : curated.liveUrl;

    merged.push({
      id: live ? String(live.id) : `curated-${curated.repoName}`,
      name: live?.name ?? curated.repoName,
      title: curated.title,
      description: curated.description || live?.description || 'Software engineering project.',
      techStack: curated.techStack,
      language: live?.language ?? curated.language,
      githubUrl:
        live && isSafeHttpUrl(live.html_url)
          ? live.html_url
          : `https://github.com/${validUser}/${curated.repoName}`,
      liveUrl: isSafeHttpUrl(resolvedLiveUrl) ? resolvedLiveUrl : undefined,
      stars: live?.stargazers_count ?? 0,
      forks: live?.forks_count ?? 0,
      updatedAt: live?.updated_at ?? '',
      featured: curated.featured,
      source: live ? 'curated+live' : 'fallback',
    });
  }

  for (const repo of repos) {
    if (repo.fork) continue;
    const key = repo.name.toLowerCase();
    if (consumed.has(key)) continue;

    merged.push({
      id: String(repo.id),
      name: repo.name,
      title: repo.name.replace(/[-_]+/g, ' '),
      description: repo.description || 'Public repository on GitHub.',
      techStack: [repo.language || 'Code', ...(repo.topics?.slice(0, 3) ?? [])],
      language: repo.language || 'Other',
      githubUrl: isSafeHttpUrl(repo.html_url)
        ? repo.html_url
        : `https://github.com/${validUser}/${repo.name}`,
      liveUrl: isSafeHttpUrl(repo.homepage) ? repo.homepage : undefined,
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      updatedAt: repo.updated_at ?? '',
      featured: false,
      source: 'github-live',
    });
  }

  return merged;
}

/**
 * Filter projects by language/featured category and search query.
 */
export function filterPortfolioProjects(
  projects: PortfolioProject[],
  criteria: { filter?: unknown; query?: unknown },
): PortfolioProject[] {
  if (!Array.isArray(projects)) {
    throw new TypeError('Projects list must be an array.');
  }

  const { filter, query } = validateProjectFilter(criteria);

  return projects.filter((project) => {
    const matchesFilter =
      filter === 'All' ||
      (filter === 'Featured' && project.featured) ||
      project.language.toLowerCase() === filter.toLowerCase() ||
      project.techStack.some((t) => t.toLowerCase() === filter.toLowerCase());

    const matchesQuery =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.techStack.some((t) => t.toLowerCase().includes(query));

    return matchesFilter && matchesQuery;
  });
}

/**
 * Fetch live profile and repository metadata from the GitHub REST API with graceful fallback.
 */
export async function fetchGitHubPortfolioData(
  username = DEFAULT_GITHUB_USERNAME,
): Promise<GitHubPortfolioPayload> {
  const validUser = validateGitHubUsername(username);
  const syncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  try {
    const [userRes, reposRes] = await Promise.all([
      axios.get(`https://api.github.com/users/${validUser}`, {
        timeout: 8000,
        headers: { Accept: 'application/vnd.github+json' },
      }),
      axios.get<GitHubRepoRaw[]>(
        `https://api.github.com/users/${validUser}/repos?sort=updated&per_page=30`,
        {
          timeout: 8000,
          headers: { Accept: 'application/vnd.github+json' },
        },
      ),
    ]);

    const userData = userRes.data ?? {};
    const reposData = Array.isArray(reposRes.data) ? reposRes.data : [];

    const profile: GitHubUserProfile = {
      login: typeof userData.login === 'string' ? userData.login : validUser,
      name: typeof userData.name === 'string' && userData.name.trim() ? userData.name : 'Dhairya Verma',
      avatarUrl: isSafeHttpUrl(userData.avatar_url)
        ? userData.avatar_url
        : FALLBACK_PROFILE.avatarUrl,
      bio:
        typeof userData.bio === 'string' && userData.bio.trim()
          ? userData.bio
          : FALLBACK_PROFILE.bio,
      publicRepos:
        typeof userData.public_repos === 'number' ? userData.public_repos : reposData.length,
      followers: typeof userData.followers === 'number' ? userData.followers : 0,
      following: typeof userData.following === 'number' ? userData.following : 0,
      htmlUrl: isSafeHttpUrl(userData.html_url)
        ? userData.html_url
        : FALLBACK_PROFILE.htmlUrl,
    };

    return {
      profile,
      projects: mergeProjectsWithRepos(reposData, validUser),
      fromFallback: false,
      syncedAt,
    };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Unable to reach GitHub API right now. Showing curated showcase.';
    return {
      profile: FALLBACK_PROFILE,
      projects: mergeProjectsWithRepos([], validUser),
      fromFallback: true,
      errorMessage: message,
      syncedAt,
    };
  }
}
