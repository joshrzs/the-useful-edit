import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CategoryId } from '../types';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { usePageSEO } from '../utils/seo';

export function ProductsPage() {
  usePageSEO({
    title: 'Product Discoveries',
    description:
      'Explore all curated product discoveries across fashion, beauty, tech & workspace, and everyday living on The Useful Edit.',
    canonicalPath: '/products',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = (searchParams.get('category') as CategoryId | 'all') || 'all';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialCategory === 'all' || CATEGORY_MAP[initialCategory as CategoryId]
      ? initialCategory
      : 'all'
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    setSearchQuery(q);
  }, [searchParams]);

  const availableSubcategories = useMemo(() => {
    if (selectedCategory === 'all') return [];
    return CATEGORY_MAP[selectedCategory].subcategories;
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSubcategory =
        selectedCategory === 'all' ||
        selectedSubcategory === 'All' ||
        product.subcategory === selectedSubcategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.subcategory.toLowerCase().includes(q) ||
        CATEGORY_MAP[product.category].name.toLowerCase().includes(q);

      return matchesCategory && matchesSubcategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory, selectedSubcategory]);

  function handleCategoryChange(cat: CategoryId | 'all') {
    setSelectedCategory(cat);
    setSelectedSubcategory('All');
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
  }

  function clearFilters() {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedSubcategory('All');
    setSearchParams({}, { replace: true });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Product Discoveries' },
        ]}
      />

      <header className="border-b border-[#D1D0CA] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F97316]">
          Curated Directory
        </p>
        <h1 className="font-editorial mt-2 text-4xl font-medium text-[#1B2440] sm:text-5xl">
          The Useful Edit Directory
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#52596E]">
          Browse practical product discoveries selected for modern working women. Entries below
          represent curated sample picks prepared with configurable affiliate destination
          placeholders—with no fabricated specs, ratings, or prices.
        </p>
      </header>

      {/* Filter Bar */}
      <section aria-label="Filter products" className="my-8 space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#52596E]">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Pillar:
            </span>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`min-h-[38px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'border-[#1B2440] bg-[#1B2440] text-[#FFFDF8]'
                  : 'border-[#D1D0CA] bg-[#FFFDF8] text-[#52596E] hover:border-[#1B2440] hover:text-[#1B2440]'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleCategoryChange(category.id)}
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
            <label htmlFor="products-search" className="sr-only">
              Search product discoveries
            </label>
            <input
              id="products-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search finds..."
              className="min-h-[42px] w-full rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] pr-9 pl-9 text-sm text-[#1B2440] placeholder:text-[#8A8C88] focus:border-[#1B2440] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#52596E] hover:text-[#1B2440]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {availableSubcategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-[#D1D0CA]/70 pt-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#52596E]">
              Subcategory:
            </span>
            {['All', ...availableSubcategories].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubcategory(sub)}
                className={`rounded-sm border px-3 py-1 text-xs font-medium transition-colors ${
                  selectedSubcategory === sub
                    ? 'border-[#F97316] bg-[#F97316]/10 text-[#1B2440]'
                    : 'border-[#D1D0CA] bg-[#FFFDF8] text-[#52596E] hover:border-[#1B2440]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </section>

      <p className="mb-6 text-xs font-medium text-[#52596E]">
        Showing {filteredProducts.length} of {PRODUCTS.length} curated discoveries
      </p>

      {filteredProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-10 text-center">
          <h2 className="font-editorial text-2xl font-medium text-[#1B2440]">
            No matching products found
          </h2>
          <p className="mt-2 text-sm text-[#52596E]">
            Try clearing your filters or searching a broader term like &ldquo;desk&rdquo;,
            &ldquo;bag&rdquo;, or &ldquo;travel&rdquo;.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-sm bg-[#1B2440] px-5 py-2 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] hover:bg-[#F97316]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
