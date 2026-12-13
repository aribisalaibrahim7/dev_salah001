import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem, ThemeMode } from './data/portfolioData';
import { resolveInitialTheme, toggleThemeMode } from './utils/portfolioUtils';

const THEME_STORAGE_KEY = 'aribisala-portfolio-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }
  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return resolveInitialTheme(stored, prefersDark);
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((current) => toggleThemeMode(current));
  };

  return (
    <div className="min-h-screen bg-sage-canvas dark:bg-pine-canvas text-sage-ink dark:text-pine-ink transition-colors duration-200">
      <a
        href="#main-content"
        className="skip-link rounded-lg bg-sage-accent dark:bg-pine-accent px-4 py-2 text-sm font-semibold text-white dark:text-[#0E1A13]"
      >
        Skip to main content
      </a>

      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <ProjectsSection onSelectProject={setActiveProject} />
        <ExperienceSection />
        <SkillsSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
