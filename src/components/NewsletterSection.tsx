import { FormEvent, useState } from 'react';
import { CheckCircle2, Info, Mail } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address (for example, name@example.com).');
      return;
    }

    setError(null);
    setSubmittedEmail(trimmed);
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-[#D1D0CA] bg-[#FFFDF8] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                The Sunday Note
              </p>
              <h2
                id="newsletter-heading"
                className="font-editorial text-2xl font-medium leading-tight text-[#1B2440] sm:text-3xl"
              >
                Practical finds, delivered lightly.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52596E]">
                One concise weekly note highlighting new buying guides, desk setups, and everyday
                essentials worth bookmarking.
              </p>
            </div>

            <div className="md:col-span-6">
              {submittedEmail ? (
                <div
                  role="status"
                  className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-4 text-sm text-[#1B2440]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                    <div>
                      <p className="font-medium">
                        Email validated: <span className="underline">{submittedEmail}</span>
                      </p>
                      <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-[#52596E]">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#52596E]" aria-hidden="true" />
                        <span>
                          Front-end preview only: no subscription was saved because a newsletter
                          backend or email provider has not been connected yet.
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedEmail(null);
                          setEmail('');
                        }}
                        className="mt-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440] underline underline-offset-4 hover:text-[#F97316]"
                      >
                        Reset form
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'newsletter-error' : 'newsletter-note'}
                      className="min-h-[44px] flex-1 rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] px-3.5 py-2.5 text-sm text-[#1B2440] placeholder:text-[#8A8C88] focus:border-[#1B2440] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] shrink-0 rounded-sm bg-[#1B2440] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] transition-colors hover:bg-[#F97316]"
                    >
                      Subscribe
                    </button>
                  </div>
                  {error ? (
                    <p id="newsletter-error" role="alert" className="text-xs font-medium text-[#B91C1C]">
                      {error}
                    </p>
                  ) : (
                    <p id="newsletter-note" className="text-xs text-[#52596E]">
                      Front-end validation preview — backend mailing list integration is required before
                      live sign-ups are stored.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
