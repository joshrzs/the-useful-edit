import { useMemo, useState } from 'react';
import { CategoryId } from '../types';
import { CATEGORIES } from '../data/categories';
import { BUYING_GUIDES } from '../data/guides';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GuideCard } from '../components/GuideCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { usePageSEO } from '../utils/seo';

export function GuidesPage() {
  usePageSEO({
    title: 'Buying Guides',
    description:
      'Editorial buying guides covering organized desk accessories, everyday work bags, simplified beauty tools, and practical tech essentials.',
    canonicalPath: '/guides',
  });

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');

  const filteredGuides = useMemo(() => {
    if (selectedCategory === 'all') return BUYING_GUIDES;
    return BUYING_GUIDES.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Buying Guides' },
          ]}
        />

        <header className="border-b border-[#D1D0CA] pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#F97316]">
            Editorial Buying Guides
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-[#1B2440] sm:text-5xl">
            How to Choose Well
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#52596E]">
            Structured decision frameworks and curated finds designed to help you compare key
            features before adding anything new to your wardrobe, vanity, or workspace.
          </p>
        </header>

        <div className="my-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[38px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'border-[#1B2440] bg-[#1B2440] text-[#FFFDF8]'
                : 'border-[#D1D0CA] bg-[#FFFDF8] text-[#52596E] hover:border-[#1B2440] hover:text-[#1B2440]'
            }`}
          >
            All Guides ({BUYING_GUIDES.length})
          </button>
          {CATEGORIES.filter((cat) =>
            BUYING_GUIDES.some((g) => g.category === cat.id)
          ).map((category) => (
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

        <div className="grid gap-6 md:grid-cols-2">
          {filteredGuides.map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </div>

      <NewsletterSection />
    </>
  );
}
