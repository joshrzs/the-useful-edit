import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageSEO } from '../utils/seo';

export function AffiliateDisclosurePage() {
  usePageSEO({
    title: 'Affiliate Disclosure',
    description:
      'Affiliate disclosure for The Useful Edit, including Amazon Associates disclosure and how product links are handled.',
    canonicalPath: '/affiliate-disclosure',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Affiliate Disclosure' },
        ]}
      />

      <header className="border-b border-[#D1D0CA] pb-8">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F97316]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Reader Transparency
        </p>
        <h1 className="font-editorial mt-2 text-4xl font-medium text-[#1B2440] sm:text-5xl">
          Affiliate Disclosure
        </h1>
      </header>

      <div className="mt-8 rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
          Amazon Associates Statement
        </p>
        <p className="font-editorial mt-2 text-2xl font-medium leading-snug text-[#1B2440]">
          As an Amazon Associate I earn from qualifying purchases.
        </p>
      </div>

      <div className="editorial-prose mt-8">
        <h2>How Affiliate Links Work on The Useful Edit</h2>
        <p>
          Some product links featured across The Useful Edit—including in product discovery pages,
          articles, and buying guides—may be affiliate links. When a reader clicks an approved
          affiliate link and makes a qualifying purchase from a partner retailer, The Useful Edit
          may earn a small commission at no additional cost to the reader.
        </p>

        <h2>Editorial Independence &amp; Honest Presentation</h2>
        <p>
          Product ideas are selected to fit the publication&rsquo;s editorial focus on practical,
          attractive, and useful essentials for modern everyday life. Commissions never change the
          retail price you pay, and readers are always encouraged to review current retailer
          specifications, sizing, ingredients, and return policies directly on the merchant page
          before purchasing.
        </p>

        <h2>Current Placeholder Configuration</h2>
        <p>
          During pre-launch development, product listings on The Useful Edit use clearly labeled
          affiliate destination placeholders rather than active tracking URLs. Approved Amazon
          Associates links can be configured centrally in the product catalog data prior to
          publishing.
        </p>

        <p>
          If you have any questions regarding this disclosure, please reach out via our{' '}
          <Link
            to="/contact"
            className="font-medium text-[#1B2440] underline underline-offset-4 hover:text-[#F97316]"
          >
            Contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
