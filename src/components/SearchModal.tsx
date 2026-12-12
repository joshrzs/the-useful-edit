import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Search, ShoppingBag, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ARTICLES } from '../data/articles';
import { BUYING_GUIDES } from '../data/guides';
import { CATEGORY_MAP } from '../data/categories';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) {
      return {
        products: PRODUCTS.filter((p) => p.featured).slice(0, 4),
        articles: ARTICLES.slice(0, 3),
        guides: BUYING_GUIDES.slice(0, 2),
      };
    }

    const products = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed) ||
        CATEGORY_MAP[p.category].name.toLowerCase().includes(trimmed)
    ).slice(0, 5);

    const articles = ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(trimmed) ||
        a.excerpt.toLowerCase().includes(trimmed) ||
        CATEGORY_MAP[a.category].name.toLowerCase().includes(trimmed)
    ).slice(0, 4);

    const guides = BUYING_GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(trimmed) ||
        g.subtitle.toLowerCase().includes(trimmed) ||
        CATEGORY_MAP[g.category].name.toLowerCase().includes(trimmed)
    ).slice(0, 3);

    return { products, articles, guides };
  }, [trimmed]);

  if (!isOpen) return null;

  const totalResults =
    results.products.length + results.articles.length + results.guides.length;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const target = trimmed
      ? `/products?q=${encodeURIComponent(query.trim())}`
      : '/products';
    onClose();
    navigate(target);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search The Useful Edit"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1B2440]/45 px-4 pt-12 pb-8 backdrop-blur-[2px] sm:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-b border-[#D1D0CA] px-4 py-3.5 sm:px-6"
        >
          <Search className="h-4 w-4 shrink-0 text-[#52596E]" aria-hidden="true" />
          <label htmlFor="global-search-input" className="sr-only">
            Search products, articles, and buying guides
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search work totes, desk stands, skincare, travel..."
            className="min-h-[36px] flex-1 bg-transparent text-sm text-[#1B2440] placeholder:text-[#8A8C88] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#52596E] transition-colors hover:bg-[#F5F4EF] hover:text-[#1B2440]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between text-xs text-[#52596E]">
            <span className="font-semibold uppercase tracking-[0.12em]">
              {trimmed ? `Matches for "${query.trim()}"` : 'Popular in The Edit'}
            </span>
            {trimmed && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/products?q=${encodeURIComponent(query.trim())}`);
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#1B2440] hover:text-[#F97316]"
              >
                <span>Filter all products</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>

          {totalResults === 0 ? (
            <div className="rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] p-6 text-center">
              <p className="font-editorial text-lg text-[#1B2440]">
                No matches found for &ldquo;{query.trim()}&rdquo;.
              </p>
              <p className="mt-1 text-xs text-[#52596E]">
                Try searching by category like &ldquo;blazer&rdquo;, &ldquo;keyboard&rdquo;,
                &ldquo;travel&rdquo;, or &ldquo;skincare&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {results.products.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52596E]">
                    <ShoppingBag className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    Product Discoveries
                  </p>
                  <ul className="divide-y divide-[#D1D0CA]/70 border-t border-b border-[#D1D0CA]/70">
                    {results.products.map((product) => (
                      <li key={product.id}>
                        <Link
                          to={`/products/${product.slug}`}
                          onClick={onClose}
                          className="flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-[#F97316]"
                        >
                          <span className="font-medium text-[#1B2440]">{product.name}</span>
                          <span className="shrink-0 text-xs text-[#52596E]">
                            {CATEGORY_MAP[product.category].shortName}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.articles.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52596E]">
                    <FileText className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    Editorial Articles
                  </p>
                  <ul className="divide-y divide-[#D1D0CA]/70 border-t border-b border-[#D1D0CA]/70">
                    {results.articles.map((article) => (
                      <li key={article.id}>
                        <Link
                          to={`/blog/${article.slug}`}
                          onClick={onClose}
                          className="flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-[#F97316]"
                        >
                          <span className="font-medium text-[#1B2440]">{article.title}</span>
                          <span className="shrink-0 text-xs text-[#52596E]">{article.readTime}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.guides.length > 0 && (
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52596E]">
                    <BookOpen className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                    Buying Guides
                  </p>
                  <ul className="divide-y divide-[#D1D0CA]/70 border-t border-b border-[#D1D0CA]/70">
                    {results.guides.map((guide) => (
                      <li key={guide.id}>
                        <Link
                          to={`/guides/${guide.slug}`}
                          onClick={onClose}
                          className="flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-[#F97316]"
                        >
                          <span className="font-medium text-[#1B2440]">{guide.title}</span>
                          <span className="shrink-0 text-xs text-[#52596E]">{guide.readTime}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
