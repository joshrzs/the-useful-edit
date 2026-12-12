import { FormEvent, useState } from 'react';
import { CheckCircle2, Info, Mail } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageSEO } from '../utils/seo';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  usePageSEO({
    title: 'Contact',
    description:
      'Get in touch with The Useful Edit regarding editorial suggestions, affiliate disclosure questions, or site feedback.',
    canonicalPath: '/contact',
  });

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  function validate(formValues: ContactFormValues): ContactFormErrors {
    const nextErrors: ContactFormErrors = {};

    if (!formValues.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (formValues.name.trim().length < 2) {
      nextErrors.name = 'Name should be at least 2 characters.';
    }

    if (!formValues.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formValues.subject.trim()) {
      nextErrors.subject = 'Please add a subject line.';
    }

    if (!formValues.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    } else if (formValues.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters long.';
    }

    return nextErrors;
  }

  function handleChange(field: keyof ContactFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
      />

      <header className="border-b border-[#D1D0CA] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F97316]">
          Get in Touch
        </p>
        <h1 className="font-editorial mt-2 text-4xl font-medium text-[#1B2440] sm:text-5xl">
          Contact The Useful Edit
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#52596E]">
          Have a question about an editorial guide, product category suggestion, or partnership
          inquiry? Use the form below to compose a note.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {submittedData ? (
            <div
              role="status"
              className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]" aria-hidden="true" />
                <div>
                  <h2 className="font-editorial text-2xl font-medium text-[#1B2440]">
                    Form Validated (Preview Mode)
                  </h2>
                  <p className="mt-2 flex items-start gap-2 rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] p-3 text-xs leading-relaxed text-[#2B334D]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#52596E]" aria-hidden="true" />
                    <span>
                      <strong>No message was sent:</strong> This static front-end build validates
                      form inputs locally, and backend email/form delivery integration is still
                      required before submissions are transmitted or stored.
                    </span>
                  </p>

                  <dl className="mt-5 space-y-2 border-t border-[#D1D0CA] pt-4 text-sm">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#52596E]">
                        Name
                      </dt>
                      <dd className="text-[#1B2440]">{submittedData.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#52596E]">
                        Email
                      </dt>
                      <dd className="text-[#1B2440]">{submittedData.email}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#52596E]">
                        Subject
                      </dt>
                      <dd className="text-[#1B2440]">{submittedData.subject}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#52596E]">
                        Message
                      </dt>
                      <dd className="whitespace-pre-wrap text-[#2B334D]">{submittedData.message}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="min-h-[42px] rounded-sm border border-[#1B2440] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440] hover:bg-[#1B2440] hover:text-[#FFFDF8]"
                    >
                      Edit Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setValues(INITIAL_VALUES);
                      }}
                      className="min-h-[42px] rounded-sm border border-[#D1D0CA] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#52596E] hover:border-[#1B2440] hover:text-[#1B2440]"
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8"
            >
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440]">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3.5 py-2.5 text-sm text-[#1B2440] placeholder:text-[#8A8C88] focus:border-[#1B2440] focus:bg-[#FFFDF8] focus:outline-none"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440]">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@example.com"
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3.5 py-2.5 text-sm text-[#1B2440] placeholder:text-[#8A8C88] focus:border-[#1B2440] focus:bg-[#FFFDF8] focus:outline-none"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Editorial topic, product suggestion, or question"
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3.5 py-2.5 text-sm text-[#1B2440] placeholder:text-[#8A8C88] focus:border-[#1B2440] focus:bg-[#FFFDF8] focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3.5 py-2.5 text-sm text-[#1B2440] placeholder:text-[#8A8C88] focus:border-[#1B2440] focus:bg-[#FFFDF8] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#1B2440] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFDF8] transition-colors hover:bg-[#F97316] sm:w-auto"
              >
                Submit Message
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.13em] text-[#F97316]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Form Integration Status
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-medium text-[#1B2440]">
              Static Front-End Preview
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52596E]">
              This contact form performs full client-side validation. Before going live, connect it
              to your preferred backend endpoint or form service (such as Formspree, Netlify Forms,
              or a custom API route) so reader messages are delivered reliably.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
