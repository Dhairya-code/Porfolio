import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import {
  fetchGitHubPortfolioData,
  filterPortfolioProjects,
  isSafeHttpUrl,
  mergeProjectsWithRepos,
  validateGitHubUsername,
  validateProjectFilter,
  type GitHubRepoRaw,
} from '@/services/githubApi';

vi.mock('axios');
const mockedAxiosGet = vi.mocked(axios.get);

describe('GitHub API Input Checks & Utilities', () => {
  beforeEach(() => {
    mockedAxiosGet.mockReset();
  });

  it('validates valid GitHub handles and rejects invalid formats', () => {
    expect(validateGitHubUsername(' Dhairya-code ')).toBe('Dhairya-code');
    expect(() => validateGitHubUsername('')).toThrow(RangeError);
    expect(() => validateGitHubUsername('-invalid')).toThrow(RangeError);
    expect(() => validateGitHubUsername('bad/handle')).toThrow(RangeError);
    expect(() => validateGitHubUsername(123)).toThrow(TypeError);
  });

  it('allows only http and https URLs', () => {
    expect(isSafeHttpUrl('https://github.com/Dhairya-code')).toBe(true);
    expect(isSafeHttpUrl('http://localhost:5173')).toBe(true);
    expect(isSafeHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpUrl('data:text/html,hi')).toBe(false);
    expect(isSafeHttpUrl('')).toBe(false);
  });

  it('validates search query length and trims filter inputs', () => {
    expect(validateProjectFilter({ filter: 'TypeScript', query: '  zenith  ' })).toEqual({
      filter: 'TypeScript',
      query: 'zenith',
    });
    expect(() => validateProjectFilter({ query: 'x'.repeat(81) })).toThrow(RangeError);
    expect(() => validateProjectFilter({ query: 42 })).toThrow(TypeError);
  });

  it('merges live GitHub repos with curated metadata and filters forks', () => {
    const rawRepos: GitHubRepoRaw[] = [
      {
        id: 101,
        name: 'zenithfeed',
        full_name: 'Dhairya-code/zenithfeed',
        description: 'Live description',
        html_url: 'https://github.com/Dhairya-code/zenithfeed',
        homepage: 'https://zenithfeed.vercel.app',
        language: 'TypeScript',
        stargazers_count: 14,
        forks_count: 3,
        updated_at: '2026-12-01T10:00:00Z',
        fork: false,
      },
      {
        id: 102,
        name: 'forked-sample',
        full_name: 'Dhairya-code/forked-sample',
        description: 'Should be skipped',
        html_url: 'https://github.com/Dhairya-code/forked-sample',
        homepage: null,
        language: 'JavaScript',
        stargazers_count: 99,
        forks_count: 0,
        updated_at: '2026-12-01T10:00:00Z',
        fork: true,
      },
    ];

    const merged = mergeProjectsWithRepos(rawRepos, 'Dhairya-code');
    const zenith = merged.find((p) => p.name === 'zenithfeed');
    expect(zenith).toBeDefined();
    expect(zenith?.stars).toBe(14);
    expect(zenith?.source).toBe('curated+live');
    expect(merged.some((p) => p.name === 'forked-sample')).toBe(false);

    const tsOnly = filterPortfolioProjects(merged, { filter: 'TypeScript', query: 'zenith' });
    expect(tsOnly).toHaveLength(1);
  });

  it('loads live profile and repositories on API success', async () => {
    mockedAxiosGet
      .mockResolvedValueOnce({
        data: {
          login: 'Dhairya-code',
          name: 'Dhairya Verma',
          avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
          bio: 'Developer',
          public_repos: 18,
          followers: 24,
          following: 5,
          html_url: 'https://github.com/Dhairya-code',
        },
      })
      .mockResolvedValueOnce({
        data: [
          {
            id: 201,
            name: 'TEN-Day3-Task2-Mobile-Breakpoint-Layouts',
            full_name: 'Dhairya-code/TEN-Day3-Task2-Mobile-Breakpoint-Layouts',
            description: 'Mobile layout repo',
            html_url: 'https://github.com/Dhairya-code/TEN-Day3-Task2-Mobile-Breakpoint-Layouts',
            homepage: null,
            language: 'CSS',
            stargazers_count: 2,
            forks_count: 1,
            updated_at: '2026-12-05T14:00:00Z',
            fork: false,
          },
        ],
      });

    const result = await fetchGitHubPortfolioData('Dhairya-code');
    expect(result.fromFallback).toBe(false);
    expect(result.profile.publicRepos).toBe(18);
    expect(result.profile.followers).toBe(24);
    expect(result.projects.some((p) => p.stars === 2)).toBe(true);
  });

  it('falls back gracefully when GitHub API fails', async () => {
    mockedAxiosGet.mockRejectedValueOnce(new Error('Network Error'));

    const result = await fetchGitHubPortfolioData('Dhairya-code');
    expect(result.fromFallback).toBe(true);
    expect(result.errorMessage).toContain('Network Error');
    expect(result.projects.length).toBeGreaterThan(0);
  });
});
