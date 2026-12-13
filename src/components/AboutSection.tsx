import { PERSONAL_INFO, PROFESSIONAL_SUMMARY } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-sage-border dark:border-pine-border scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs text-sage-muted dark:text-pine-muted tabular-nums">
              01. Profile
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink"
            >
              About
            </h2>
            <p className="text-sm leading-relaxed text-sage-muted dark:text-pine-muted">
              Engineering dependable applications that simplify complex workflows for real businesses
              and learners.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-5 max-w-[66ch]">
              <p className="text-base leading-[1.75] text-sage-ink dark:text-pine-ink">
                {PROFESSIONAL_SUMMARY.overview}
              </p>
              <p className="text-base leading-[1.75] text-sage-secondary dark:text-pine-secondary">
                {PROFESSIONAL_SUMMARY.differentiator}
              </p>
            </div>

            {/* Three core specializations separated cleanly by hairlines */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold tracking-tight text-sage-ink dark:text-pine-ink">
                Core Specializations
              </h3>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 border-t border-sage-border dark:border-pine-border pt-6">
                {PROFESSIONAL_SUMMARY.specializations.map((spec) => (
                  <div key={spec.index} className="space-y-2.5">
                    <p className="font-mono text-xs text-sage-accent dark:text-pine-accent tabular-nums">
                      {spec.index}
                    </p>
                    <h4 className="text-base font-semibold text-sage-ink dark:text-pine-ink">
                      {spec.title}
                    </h4>
                    <p className="text-sm leading-[1.65] text-sage-secondary dark:text-pine-secondary">
                      {spec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strongest technical areas */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold tracking-tight text-sage-ink dark:text-pine-ink">
                Strongest Technical Areas
              </h3>
              <ul className="divide-y divide-sage-border dark:divide-pine-border border-y border-sage-border dark:border-pine-border">
                {PROFESSIONAL_SUMMARY.technicalStrengths.map((area) => (
                  <li
                    key={area.title}
                    className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-6"
                  >
                    <span className="text-sm font-semibold text-sage-ink dark:text-pine-ink md:col-span-5">
                      {area.title}
                    </span>
                    <span className="text-sm leading-[1.65] text-sage-secondary dark:text-pine-secondary md:col-span-7">
                      {area.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Preferences — quiet, scannable surface */}
            <div className="rounded-xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface p-6 lg:p-8 space-y-5">
              <h3 className="text-base font-semibold text-sage-ink dark:text-pine-ink">
                Career Preferences
              </h3>
              <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PERSONAL_INFO.careerPreferences.map((pref) => (
                  <div key={pref.label} className="space-y-1">
                    <dt className="text-xs text-sage-muted dark:text-pine-muted">{pref.label}</dt>
                    <dd className="text-sm font-medium text-sage-ink dark:text-pine-ink">
                      {pref.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
