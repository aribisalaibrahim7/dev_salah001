import { EXPERIENCE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-sage-border dark:border-pine-border scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs text-sage-muted dark:text-pine-muted tabular-nums">
              03. Track Record
            </p>
            <h2
              id="experience-heading"
              className="font-display text-3xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink"
            >
              Work Experience
            </h2>
            <p className="text-sm leading-relaxed text-sage-muted dark:text-pine-muted">
              Five years building products as a founder, remote contract frontend engineer, and
              independent full-stack developer.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-sage-border dark:divide-pine-border border-t border-sage-border dark:border-pine-border">
            {EXPERIENCE.map((item) => (
              <article key={item.id} className="py-10 first:pt-8 last:pb-0 space-y-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink">
                      {item.organization}
                    </h3>
                    <p className="text-sm font-medium text-sage-accent dark:text-pine-accent">
                      {item.role}
                      <span className="mx-2 text-sage-muted dark:text-pine-muted" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-sage-muted dark:text-pine-muted font-normal">
                        {item.arrangement}
                      </span>
                    </p>
                  </div>

                  <p className="font-mono text-xs text-sage-muted dark:text-pine-muted tabular-nums shrink-0">
                    {item.period}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-semibold tracking-wide text-sage-muted dark:text-pine-muted">
                    Key responsibilities
                  </h4>
                  <ul className="space-y-2 text-sm leading-[1.7] text-sage-secondary dark:text-pine-secondary">
                    {item.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-3">
                        <span className="text-sage-accent dark:text-pine-accent shrink-0" aria-hidden="true">
                          —
                        </span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 rounded-xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface p-5">
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-semibold tracking-wide text-sage-muted dark:text-pine-muted">
                      Systems & projects
                    </h4>
                    <div className="space-y-3">
                      {item.projectsWorkedOn.map((proj) => (
                        <div key={proj.name} className="space-y-0.5">
                          <p className="text-sm font-semibold text-sage-ink dark:text-pine-ink">
                            {proj.name}
                          </p>
                          <p className="text-xs leading-relaxed text-sage-secondary dark:text-pine-secondary">
                            {proj.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-semibold tracking-wide text-sage-muted dark:text-pine-muted">
                      Key achievements
                    </h4>
                    <ul className="space-y-2 text-xs leading-relaxed text-sage-secondary dark:text-pine-secondary">
                      {item.achievements.map((ach) => (
                        <li key={ach} className="flex items-start gap-2">
                          <span className="text-sage-accent dark:text-pine-accent shrink-0" aria-hidden="true">
                            ·
                          </span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
