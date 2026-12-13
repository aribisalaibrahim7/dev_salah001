import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolioData';
import {
  buildMailtoUrl,
  countTotalSkills,
  filterProjects,
  filterSkillGroups,
  formatPlainMessage,
  hasValidationErrors,
  resolveInitialTheme,
  toggleThemeMode,
  validateContactForm,
} from './portfolioUtils';

test('resolveInitialTheme honors stored value over system preference', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(undefined, false), 'light');
  assert.equal(resolveInitialTheme('invalid', false), 'light');
});

test('toggleThemeMode alternates cleanly between light and dark', () => {
  assert.equal(toggleThemeMode('light'), 'dark');
  assert.equal(toggleThemeMode('dark'), 'light');
});

test('filterProjects returns matching projects by category', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 4);
  assert.equal(filterProjects(PROJECTS, 'EdTech').length, 2);
  assert.equal(filterProjects(PROJECTS, 'AI').length, 1);
  assert.equal(filterProjects(PROJECTS, 'AI')[0].id, 'passam');
  assert.equal(filterProjects(PROJECTS, 'Commerce')[0].id, 'naija-market');
  assert.equal(filterProjects(PROJECTS, 'SaaS')[0].id, 'workshop-energy');
});

test('filterSkillGroups filters correctly and counts total skills', () => {
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'All').length, 5);
  const frontendOnly = filterSkillGroups(SKILL_GROUPS, 'Frontend');
  assert.equal(frontendOnly.length, 1);
  assert.equal(frontendOnly[0].category, 'Frontend');
  assert.equal(countTotalSkills(frontendOnly), 6);
  assert.ok(countTotalSkills(SKILL_GROUPS) >= 20);
});

test('validateContactForm flags missing and invalid fields', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const invalidEmailErrors = validateContactForm({
    name: 'Amina',
    email: 'not-an-email',
    subject: 'Role inquiry',
    message: 'We would love to interview you for a full-stack role.',
  });
  assert.ok(invalidEmailErrors.email);
  assert.equal(invalidEmailErrors.name, undefined);

  const validErrors = validateContactForm({
    name: 'Amina',
    email: 'amina@example.com',
    subject: 'Junior Full-Stack Role',
    message: 'Hello Ibrahim, we saw PassAm and would like to talk.',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('buildMailtoUrl and formatPlainMessage encode values accurately', () => {
  const values = {
    name: 'David Okafor',
    email: 'david@company.com',
    subject: 'Frontend role & project chat',
    message: 'Let us connect next week about a remote position.',
  };

  const url = buildMailtoUrl('devsalah001@gmail.com', values);
  assert.ok(url.startsWith('mailto:devsalah001@gmail.com?subject='));
  assert.ok(url.includes('Frontend%20role%20%26%20project%20chat'));
  assert.ok(url.includes('david%40company.com'));

  const plain = formatPlainMessage(values);
  assert.ok(plain.includes('Subject: Frontend role & project chat'));
  assert.ok(plain.includes('David Okafor <david@company.com>'));
});
