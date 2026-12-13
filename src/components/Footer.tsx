import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sage-border dark:border-pine-border bg-sage-surface/60 dark:bg-pine-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="space-y-1 text-xs text-sage-muted dark:text-pine-muted">
          <p className="font-medium text-sage-ink dark:text-pine-ink">
            {PERSONAL_INFO.fullName} · {PERSONAL_INFO.title}
          </p>
          <p className="tabular-nums">
            © {year} · {PERSONAL_INFO.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-sage-secondary dark:text-pine-secondary">
          <a href="#projects" className="hover:text-sage-accent dark:hover:text-pine-accent transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-sage-accent dark:hover:text-pine-accent transition-colors">
            Experience
          </a>
          <a href="#credentials" className="hover:text-sage-accent dark:hover:text-pine-accent transition-colors">
            Certifications
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-sage-accent dark:text-pine-accent hover:underline underline-offset-4"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
