import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '../types';
import { CATEGORY_MAP } from '../data/categories';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = CATEGORY_MAP[product.category];

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-[#D1D0CA] bg-[#FFFDF8] transition-colors hover:border-[#1B2440]/40">
      <Link
        to={`/products/${product.slug}`}
        className="block aspect-[4/3] overflow-hidden border-b border-[#D1D0CA] bg-[#EFECE4]"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Link
            to={`/${category.slug}`}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52596E] transition-colors hover:text-[#F97316]"
          >
            {category.name}
          </Link>
          {product.isSampleListing && (
            <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#787A75]">
              Sample Pick
            </span>
          )}
        </div>

        <h3 className="font-editorial mb-2 text-xl font-medium leading-snug text-[#1B2440]">
          <Link
            to={`/products/${product.slug}`}
            className="transition-colors group-hover:text-[#F97316]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-[#52596E]">
          {product.shortDescription}
        </p>

        <div className="pt-2">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#1B2440] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#1B2440] transition-colors hover:border-[#F97316] hover:bg-[#F97316] hover:text-white"
          >
            <span>View Product</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
