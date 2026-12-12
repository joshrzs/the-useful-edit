import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { BuyingGuide } from '../types';
import { CATEGORY_MAP } from '../data/categories';

interface GuideCardProps {
  guide: BuyingGuide;
}

export function GuideCard({ guide }: GuideCardProps) {
  const category = CATEGORY_MAP[guide.category];

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] transition-colors hover:border-[#1B2440]/40">
      <Link
        to={`/guides/${guide.slug}`}
        className="block aspect-[16/10] overflow-hidden border-b border-[#D1D0CA] bg-[#EFECE4]"
      >
        <img
          src={guide.image}
          alt={guide.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.11em] text-[#52596E]">
          <span className="inline-flex items-center gap-1 font-semibold text-[#F97316]">
            <BookOpen className="h-3 w-3" aria-hidden="true" />
            Buying Guide
          </span>
          <span aria-hidden="true" className="text-[#D1D0CA]">•</span>
          <span>{category.shortName}</span>
          <span aria-hidden="true" className="text-[#D1D0CA]">•</span>
          <span>{guide.readTime}</span>
        </div>

        <h3 className="font-editorial mb-2.5 text-xl font-medium leading-snug text-[#1B2440] sm:text-[22px]">
          <Link
            to={`/guides/${guide.slug}`}
            className="transition-colors group-hover:text-[#F97316]"
          >
            {guide.title}
          </Link>
        </h3>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-[#52596E]">
          {guide.subtitle}
        </p>

        <Link
          to={`/guides/${guide.slug}`}
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.11em] text-[#1B2440] transition-colors hover:text-[#F97316]"
        >
          <span>Read Buying Guide</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
