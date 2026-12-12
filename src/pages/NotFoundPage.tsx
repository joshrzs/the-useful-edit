import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSEO } from '../utils/seo';

export function NotFoundPage() {
  usePageSEO({
    title: 'Page Not Found',
    description: 'The page you requested could not be found on The Useful Edit.',
    canonicalPath: '/404',
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-28">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">404</p>
      <h1 className="font-editorial mt-2 text-4xl font-medium text-[#1B2440] sm:text-5xl">
        This page could not be found.
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#52596E]">
        The link may have moved or been mistyped. Explore our curated product discoveries or return
        to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#1B2440] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] hover:bg-[#F97316]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/products"
          className="inline-flex min-h-[44px] items-center rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:border-[#1B2440]"
        >
          Explore Products
        </Link>
      </div>
    </div>
  );
}
