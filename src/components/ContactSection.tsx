import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  buildMailtoUrl,
  formatPlainMessage,
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioUtils';

type CopiedTarget = 'email' | 'phone' | 'draft' | null;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<{
    mailtoUrl: string;
    plainText: string;
  } | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<CopiedTarget>(null);

  const handleCopy = async (text: string, target: Exclude<CopiedTarget, null>) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((prev) => (prev === target ? null : prev));
      }, 2000);
    } catch {
      setCopiedTarget(null);
    }
  };

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedDraft) {
      setSubmittedDraft(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      setSubmittedDraft(null);
      return;
    }

    setSubmittedDraft({
      mailtoUrl: buildMailtoUrl(PERSONAL_INFO.email, values),
      plainText: formatPlainMessage(values),
    });
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedDraft(null);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: clear direct contact links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs text-sage-muted dark:text-pine-muted tabular-nums">
                06. Connect
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl font-semibold tracking-tight text-sage-ink dark:text-pine-ink"
              >
                Contact
              </h2>
              <p className="text-base leading-relaxed text-sage-secondary dark:text-pine-secondary">
                Available for Frontend and Full-Stack roles (Intern or Junior), remote or hybrid,
                across Nigerian and international teams.
              </p>
            </div>

            <dl className="divide-y divide-sage-border dark:divide-pine-border border-y border-sage-border dark:border-pine-border">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0 space-y-0.5">
                  <dt className="text-xs text-sage-muted dark:text-pine-muted">Email</dt>
                  <dd className="truncate text-sm font-medium text-sage-ink dark:text-pine-ink">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="hover:text-sage-accent dark:hover:text-pine-accent transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface px-3 py-1.5 text-xs font-medium text-sage-ink dark:text-pine-ink hover:bg-sage-tint dark:hover:bg-pine-tint shrink-0 transition-colors cursor-pointer"
                >
                  {copiedTarget === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage-accent dark:text-pine-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div className="space-y-0.5">
                  <dt className="text-xs text-sage-muted dark:text-pine-muted">Phone</dt>
                  <dd className="font-mono text-sm font-medium text-sage-ink dark:text-pine-ink tabular-nums">
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="hover:text-sage-accent dark:hover:text-pine-accent transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface px-3 py-1.5 text-xs font-medium text-sage-ink dark:text-pine-ink hover:bg-sage-tint dark:hover:bg-pine-tint shrink-0 transition-colors cursor-pointer"
                >
                  {copiedTarget === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage-accent dark:text-pine-accent" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 space-y-0.5">
                <dt className="text-xs text-sage-muted dark:text-pine-muted">Location</dt>
                <dd className="text-sm font-medium text-sage-ink dark:text-pine-ink">
                  {PERSONAL_INFO.location}
                </dd>
              </div>

              <div className="py-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sage-accent dark:text-pine-accent hover:underline underline-offset-4"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sage-accent dark:text-pine-accent hover:underline underline-offset-4"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sage-accent dark:text-pine-accent hover:underline underline-offset-4"
                >
                  <span>{PERSONAL_INFO.portfolioDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </dl>
          </div>

          {/* Right column: calm validated email-draft composer */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface p-6 lg:p-8 space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-sage-ink dark:text-pine-ink">
                  Send a message
                </h3>
                <p className="text-sm text-sage-muted dark:text-pine-muted">
                  Prepares a ready-to-send email draft addressed to {PERSONAL_INFO.email}.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-sage-ink dark:text-pine-ink"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Amina Bello"
                      className="w-full min-h-[44px] rounded-lg border border-sage-border dark:border-pine-border bg-sage-canvas dark:bg-pine-canvas px-3.5 py-2.5 text-sm text-sage-ink dark:text-pine-ink placeholder:text-sage-muted/70 dark:placeholder:text-pine-muted/70"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs font-medium text-red-700 dark:text-red-300"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-sage-ink dark:text-pine-ink"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className="w-full min-h-[44px] rounded-lg border border-sage-border dark:border-pine-border bg-sage-canvas dark:bg-pine-canvas px-3.5 py-2.5 text-sm text-sage-ink dark:text-pine-ink placeholder:text-sage-muted/70 dark:placeholder:text-pine-muted/70"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="text-xs font-medium text-red-700 dark:text-red-300"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-sage-ink dark:text-pine-ink"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Junior Full-Stack Developer Opportunity"
                    className="w-full min-h-[44px] rounded-lg border border-sage-border dark:border-pine-border bg-sage-canvas dark:bg-pine-canvas px-3.5 py-2.5 text-sm text-sage-ink dark:text-pine-ink placeholder:text-sage-muted/70 dark:placeholder:text-pine-muted/70"
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="text-xs font-medium text-red-700 dark:text-red-300"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-sage-ink dark:text-pine-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share a short overview of the role, project, or timeline."
                    className="w-full rounded-lg border border-sage-border dark:border-pine-border bg-sage-canvas dark:bg-pine-canvas px-3.5 py-2.5 text-sm leading-relaxed text-sage-ink dark:text-pine-ink placeholder:text-sage-muted/70 dark:placeholder:text-pine-muted/70 resize-y"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="text-xs font-medium text-red-700 dark:text-red-300"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sage-accent dark:bg-pine-accent px-6 py-2.5 text-sm font-semibold text-white dark:text-[#0E1A13] hover:bg-sage-accent-hover dark:hover:bg-pine-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare email draft</span>
                  </button>

                  {(values.name || values.email || values.subject || values.message) && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-sage-border dark:border-pine-border px-4 py-2.5 text-sm font-medium text-sage-secondary dark:text-pine-secondary hover:bg-sage-tint dark:hover:bg-pine-tint transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Clear form
                    </button>
                  )}
                </div>
              </form>

              {submittedDraft && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-sage-accent/40 dark:border-pine-accent/40 bg-sage-soft/60 dark:bg-pine-soft/70 p-5 space-y-4"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-sage-ink dark:text-pine-ink">
                      Email draft ready
                    </p>
                    <p className="text-xs leading-relaxed text-sage-secondary dark:text-pine-secondary">
                      Your message has not been sent automatically. Open it in your email app or copy
                      the formatted text below.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedDraft.mailtoUrl}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sage-accent dark:bg-pine-accent px-4 py-2 text-xs font-semibold text-white dark:text-[#0E1A13] hover:bg-sage-accent-hover dark:hover:bg-pine-accent-hover transition-colors whitespace-nowrap"
                    >
                      <span>Open email app</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(submittedDraft.plainText, 'draft')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-sage-border dark:border-pine-border bg-sage-surface dark:bg-pine-surface px-4 py-2 text-xs font-semibold text-sage-ink dark:text-pine-ink hover:bg-sage-tint dark:hover:bg-pine-tint transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedTarget === 'draft' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-sage-accent dark:text-pine-accent" aria-hidden="true" />
                          <span>Draft copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy message text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
