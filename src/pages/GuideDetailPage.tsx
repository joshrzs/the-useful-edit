import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Compass } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { BUYING_GUIDES, getGuideBySlug } from '../data/guides';
import { PRODUCTS } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GuideCard } from '../components/GuideCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { usePageSEO } from '../utils/seo';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = getGuideBySlug(slug);

  usePageSEO({
    title: guide ? guide.title : 'Buying Guide Not Found',
    description: guide
      ? guide.subtitle
      : 'The requested buying guide could not be found on The Useful Edit.',
    canonicalPath: guide ? `/guides/${guide.slug}` : '/guides',
    ogType: guide ? 'article' : 'website',
    ogImage: guide?.image,
  });

  if (!guide) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-editorial text-4xl font-medium text-[#1B2440]">
          Buying guide not found
        </h1>
        <p className="mt-3 text-sm text-[#52596E]">
          Explore all editorial buying guides in our archive.
        </p>
        <Link
          to="/guides"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#1B2440] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] hover:bg-[#F97316]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Buying Guides</span>
        </Link>
      </div>
    );
  }

  const category = CATEGORY_MAP[guide.category];
  const otherGuides = BUYING_GUIDES.filter((g) => g.id !== guide.id).slice(0, 2);

  return (
    <>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Buying Guides', to: '/guides' },
            { label: guide.title },
          ]}
        />

        <header className="grid items-center gap-8 border-b border-[#D1D0CA] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em]">
              <span className="inline-flex items-center gap-1.5 text-[#F97316]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Buying Guide
              </span>
              <span className="text-[#D1D0CA]" aria-hidden="true">•</span>
              <Link to={`/${category.slug}`} className="text-[#52596E] hover:text-[#1B2440]">
                {category.name}
              </Link>
              <span className="text-[#D1D0CA]" aria-hidden="true">•</span>
              <span className="text-[#52596E]">{guide.readTime}</span>
            </div>

            <h1 className="font-editorial mt-3 text-3xl font-medium leading-tight text-[#1B2440] sm:text-4xl lg:text-[44px]">
              {guide.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#52596E]">
              {guide.intro}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#EFECE4]">
              <img
                src={guide.image}
                alt={guide.imageAlt}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Selection Criteria */}
        <section aria-labelledby="criteria-heading" className="py-10">
          <h2 id="criteria-heading" className="font-editorial text-3xl font-medium text-[#1B2440]">
            What to Look For
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {guide.selectionCriteria.map((criterion, index) => (
              <div
                key={criterion.title}
                className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                  0{index + 1}
                </span>
                <h3 className="font-editorial mt-2 text-xl font-medium text-[#1B2440]">
                  {criterion.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52596E]">
                  {criterion.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Curated Finds Worth Exploring */}
        <section aria-labelledby="curated-picks-heading" className="border-t border-[#D1D0CA] py-10">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2
                id="curated-picks-heading"
                className="font-editorial text-3xl font-medium text-[#1B2440]"
              >
                Curated Finds Worth Exploring
              </h2>
              <p className="mt-1 text-sm text-[#52596E]">
                Sample discovery picks aligned with the criteria above.
              </p>
            </div>
            <p className="text-xs text-[#52596E]">
              As an Amazon Associate I earn from qualifying purchases.
            </p>
          </div>

          <div className="space-y-5">
            {guide.curatedPicks.map((pick) => {
              const product = PRODUCTS.find((p) => p.slug === pick.productSlug);
              if (!product) return null;

              return (
                <article
                  key={product.id}
                  className="grid overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] md:grid-cols-12"
                >
                  <Link
                    to={`/products/${product.slug}`}
                    className="block overflow-hidden border-b border-[#D1D0CA] bg-[#EFECE4] md:col-span-4 md:border-r md:border-b-0"
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-full min-h-[200px] w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-col justify-between p-6 md:col-span-8">
                    <div>
                      <span className="inline-block rounded-sm bg-[#F5F4EF] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F97316]">
                        {pick.bestForLabel}
                      </span>
                      <h3 className="font-editorial mt-2.5 text-2xl font-medium text-[#1B2440]">
                        <Link to={`/products/${product.slug}`} className="hover:text-[#F97316]">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2B334D]">
                        {pick.editorialNote}
                      </p>
                      <p className="mt-2 text-xs text-[#52596E]">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm bg-[#1B2440] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#FFFDF8] transition-colors hover:bg-[#F97316]"
                      >
                        <span>View Product Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <span className="text-xs text-[#52596E]">
                        {product.subcategory}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Before You Buy Checklist */}
        <section
          aria-labelledby="before-buy-heading"
          className="mt-4 rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8"
        >
          <h2 id="before-buy-heading" className="font-editorial text-2xl font-medium text-[#1B2440]">
            Before You Purchase Checklist
          </h2>
          <ul className="mt-4 space-y-2.5">
            {guide.beforeYouBuyChecklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2B334D]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* More Guides */}
      {otherGuides.length > 0 && (
        <section aria-labelledby="more-guides-heading" className="border-t border-[#D1D0CA] py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between border-b border-[#D1D0CA] pb-4">
              <h2
                id="more-guides-heading"
                className="font-editorial text-3xl font-medium text-[#1B2440]"
              >
                More Buying Guides
              </h2>
              <Link
                to="/guides"
                className="text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:text-[#F97316]"
              >
                All Guides
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {otherGuides.map((other) => (
                <GuideCard key={other.id} guide={other} />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
    </>
  );
}
