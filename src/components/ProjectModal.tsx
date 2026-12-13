import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousActive = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousActive?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0D1611]/70 p-4 sm:p-6 lg:p-10 backdrop-blur-[2px]"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface text-sage-ink dark:text-pine-ink shadow-xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-sage-border dark:border-pine-border bg-sage-surface/95 dark:bg-pine-surface/95 px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            <p className="text-xs text-sage-muted dark:text-pine-muted tabular-nums">
              {project.categories.join(' / ')} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="truncate font-display text-xl font-semibold tracking-tight"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} case study`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sage-border dark:border-pine-border bg-sage-canvas dark:bg-pine-canvas text-sage-ink dark:text-pine-ink hover:bg-sage-tint dark:hover:bg-pine-tint transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-8 p-6 lg:p-8">
          <div className="overflow-hidden rounded-xl border border-sage-border dark:border-pine-border aspect-[16/10]">
            <SafeImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sage-border dark:border-pine-border pb-6">
            <div>
              <p className="text-xs text-sage-muted dark:text-pine-muted">Role</p>
              <p className="text-sm font-semibold">{project.role}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sage-accent dark:bg-pine-accent px-4 py-2 text-xs font-semibold text-white dark:text-[#0E1A13] hover:bg-sage-accent-hover dark:hover:bg-pine-accent-hover transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open live demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-sage-border dark:border-pine-border bg-sage-canvas dark:bg-pine-canvas px-4 py-2 text-xs font-semibold text-sage-ink dark:text-pine-ink hover:bg-sage-tint dark:hover:bg-pine-tint transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-sage-ink dark:text-pine-ink">
                Problem
              </h3>
              <p className="text-sm leading-[1.7] text-sage-secondary dark:text-pine-secondary">
                {project.problem}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-sage-ink dark:text-pine-ink">
                Measurable Impact
              </h3>
              <p className="text-sm leading-[1.7] text-sage-secondary dark:text-pine-secondary">
                {project.impact}
              </p>
            </div>
          </div>

          <div className="space-y-2 border-t border-sage-border dark:border-pine-border pt-6">
            <h3 className="text-sm font-semibold text-sage-ink dark:text-pine-ink">
              My Contribution
            </h3>
            <p className="text-sm leading-[1.75] text-sage-secondary dark:text-pine-secondary">
              {project.contribution}
            </p>
          </div>

          <div className="rounded-xl border border-sage-border dark:border-pine-border bg-sage-canvas dark:bg-pine-canvas p-5 space-y-2">
            <h3 className="text-sm font-semibold text-sage-accent dark:text-pine-accent">
              Key Technical Challenge Solved
            </h3>
            <p className="text-sm leading-[1.7] text-sage-secondary dark:text-pine-secondary">
              {project.technicalChallenge}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-sage-ink dark:text-pine-ink">
              Main Features
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="text-sm leading-relaxed text-sage-secondary dark:text-pine-secondary flex items-start gap-2.5"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-sage-accent dark:bg-pine-accent shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 border-t border-sage-border dark:border-pine-border pt-6">
            <h3 className="text-sm font-semibold text-sage-ink dark:text-pine-ink">
              Technologies Used
            </h3>
            <p className="text-sm leading-relaxed text-sage-muted dark:text-pine-muted">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
