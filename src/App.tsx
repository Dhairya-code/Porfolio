import { useCallback, useEffect, useState, type JSX } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroAboutStage } from '@/components/sections/HeroAboutStage';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Education } from '@/components/sections/Education';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';
import {
  DEFAULT_GITHUB_USERNAME,
  FALLBACK_PROFILE,
  fetchGitHubPortfolioData,
  mergeProjectsWithRepos,
  type GitHubPortfolioPayload,
} from '@/services/githubApi';

export default function App(): JSX.Element {
  const [portfolioData, setPortfolioData] = useState<GitHubPortfolioPayload>(() => ({
    profile: FALLBACK_PROFILE,
    projects: mergeProjectsWithRepos([], DEFAULT_GITHUB_USERNAME),
    fromFallback: false,
    syncedAt: '',
  }));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleRefresh = useCallback(async () => {
    setIsLoading(true);
    const payload = await fetchGitHubPortfolioData(DEFAULT_GITHUB_USERNAME);
    setPortfolioData(payload);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    void fetchGitHubPortfolioData(DEFAULT_GITHUB_USERNAME).then((payload) => {
      if (!active) return;
      setPortfolioData(payload);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#050508] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Header />
      <main>
        <HeroAboutStage profile={portfolioData.profile} isLoadingProfile={isLoading} />
        <div className="relative z-10">
          <Projects
            profile={portfolioData.profile}
            projects={portfolioData.projects}
            isLoading={isLoading}
            fromFallback={portfolioData.fromFallback}
            errorMessage={portfolioData.errorMessage}
            syncedAt={portfolioData.syncedAt}
            onRefresh={() => void handleRefresh()}
          />
          <Skills />
          <Education />
          <Experience />
          <Contact />
        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
