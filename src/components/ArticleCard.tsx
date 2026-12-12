import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Article } from '../types';
import { CATEGORY_MAP } from '../data/categories';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const category = CATEGORY_MAP[article.category];

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] transition-colors hover:border-[#1B2440]/40">
      <Link
        to={`/blog/${article.slug}`}
        className="block aspect-[16/10] overflow-hidden border-b border-[#D1D0CA] bg-[#EFECE4]"
      >
        <img
          src={article.image}
          alt={article.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.11em] text-[#52596E]">
          <Link
            to={`/${category.slug}`}
            className="font-semibold text-[#1B2440] transition-colors hover:text-[#F97316]"
          >
            {category.shortName}
          </Link>
          <span aria-hidden="true" className="text-[#D1D0CA]">•</span>
          <span>{article.readTime}</span>
        </div>

        <h3 className="font-editorial mb-2.5 text-xl font-medium leading-snug text-[#1B2440] sm:text-[22px]">
          <Link
            to={`/blog/${article.slug}`}
            className="transition-colors group-hover:text-[#F97316]"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-[#52596E]">
          {article.excerpt}
        </p>

        <Link
          to={`/blog/${article.slug}`}
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] transition-colors hover:text-[#F97316]"
        >
          <span>Read More</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
