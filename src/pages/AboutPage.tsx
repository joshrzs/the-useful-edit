import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NewsletterSection } from '../components/NewsletterSection';
import { usePageSEO } from '../utils/seo';

export function AboutPage() {
  usePageSEO({
    title: 'About The Useful Edit',
    description:
      'Learn about The Useful Edit—an editorial product discovery publication helping modern working women find practical, attractive essentials for everyday life.',
    canonicalPath: '/about',
  });

  return (
    <>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'About' },
          ]}
        />

        <header className="border-b border-[#D1D0CA] pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F97316]">
            About the Publication
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-[#1B2440] sm:text-5xl">
            Good finds for her everyday life.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#52596E]">
            The Useful Edit is a curated lifestyle discovery publication created for modern working
            women looking for practical, attractive, and dependable products that make everyday
            routines easier, calmer, and better organized.
          </p>
        </header>

        <div className="editorial-prose mt-8">
          <h2>Why The Useful Edit Exists</h2>
          <p>
            Shopping online often means sorting through endless sponsored lists, cluttered grids,
            and hyperbolic claims. The Useful Edit takes a quieter editorial approach: organizing
            useful everyday finds into clear categories with straightforward context on what makes
            an item worth considering—and what to check before buying.
          </p>
          <p>
            Rather than overwhelming readers with hundreds of interchangeable options, our edit
            focuses on four everyday pillars that matter to working women aged 22–40:
          </p>
        </div>

        <div className="my-8 grid gap-4 sm:grid-cols-2">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/${category.slug}`}
              className="group rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-5 transition-colors hover:border-[#1B2440]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F97316]">
                {category.eyebrow}
              </p>
              <h2 className="font-editorial mt-1 text-2xl font-medium text-[#1B2440] group-hover:text-[#F97316]">
                {category.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52596E]">
                {category.description}
              </p>
            </Link>
          ))}
        </div>

        <section
          aria-labelledby="editorial-standards-heading"
          className="mt-10 rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8"
        >
          <h2
            id="editorial-standards-heading"
            className="font-editorial text-2xl font-medium text-[#1B2440]"
          >
            Our Editorial &amp; Transparency Standards
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2B334D]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
              <span>
                <strong>Curation over hype:</strong> Discoveries are framed around everyday utility,
                ergonomics, proportions, and cohesive styling rather than urgency tactics or fake
                discounts.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
              <span>
                <strong>Honest product framing:</strong> Sample entries on this site do not invent
                specifications, prices, ratings, customer reviews, or personal hands-on testing
                claims.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
              <span>
                <strong>Clear affiliate transparency:</strong> Where affiliate links are enabled,
                disclosures remain visible and plainspoken. Read our full{' '}
                <Link
                  to="/affiliate-disclosure"
                  className="font-medium text-[#1B2440] underline underline-offset-4 hover:text-[#F97316]"
                >
                  Affiliate Disclosure
                </Link>
                .
              </span>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#1B2440] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] hover:bg-[#F97316]"
            >
              <span>Explore Product Discoveries</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[42px] items-center rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:border-[#1B2440]"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </div>

      <NewsletterSection />
    </>
  );
}
