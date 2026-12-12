import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ExternalLink, Info, Scale } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { usePageSEO } from '../utils/seo';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);
  const [showAffiliateInfo, setShowAffiliateInfo] = useState(false);

  usePageSEO({
    title: product ? product.name : 'Product Not Found',
    description: product
      ? product.shortDescription
      : 'The requested product discovery entry could not be found.',
    canonicalPath: product ? `/products/${product.slug}` : '/products',
    ogImage: product?.image,
  });

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-editorial text-4xl font-medium text-[#1B2440]">
          Product discovery not found
        </h1>
        <p className="mt-3 text-sm text-[#52596E]">
          The product you were looking for may have moved or is not in our current directory.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#1B2440] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] hover:bg-[#F97316]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Products</span>
        </Link>
      </div>
    );
  }

  const category = CATEGORY_MAP[product.category];
  const relatedProducts = product.relatedProductSlugs
    .map((relSlug) => PRODUCTS.find((p) => p.slug === relSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const hasActiveAffiliateLink =
    product.affiliate.status === 'active' && Boolean(product.affiliate.url);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: category.name, to: `/${category.slug}` },
          { label: product.name },
        ]}
      />

      {/* Main Product Feature */}
      <article className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#EFECE4]">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          {product.isSampleListing && (
            <div className="mt-4 flex items-start gap-2.5 rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-4 text-xs leading-relaxed text-[#52596E]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
              <p>
                <strong className="font-semibold text-[#1B2440]">Sample Discovery Listing:</strong>{' '}
                Exact specifications, live pricing, availability, and verified retailer links are
                left unstated until connected to approved merchant listings.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em]">
            <Link to={`/${category.slug}`} className="text-[#F97316] hover:underline">
              {category.name}
            </Link>
            <span className="text-[#D1D0CA]" aria-hidden="true">/</span>
            <span className="text-[#52596E]">{product.subcategory}</span>
          </div>

          <h1 className="font-editorial mt-2 text-3xl font-medium leading-tight text-[#1B2440] sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#2B334D]">
            {product.shortDescription}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#52596E]">
            {product.editorialOverview}
          </p>

          {/* Affiliate CTA Box */}
          <div className="mt-7 rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-5">
            {hasActiveAffiliateLink && product.affiliate.url ? (
              <a
                href={product.affiliate.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#1B2440] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFDF8] transition-colors hover:bg-[#F97316] sm:w-auto"
              >
                <span>{product.affiliate.ctaLabel}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => setShowAffiliateInfo((prev) => !prev)}
                  aria-expanded={showAffiliateInfo}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#1B2440] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFDF8] transition-colors hover:bg-[#F97316] sm:w-auto"
                >
                  <span>{product.affiliate.ctaLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </button>

                {showAffiliateInfo && (
                  <div
                    role="status"
                    className="mt-4 rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] p-4 text-xs leading-relaxed text-[#2B334D]"
                  >
                    <p className="font-semibold text-[#1B2440]">
                      Affiliate Destination Placeholder
                    </p>
                    <p className="mt-1">{product.affiliate.placeholderNote}</p>
                    <p className="mt-1.5 text-[#52596E]">
                      Configured in{' '}
                      <code className="rounded bg-[#FFFDF8] px-1 py-0.5 text-[11px]">
                        src/data/products.ts
                      </code>{' '}
                      for product <code className="rounded bg-[#FFFDF8] px-1 py-0.5 text-[11px]">{product.slug}</code>.
                    </p>
                  </div>
                )}
              </div>
            )}

            <p className="mt-3 text-xs leading-relaxed text-[#52596E]">
              As an Amazon Associate I earn from qualifying purchases.{' '}
              <Link
                to="/affiliate-disclosure"
                className="font-medium text-[#1B2440] underline underline-offset-4 hover:text-[#F97316]"
              >
                Affiliate Disclosure
              </Link>
            </p>
          </div>

          {/* Useful Design Highlights */}
          <div className="mt-8 border-t border-[#D1D0CA] pt-6">
            <h2 className="font-editorial text-2xl font-medium text-[#1B2440]">
              Useful Design Highlights
            </h2>
            <ul className="mt-3 space-y-2.5">
              {product.keyHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2B334D]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* Evaluation Guidance */}
      <section aria-label="Product evaluation considerations" className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-medium text-[#1B2440]">
            Why It May Be Worth Considering
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2B334D]">
            {product.whyConsider.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8">
          <h2 className="font-editorial flex items-center gap-2 text-2xl font-medium text-[#1B2440]">
            <Scale className="h-5 w-5 text-[#F97316]" aria-hidden="true" />
            <span>Things to Consider Before Purchasing</span>
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#2B334D]">
            {product.thingsToConsider.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B2440]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-products-heading" className="mt-14 border-t border-[#D1D0CA] pt-12">
          <div className="mb-8 flex items-end justify-between border-b border-[#D1D0CA] pb-4">
            <h2
              id="related-products-heading"
              className="font-editorial text-3xl font-medium text-[#1B2440]"
            >
              Related Discoveries
            </h2>
            <Link
              to={`/${category.slug}`}
              className="text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:text-[#F97316]"
            >
              More in {category.shortName}
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
