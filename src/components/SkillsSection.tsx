import { useMemo, useState } from 'react';
import { SKILL_GROUPS, type SkillCategory } from '../data/portfolioData';
import { countTotalSkills, filterSkillGroups } from '../utils/portfolioUtils';

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Tools & Deployment',
  'Other',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const visibleGroups = useMemo(
    () => filterSkillGroups(SKILL_GROUPS, selectedCategory),
    [selectedCategory],
  );

  const visibleSkillCount = useMemo(
    () => countTotalSkills(visibleGroups),
    [visibleGroups],
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-sage-border dark:border-pine-border scroll-mt-16 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:px-8 lg:py-24 space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs text-sage-muted dark:text-pine-muted tabular-nums">
              04. Stack & Confidence
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink"
            >
              Technical Skills
            </h2>
            <p className="text-base leading-relaxed text-sage-secondary dark:text-pine-secondary">
              Technologies used in real shipped projects, labeled plainly by current comfort level:
              Strong, Proficient, or Working.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-sage-border dark:border-pine-border bg-sage-tint/70 dark:bg-pine-tint p-1 w-fit max-w-full"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
          Showing {visibleSkillCount} technologies across {visibleGroups.length}{' '}
          {visibleGroups.length === 1 ? 'category' : 'categories'}
        </p>

        <div className="space-y-10">
          {visibleGroups.map((group) => (
            <div
              key={group.category}
              data-testid={`skill-group-${group.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              className="rounded-2xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface overflow-hidden"
            >
              <div className="flex flex-col gap-1 border-b border-sage-border dark:border-pine-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-base font-semibold text-sage-ink dark:text-pine-ink">
                  {group.category}
                </h3>
                <p className="text-xs text-sage-muted dark:text-pine-muted">{group.summary}</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] text-left border-collapse">
                  <thead>
                    <tr className="border-b border-sage-border/70 dark:border-pine-border/70 text-xs font-medium text-sage-muted dark:text-pine-muted">
                      <th scope="col" className="px-6 py-3 w-[30%]">
                        Technology
                      </th>
                      <th scope="col" className="px-6 py-3 w-[18%]">
                        Confidence
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Practical use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-border/60 dark:divide-pine-border/60">
                    {group.items.map((skill) => (
                      <tr key={skill.name} className="text-sm">
                        <td className="px-6 py-3.5 font-semibold text-sage-ink dark:text-pine-ink whitespace-nowrap">
                          {skill.name}
                        </td>
                        <td className="px-6 py-3.5 whitespace-nowrap">
                          <span
                            className={`text-xs font-semibold ${
                              skill.level === 'Strong'
                                ? 'text-sage-accent dark:text-pine-accent'
                                : skill.level === 'Proficient'
                                  ? 'text-sage-secondary dark:text-pine-secondary'
                                  : 'text-sage-muted dark:text-pine-muted'
                            }`}
                          >
                            {skill.level}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 text-sage-secondary dark:text-pine-secondary">
                          {skill.context}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
