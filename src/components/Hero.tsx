import { ArrowDownRight } from 'lucide-react';
import { KEY_METRICS, PERSONAL_INFO } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-sage-border dark:border-pine-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-20">
        {/* Split-screen hero with equal-height visual */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-6">
              <p className="text-sm font-medium text-sage-muted dark:text-pine-muted">
                <span>{PERSONAL_INFO.title}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.location}</span>
              </p>

              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-sage-ink dark:text-pine-ink"
              >
                Calm, resilient software built for real-world users.
              </h1>

              <p className="max-w-[58ch] text-base leading-[1.7] text-sage-secondary dark:text-pine-secondary">
                I am {PERSONAL_INFO.fullName}, a full-stack developer with 5 years of hands-on
                experience taking EdTech platforms, scalable business systems, and payment-enabled
                AI applications from architecture to reliable production.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sage-accent dark:bg-pine-accent px-6 py-2.5 text-sm font-semibold text-white dark:text-[#0E1A13] hover:bg-sage-accent-hover dark:hover:bg-pine-accent-hover transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View selected projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface px-6 py-2.5 text-sm font-semibold text-sage-ink dark:text-pine-ink hover:bg-sage-tint dark:hover:bg-pine-tint transition-colors whitespace-nowrap shrink-0"
                >
                  Get in touch
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-sage-muted dark:text-pine-muted">
                <span>Open to Intern / Junior roles</span>
                <span aria-hidden="true">·</span>
                <span>Remote or Hybrid</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <a
                  href="#credentials"
                  className="underline underline-offset-4 hover:text-sage-accent dark:hover:text-pine-accent transition-colors basis-full sm:basis-auto"
                >
                  Meta & MERN Certified
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface h-full min-h-[280px] aspect-[4/3] lg:aspect-auto">
              <SafeImage
                src={PERSONAL_INFO.heroImage}
                alt={PERSONAL_INFO.heroImageAlt}
                fallbackTitle="Aribisala Ibrahim — Quiet Workspace"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column key metrics row below the hero split */}
        <div
          aria-label="Key milestones"
          className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-sage-border dark:border-pine-border pt-8 lg:mt-16 lg:grid-cols-4"
        >
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono text-2xl font-medium tracking-tight text-sage-accent dark:text-pine-accent tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm leading-snug text-sage-secondary dark:text-pine-secondary">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
