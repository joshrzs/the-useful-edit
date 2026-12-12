import { useEffect } from 'react';

interface SEOOptions {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
}

const SITE_BASE_URL = 'https://the-useful-edit.editstudio.workers.dev';

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSEO({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage = '/images/hero-lifestyle.jpg',
}: SEOOptions) {
  useEffect(() => {
    const fullTitle = title.includes('The Useful Edit')
      ? title
      : `${title} | The Useful Edit`;
    const canonicalUrl = `${SITE_BASE_URL}${canonicalPath}`;

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE_BASE_URL}${ogImage}`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, canonicalPath, ogType, ogImage]);
}
