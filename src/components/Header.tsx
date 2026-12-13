import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PERSONAL_INFO, type ThemeMode } from '../data/portfolioData';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sage-border dark:border-pine-border bg-sage-canvas/95 dark:bg-pine-canvas/95 backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:gap-8 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-semibold tracking-tight text-sage-ink dark:text-pine-ink whitespace-nowrap shrink-0 hover:text-sage-accent dark:hover:text-pine-accent transition-colors"
        >
          {PERSONAL_INFO.shortBrand}
        </a>

        {/* Zone 2: Predictable single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sage-secondary dark:text-pine-secondary hover:text-sage-accent dark:hover:text-pine-accent underline-offset-8 hover:underline decoration-1 whitespace-nowrap shrink-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary control — calm Light / Dark mode switch */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-sage-ink dark:text-pine-ink hover:bg-sage-tint dark:hover:bg-pine-tint whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-pine-accent" aria-hidden="true" />
                <span>
                  Light<span className="hidden sm:inline"> mode</span>
                </span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-sage-accent" aria-hidden="true" />
                <span>
                  Dark<span className="hidden sm:inline"> mode</span>
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface text-sage-ink dark:text-pine-ink hover:bg-sage-tint dark:hover:bg-pine-tint shrink-0 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Predictable mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface px-6 py-4"
        >
          <ul className="flex flex-col divide-y divide-sage-border/60 dark:divide-pine-border/60">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center justify-between text-base font-medium text-sage-ink dark:text-pine-ink hover:text-sage-accent dark:hover:text-pine-accent transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-sage-muted dark:text-pine-muted" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="#credentials"
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center justify-between text-base font-medium text-sage-ink dark:text-pine-ink hover:text-sage-accent dark:hover:text-pine-accent transition-colors"
              >
                <span>Education & Certifications</span>
                <span className="text-xs text-sage-muted dark:text-pine-muted" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
