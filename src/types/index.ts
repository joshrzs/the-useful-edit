export type CategoryId =
  | 'fashion'
  | 'beauty'
  | 'tech-workspace'
  | 'everyday-living';

export interface Category {
  id: CategoryId;
  slug: CategoryId;
  name: string;
  shortName: string;
  eyebrow: string;
  tagline: string;
  description: string;
  editorialIntro: string;
  heroImage: string;
  heroAlt: string;
  subcategories: string[];
  keywords: string[];
}

export interface AffiliateDestination {
  /** Set to 'active' once an approved affiliate URL is configured */
  status: 'placeholder' | 'active';
  /** Display label for the external retailer CTA */
  ctaLabel: string;
  /** Configurable destination URL (leave null/empty while in placeholder mode) */
  url: string | null;
  /** Internal placeholder identifier to make replacement straightforward */
  placeholderNote: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  subcategory: string;
  shortDescription: string;
  editorialOverview: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  isSampleListing: boolean;
  /** Only general, non-spec design notes; never invented technical specs */
  keyHighlights: string[];
  whyConsider: string[];
  thingsToConsider: string[];
  affiliate: AffiliateDestination;
  relatedProductSlugs: string[];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: CategoryId;
  publishedLabel: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  intro: string;
  pullQuote: string;
  sections: ArticleSection[];
  takeawayChecklist: string[];
  relatedProductSlugs: string[];
}

export interface BuyingGuidePick {
  productSlug: string;
  bestForLabel: string;
  editorialNote: string;
}

export interface BuyingGuide {
  id: string;
  slug: string;
  title: string;
  category: CategoryId;
  subtitle: string;
  readTime: string;
  image: string;
  imageAlt: string;
  intro: string;
  selectionCriteria: {
    title: string;
    detail: string;
  }[];
  curatedPicks: BuyingGuidePick[];
  beforeYouBuyChecklist: string[];
}
