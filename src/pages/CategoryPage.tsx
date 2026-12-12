import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CategoryId } from '../types';
import { CATEGORY_MAP } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import { getArticlesByCategory } from '../data/articles';
import { getGuidesByCategory } from '../data/guides';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { ArticleCard } from '../components/ArticleCard';
import { GuideCard } from '../components/GuideCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { usePageSEO } from '../utils/seo';

interface CategoryPageProps {
  categoryId: CategoryId;
}

export function CategoryPage({ categoryId }: CategoryPageProps) {
  const category = CATEGORY_MAP[categoryId];
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');

  useEffect(() => {
    setSelectedSubcategory('All');
  }, [categoryId]);

  usePageSEO({
    title: category.name,
    description: category.description,
    canonicalPath: `/${category.slug}`,
    ogImage: category.heroImage,
  });

  const allCategoryProducts = useMemo(
    () => getProductsByCategory(categoryId),
    [categoryId]
  );

  const filteredProducts = useMemo(() => {
    if (selectedSubcategory === 'All') return allCategoryProducts;
    return allCategoryProducts.filter((p) => p.subcategory === selectedSubcategory);
  }, [allCategoryProducts, selectedSubcategory]);

  const featuredDiscoveries = useMemo(
    () => allCategoryProducts.filter((p) => p.featured),
    [allCategoryProducts]
  );

  const relatedArticles = useMemo(
    () => getArticlesByCategory(categoryId),
    [categoryId]
  );

  const relatedGuides = useMemo(
    () => getGuidesByCategory(categoryId),
    [categoryId]
  );

  return (
    <>
      {/* Category Hero */}
      <section className="border-b border-[#D1D0CA] bg-[#FFFDF8]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: category.name },
            ]}
          />

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F97316]">
                {category.eyebrow}
              </p>
              <h1 className="font-editorial mt-2 text-4xl font-medium leading-tight text-[#1B2440] sm:text-5xl">
                {category.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#52596E]">
                {category.editorialIntro}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {category.subcategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setSelectedSubcategory(sub);
                      document.getElementById('category-products')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3 py-1.5 text-xs font-medium text-[#1B2440] transition-colors hover:border-[#F97316] hover:text-[#F97316]"
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#EFECE4]">
                <img
                  src={category.heroImage}
                  alt={category.heroAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Discoveries Highlight */}
      {featuredDiscoveries.length > 0 && (
        <section aria-labelledby="featured-category-heading" className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                  Editor&rsquo;s Spotlight
                </p>
                <h2
                  id="featured-category-heading"
                  className="font-editorial mt-1 text-2xl font-medium text-[#1B2440]"
                >
                  Featured {category.shortName} Discoveries
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:text-[#F97316]"
              >
                <span>Explore Full Directory</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {featuredDiscoveries.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.slug}`}
                  className="group flex min-w-0 items-center gap-4 rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] p-3.5 transition-colors hover:border-[#1B2440]"
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-20 w-20 shrink-0 rounded-sm border border-[#D1D0CA] object-cover sm:w-24"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52596E]">
                      {item.subcategory}
                    </p>
                    <p className="font-editorial mt-0.5 text-lg font-medium leading-snug text-[#1B2440] group-hover:text-[#F97316]">
                      {item.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#52596E]">
                      {item.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Subcategory Navigation & Product Grid */}
      <section
        id="category-products"
        aria-labelledby="category-products-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#D1D0CA] pb-5 md:flex-row md:items-end">
          <div>
            <h2
              id="category-products-heading"
              className="font-editorial text-3xl font-medium text-[#1B2440]"
            >
              Curated Recommendations
            </h2>
            <p className="mt-1 text-sm text-[#52596E]">
              Filter by subcategory to explore specific essentials in {category.name}.
            </p>
          </div>

          <div role="tablist" aria-label={`${category.name} subcategories`} className="flex flex-wrap gap-2">
            {['All', ...category.subcategories].map((sub) => {
              const active = selectedSubcategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSubcategory(sub)}
                  className={`min-h-[38px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#1B2440] bg-[#1B2440] text-[#FFFDF8]'
                      : 'border-[#D1D0CA] bg-[#FFFDF8] text-[#52596E] hover:border-[#1B2440] hover:text-[#1B2440]'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-8 text-center">
            <p className="font-editorial text-xl text-[#1B2440]">
              More finds in &ldquo;{selectedSubcategory}&rdquo; are being curated.
            </p>
            <button
              type="button"
              onClick={() => setSelectedSubcategory('All')}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-sm border border-[#1B2440] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440] hover:bg-[#1B2440] hover:text-[#FFFDF8]"
            >
              Show All {category.shortName} Finds
            </button>
          </div>
        )}
      </section>

      {/* Related Buying Guides */}
      {relatedGuides.length > 0 && (
        <section
          aria-labelledby="category-guides-heading"
          className="border-t border-[#D1D0CA] bg-[#FFFDF8]/70 py-12 sm:py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between border-b border-[#D1D0CA] pb-4">
              <h2
                id="category-guides-heading"
                className="font-editorial text-3xl font-medium text-[#1B2440]"
              >
                {category.shortName} Buying Guides
              </h2>
              <Link
                to="/guides"
                className="text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:text-[#F97316]"
              >
                All Guides
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedGuides.map((guide) => (
                <GuideCard key={guide.id} guide={guide} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section aria-labelledby="category-articles-heading" className="border-t border-[#D1D0CA] py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between border-b border-[#D1D0CA] pb-4">
              <h2
                id="category-articles-heading"
                className="font-editorial text-3xl font-medium text-[#1B2440]"
              >
                Related Articles
              </h2>
              <Link
                to="/blog"
                className="text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:text-[#F97316]"
              >
                All Articles
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
    </>
  );
}
