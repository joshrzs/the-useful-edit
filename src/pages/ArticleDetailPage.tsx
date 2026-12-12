import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { PRODUCTS } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { usePageSEO } from '../utils/seo';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug);

  usePageSEO({
    title: article ? article.title : 'Article Not Found',
    description: article
      ? article.excerpt
      : 'The requested article could not be found on The Useful Edit.',
    canonicalPath: article ? `/blog/${article.slug}` : '/blog',
    ogType: article ? 'article' : 'website',
    ogImage: article?.image,
  });

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-editorial text-4xl font-medium text-[#1B2440]">
          Article not found
        </h1>
        <p className="mt-3 text-sm text-[#52596E]">
          We couldn&rsquo;t find the story you requested. Browse our latest articles instead.
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#1B2440] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#FFFDF8] hover:bg-[#F97316]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Blog</span>
        </Link>
      </div>
    );
  }

  const category = CATEGORY_MAP[article.category];
  const relatedProducts = article.relatedProductSlugs
    .map((prodSlug) => PRODUCTS.find((p) => p.slug === prodSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const moreArticles = ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <>
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Blog', to: '/blog' },
            { label: article.title },
          ]}
        />

        <header className="border-b border-[#D1D0CA] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em]">
            <Link to={`/${category.slug}`} className="text-[#F97316] hover:underline">
              {category.name}
            </Link>
            <span className="text-[#D1D0CA]" aria-hidden="true">•</span>
            <span className="text-[#52596E]">{article.publishedLabel}</span>
            <span className="text-[#D1D0CA]" aria-hidden="true">•</span>
            <span className="text-[#52596E]">{article.readTime}</span>
          </div>

          <h1 className="font-editorial mt-3 text-3xl font-medium leading-[1.15] text-[#1B2440] sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#52596E]">
            {article.excerpt}
          </p>
        </header>

        <figure className="my-8 overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#EFECE4]">
          <img
            src={article.image}
            alt={article.imageAlt}
            className="aspect-[16/10] w-full object-cover"
          />
        </figure>

        <div className="editorial-prose mx-auto max-w-3xl">
          <p className="text-base font-medium leading-relaxed text-[#1B2440] sm:text-lg">
            {article.intro}
          </p>

          <blockquote className="my-8 border-l-2 border-[#F97316] bg-[#FFFDF8] py-4 pr-5 pl-6 font-editorial text-xl italic leading-relaxed text-[#1B2440] sm:text-2xl">
            &ldquo;{article.pullQuote}&rdquo;
          </blockquote>

          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Key Takeaways Checklist */}
        <aside className="mx-auto mt-10 max-w-3xl rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-medium text-[#1B2440]">
            Quick Edit Checklist
          </h2>
          <ul className="mt-4 space-y-2.5">
            {article.takeawayChecklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#2B334D]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-[#D1D0CA] pt-4 text-xs text-[#52596E]">
            As an Amazon Associate I earn from qualifying purchases.{' '}
            <Link to="/affiliate-disclosure" className="font-medium text-[#1B2440] underline underline-offset-4">
              Learn more
            </Link>
            .
          </p>
        </aside>
      </article>

      {/* Related Product Discoveries */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="article-products-heading"
          className="border-t border-[#D1D0CA] bg-[#FFFDF8]/70 py-12 sm:py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between border-b border-[#D1D0CA] pb-4">
              <h2
                id="article-products-heading"
                className="font-editorial text-3xl font-medium text-[#1B2440]"
              >
                Featured Discoveries From This Story
              </h2>
              <Link
                to="/products"
                className="text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:text-[#F97316]"
              >
                All Products
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.slice(0, 3).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Continue Reading */}
      {moreArticles.length > 0 && (
        <section aria-labelledby="more-articles-heading" className="border-t border-[#D1D0CA] py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between border-b border-[#D1D0CA] pb-4">
              <h2
                id="more-articles-heading"
                className="font-editorial text-3xl font-medium text-[#1B2440]"
              >
                Continue Reading
              </h2>
              <Link
                to="/blog"
                className="text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] hover:text-[#F97316]"
              >
                View All Articles
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {moreArticles.map((other) => (
                <ArticleCard key={other.id} article={other} />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
    </>
  );
}
