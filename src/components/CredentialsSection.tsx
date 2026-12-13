import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-sage-border dark:border-pine-border scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs text-sage-muted dark:text-pine-muted tabular-nums">
            05. Foundations
          </p>
          <h2
            id="credentials-heading"
            className="font-display text-3xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink"
          >
            Education & Certifications
          </h2>
          <p className="text-base leading-relaxed text-sage-secondary dark:text-pine-secondary">
            Formal engineering training alongside verified specializations in modern front-end and
            full-stack web development.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Certifications given primary visual weight */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-sage-ink dark:text-pine-ink">
              <Award className="h-4 w-4 text-sage-accent dark:text-pine-accent" aria-hidden="true" />
              <span>Professional Certifications</span>
            </h3>

            <div className="grid grid-cols-1 gap-6">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.id}
                  className="rounded-2xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface p-6 lg:p-7 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sage-muted dark:text-pine-muted tabular-nums">
                    <span>
                      {cert.issuer} · {cert.platform}
                    </span>
                    <span className="font-mono font-medium text-sage-accent dark:text-pine-accent">
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="font-display text-xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink">
                    {cert.title}
                  </h4>

                  <p className="text-sm leading-[1.65] text-sage-secondary dark:text-pine-secondary">
                    {cert.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-sage-ink dark:text-pine-ink">
              <GraduationCap
                className="h-4 w-4 text-sage-accent dark:text-pine-accent"
                aria-hidden="true"
              />
              <span>Formal Education</span>
            </h3>

            <article className="rounded-2xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface p-6 lg:p-7 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs text-sage-muted dark:text-pine-muted tabular-nums">
                <span>{EDUCATION.location}</span>
                <span className="font-mono font-medium text-sage-accent dark:text-pine-accent">
                  {EDUCATION.graduationYear}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="font-display text-xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink">
                  {EDUCATION.institution}
                </h4>
                <p className="text-sm font-medium text-sage-secondary dark:text-pine-secondary">
                  {EDUCATION.degree} in {EDUCATION.course}
                </p>
              </div>

              <p className="text-sm leading-[1.65] text-sage-muted dark:text-pine-muted border-t border-sage-border/70 dark:border-pine-border/70 pt-4">
                Combining mechanical, electronic, and software systems thinking—a practical
                foundation for building reliable tools like the Workshop Energy Cost Estimator and
                offline-first applications.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
