import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { CategoryId } from '../types';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { ARTICLES } from '../data/articles';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { usePageSEO } from '../utils/seo';

export function BlogPage() {
  usePageSEO({
    title: 'Journal & Editorial Blog',
    description:
      'Editorial stories, wardrobe checklists, desk setup ideas, and practical travel guides for modern working women.',
    canonicalPath: '/blog',
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        CATEGORY_MAP[article.category].name.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const showLeadHighlight =
    selectedCategory === 'all' && !searchQuery.trim() && filteredArticles.length > 0;
  const leadArticle = showLeadHighlight ? filteredArticles[0] : null;
  const gridArticles = showLeadHighlight ? filteredArticles.slice(1) : filteredArticles;

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Blog' },
          ]}
        />

        <header className="border-b border-[#D1D0CA] pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F97316]">
            The Journal
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-[#1B2440] sm:text-5xl">
            Stories &amp; Everyday Notes
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#52596E]">
            Thoughtful guides on workwear, streamlined routines, calm desk setups, and organized
            travel—designed for real weekday schedules.
          </p>
        </header>

        {/* Category Filter & Search */}
        <section
          aria-label="Filter blog articles"
          className="my-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[38px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'border-[#1B2440] bg-[#1B2440] text-[#FFFDF8]'
                  : 'border-[#D1D0CA] bg-[#FFFDF8] text-[#52596E] hover:border-[#1B2440] hover:text-[#1B2440]'
              }`}
            >
              All Stories ({ARTICLES.length})
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[38px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'border-[#1B2440] bg-[#1B2440] text-[#FFFDF8]'
                    : 'border-[#D1D0CA] bg-[#FFFDF8] text-[#52596E] hover:border-[#1B2440] hover:text-[#1B2440]'
                }`}
              >
                {category.shortName}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#52596E]"
              aria-hidden="true"
            />
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="min-h-[42px] w-full rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] pr-9 pl-9 text-sm text-[#1B2440] placeholder:text-[#8A8C88] focus:border-[#1B2440] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear article search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#52596E] hover:text-[#1B2440]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        {/* Lead Story */}
        {leadArticle && (
          <article className="mb-10 overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#FFFDF8]">
            <div className="grid lg:grid-cols-12">
              <Link
                to={`/blog/${leadArticle.slug}`}
                className="block overflow-hidden border-b border-[#D1D0CA] bg-[#EFECE4] lg:col-span-7 lg:border-r lg:border-b-0"
              >
                <img
                  src={leadArticle.image}
                  alt={leadArticle.imageAlt}
                  className="h-full min-h-[260px] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F97316]">
                  <span>{CATEGORY_MAP[leadArticle.category].name}</span>
                  <span className="text-[#D1D0CA]" aria-hidden="true">•</span>
                  <span className="text-[#52596E]">{leadArticle.readTime}</span>
                </div>
                <h2 className="font-editorial mt-3 text-3xl font-medium leading-tight text-[#1B2440]">
                  <Link to={`/blog/${leadArticle.slug}`} className="hover:text-[#F97316]">
                    {leadArticle.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#52596E] sm:text-base">
                  {leadArticle.excerpt}
                </p>
                <Link
                  to={`/blog/${leadArticle.slug}`}
                  className="mt-6 inline-flex min-h-[42px] w-fit items-center gap-2 rounded-sm bg-[#1B2440] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] transition-colors hover:bg-[#F97316]"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Article Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-10 text-center">
            <h2 className="font-editorial text-2xl font-medium text-[#1B2440]">
              No matching articles found
            </h2>
            <p className="mt-2 text-sm text-[#52596E]">
              Try resetting your filters or searching another topic.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-sm bg-[#1B2440] px-5 py-2 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] hover:bg-[#F97316]"
            >
              Show All Articles
            </button>
          </div>
        )}
      </div>

      <NewsletterSection />
    </>
  );
}
