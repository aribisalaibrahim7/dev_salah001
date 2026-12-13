import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioUtils';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'EdTech', 'Commerce', 'SaaS', 'AI'];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, selectedCategory),
    [selectedCategory],
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-sage-border dark:border-pine-border scroll-mt-16 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:px-8 lg:py-24 space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs text-sage-muted dark:text-pine-muted tabular-nums">
              02. Production Work
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink"
            >
              Selected Projects
            </h2>
            <p className="text-base leading-relaxed text-sage-secondary dark:text-pine-secondary">
              Four live systems spanning offline-first education, campus operations, multi-vendor
              payments, and workshop energy analytics. Select any project to read the full case
              study.
            </p>
          </div>

          {/* Interactive filter segmented control */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-sage-border dark:border-pine-border bg-sage-tint/70 dark:bg-pine-tint p-1 w-fit max-w-full"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-sage-surface dark:bg-pine-surface text-sage-accent dark:text-pine-accent shadow-xs'
                      : 'text-sage-secondary dark:text-pine-secondary hover:text-sage-ink dark:hover:text-pine-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p
          aria-live="polite"
          className="text-xs text-sage-muted dark:text-pine-muted tabular-nums"
        >
          Showing {visibleProjects.length} of {PROJECTS.length} projects
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </p>

        {/* Responsive 2-column calm project grid */}
        <div
          data-testid="projects-grid"
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              data-testid={`project-card-${project.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface transition-colors duration-200"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Read case study for ${project.title}`}
                className="block w-full overflow-hidden border-b border-sage-border dark:border-pine-border aspect-[4/3] cursor-pointer focus-visible:outline-offset-[-2px]"
              >
                <SafeImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between gap-6 p-6 lg:p-7">
                <div className="space-y-3">
                  {/* Quiet unboxed metadata — zero pills */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-sage-muted dark:text-pine-muted tabular-nums">
                    <span>{project.categories.join(' / ')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink">
                    {project.title}
                  </h3>

                  <p className="text-sm font-medium text-sage-secondary dark:text-pine-secondary">
                    {project.subtitle}
                  </p>

                  <p className="text-sm leading-[1.65] text-sage-muted dark:text-pine-muted">
                    {project.impact}
                  </p>

                  <p className="pt-1 text-xs leading-relaxed text-sage-muted dark:text-pine-muted">
                    {project.technologies.slice(0, 5).join(' · ')}
                    {project.technologies.length > 5
                      ? ` · +${project.technologies.length - 5} more`
                      : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sage-border/70 dark:border-pine-border/70 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center rounded-lg bg-sage-accent dark:bg-pine-accent px-4 py-2 text-xs font-semibold text-white dark:text-[#0E1A13] hover:bg-sage-accent-hover dark:hover:bg-pine-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    View case study
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-sage-accent dark:text-pine-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
