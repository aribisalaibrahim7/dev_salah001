import type {
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillGroup,
  ThemeMode,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function resolveInitialTheme(
  stored: string | null | undefined,
  prefersDark: boolean,
): ThemeMode {
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return prefersDark ? 'dark' : 'light';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.categories.includes(category));
}

export function filterSkillGroups(
  groups: SkillGroup[],
  category: SkillCategory,
): SkillGroup[] {
  if (category === 'All') {
    return groups;
  }
  return groups.filter((group) => group.category === category);
}

export function countTotalSkills(groups: SkillGroup[]): number {
  return groups.reduce((sum, group) => sum + group.items.length, 0);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject line.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a brief message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildMailtoUrl(
  recipientEmail: string,
  values: ContactFormValues,
): string {
  const subject = encodeURIComponent(values.subject.trim());
  const bodyText = `Hi Aribisala,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n(${values.email.trim()})`;
  const body = encodeURIComponent(bodyText);
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function formatPlainMessage(values: ContactFormValues): string {
  return `Subject: ${values.subject.trim()}\nFrom: ${values.name.trim()} <${values.email.trim()}>\n\n${values.message.trim()}`;
}
