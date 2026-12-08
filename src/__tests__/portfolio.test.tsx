import { describe, it, expect, vi, afterEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Header } from '@/components/layout/Header';
import { HeroAboutStage } from '@/components/sections/HeroAboutStage';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { FALLBACK_PROFILE, mergeProjectsWithRepos } from '@/services/githubApi';

describe('Portfolio UI & Interactions', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders Header navigation including Experience and toggles mobile drawer', () => {
    render(<Header />);
    expect(screen.getByRole('button', { name: 'Experience' })).toBeInTheDocument();

    const menuBtn = screen.getByRole('button', { name: 'Toggle navigation menu' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
  });

  it('renders scroll-active portrait stage with alt text and GitHub stats', () => {
    render(<HeroAboutStage profile={FALLBACK_PROFILE} isLoadingProfile={false} />);
    expect(screen.getByTestId('scroll-portrait-stage')).toBeInTheDocument();
    const portraits = screen.getAllByAltText('Dhairya Verma portrait');
    expect(portraits.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(String(FALLBACK_PROFILE.publicRepos))).toBeInTheDocument();
  });

  it('filters projects by category and enforces search length check', () => {
    const projects = mergeProjectsWithRepos([], 'Dhairya-code');
    render(
      <Projects
        profile={FALLBACK_PROFILE}
        projects={projects}
        isLoading={false}
        fromFallback={false}
        syncedAt="18:30"
        onRefresh={() => {}}
      />,
    );

    const searchInput = screen.getByLabelText('Search projects by title or technology');
    fireEvent.change(searchInput, { target: { value: 'ZenithFeed' } });
    expect(screen.getByText('ZenithFeed — AI News Aggregator')).toBeInTheDocument();
    expect(screen.queryByText('Online Banking System')).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'a'.repeat(81) } });
    expect(screen.getByRole('alert')).toHaveTextContent(/cannot exceed 80 characters/i);
  });

  it('shows inline validation errors and handles successful contact submission', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );

    render(<Contact />);

    const submitBtn = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitBtn);
    expect(screen.getByRole('alert')).toHaveTextContent(/fix the highlighted fields/i);

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Project Inquiry' } });
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Interested in collaborating on a React web application.' },
    });

    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/message sent successfully/i);
    });
  });
});
