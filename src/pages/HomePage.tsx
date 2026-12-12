import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getFeaturedProducts } from '../data/products';
import { ARTICLES } from '../data/articles';
import { BUYING_GUIDES } from '../data/guides';
import { ProductCard } from '../components/ProductCard';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { usePageSEO } from '../utils/seo';

export function HomePage() {
  usePageSEO({
    title: 'The Useful Edit — Good Finds for Her Everyday Life',
    description:
      'Discover practical, attractive, and well-curated essentials across fashion, beauty, tech & workspace, and everyday living for modern working women.',
    canonicalPath: '/',
  });

  const featuredProducts = getFeaturedProducts().slice(0, 6);
  const latestArticles = ARTICLES.slice(0, 4);
  const leadGuide = BUYING_GUIDES[0];
  const secondaryGuides = BUYING_GUIDES.slice(1, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-[#D1D0CA] bg-[#FFFDF8]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Curated Lifestyle Discovery
              </p>
              <h1 className="font-editorial text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#1B2440] sm:text-5xl lg:text-[54px]">
                Good finds for her everyday life.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52596E] sm:text-lg">
                The Useful Edit is a modern lifestyle publication for working women—curating
                dependable wardrobe staples, streamlined beauty essentials, calm desk tools, and
                thoughtful home organization worth keeping in daily rotation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/products"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#1B2440] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFDF8] transition-colors hover:bg-[#F97316]"
                >
                  <span>Explore the Edit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/guides"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#1B2440] transition-colors hover:border-[#1B2440]"
                >
                  <span>Browse Buying Guides</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#EFECE4]">
                <img
                  src="/images/hero-lifestyle.jpg"
                  alt="Sunlit oak desk setup with a structured cognac leather tote, silver laptop on a minimalist stand, ceramic coffee mug, and linen notebook"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section aria-labelledby="categories-heading" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#D1D0CA] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
              Four Pillars
            </p>
            <h2
              id="categories-heading"
              className="font-editorial mt-1 text-3xl font-medium text-[#1B2440] sm:text-4xl"
            >
              Browse by Pillar
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#52596E]">
            Organized around the four spaces that shape a modern workday—from what you wear to how
            you set up your desk and home.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/${category.slug}`}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] transition-colors hover:border-[#1B2440]/50"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-[#D1D0CA] bg-[#EFECE4]">
                <img
                  src={category.heroImage}
                  alt={category.heroAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F97316]">
                  {category.eyebrow}
                </span>
                <h3 className="font-editorial mt-1 text-xl font-medium text-[#1B2440] transition-colors group-hover:text-[#F97316]">
                  {category.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52596E]">
                  {category.tagline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440]">
                  <span>Explore Pillar</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Product Discoveries */}
      <section
        aria-labelledby="discoveries-heading"
        className="border-t border-[#D1D0CA] bg-[#FFFDF8]/60 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#D1D0CA] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                Curated Finds
              </p>
              <h2
                id="discoveries-heading"
                className="font-editorial mt-1 text-3xl font-medium text-[#1B2440] sm:text-4xl"
              >
                Featured Product Discoveries
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1B2440] transition-colors hover:text-[#F97316]"
            >
              <span>View All Products</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Feature / Buying Guide Section */}
      <section aria-labelledby="feature-guide-heading" className="border-t border-[#D1D0CA] bg-[#F5F4EF] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#FFFDF8]">
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-6">
                <img
                  src={leadGuide.image}
                  alt={leadGuide.imageAlt}
                  loading="lazy"
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    Featured Buying Guide
                  </p>
                  <h2
                    id="feature-guide-heading"
                    className="font-editorial mt-2 text-3xl font-medium leading-tight text-[#1B2440]"
                  >
                    {leadGuide.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#52596E] sm:text-base">
                    {leadGuide.intro}
                  </p>
                  <Link
                    to={`/guides/${leadGuide.slug}`}
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#1B2440] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] transition-colors hover:bg-[#F97316]"
                  >
                    <span>Read the Buying Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-8 border-t border-[#D1D0CA] pt-5">
                  <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52596E]">
                    <BookOpen className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    More Buying Guides
                  </p>
                  <ul className="space-y-2">
                    {secondaryGuides.map((guide) => (
                      <li key={guide.id}>
                        <Link
                          to={`/guides/${guide.slug}`}
                          className="group flex items-center justify-between gap-2 text-sm font-medium text-[#1B2440] transition-colors hover:text-[#F97316]"
                        >
                          <span>{guide.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#52596E] transition-transform group-hover:translate-x-0.5 group-hover:text-[#F97316]" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section aria-labelledby="articles-heading" className="border-t border-[#D1D0CA] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#D1D0CA] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                The Journal
              </p>
              <h2
                id="articles-heading"
                className="font-editorial mt-1 text-3xl font-medium text-[#1B2440] sm:text-4xl"
              >
                Latest Articles
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1B2440] transition-colors hover:text-[#F97316]"
            >
              <span>Read All Stories</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
