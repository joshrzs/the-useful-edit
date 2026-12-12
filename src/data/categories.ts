import { Category, CategoryId } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'fashion',
    slug: 'fashion',
    name: 'Fashion & Style',
    shortName: 'Fashion',
    eyebrow: 'Pillar 01',
    tagline: 'Polished silhouettes for the workday and beyond.',
    description:
      'Workwear essentials, structured handbags, comfortable everyday shoes, and understated jewelry designed to simplify morning dressing.',
    editorialIntro:
      'Getting dressed for work is simpler when every piece earns its space in your closet. Here we gather dependable wardrobe foundations—tailored layers, carry-all totes, walkable footwear, and quiet jewelry—chosen for versatility, proportion, and daily wearability.',
    heroImage: '/images/cat-fashion.jpg',
    heroAlt:
      'Tailored camel blazer, structured leather work tote, minimalist loafers, and gold hoop earrings arranged on warm linen',
    subcategories: [
      'Workwear & Blazers',
      'Work Bags & Totes',
      'Footwear',
      'Everyday Jewelry',
    ],
    keywords: ['workwear essentials', 'office outfits', 'structured work tote', 'everyday jewelry'],
  },
  {
    id: 'beauty',
    slug: 'beauty',
    name: 'Beauty & Self-Care',
    shortName: 'Beauty',
    eyebrow: 'Pillar 02',
    tagline: 'Streamlined routines that respect your morning clock.',
    description:
      'Thoughtful skincare, effortless everyday makeup, practical hair care, and reliable beauty tools that cut through shelf clutter.',
    editorialIntro:
      'A thoughtful beauty shelf doesn’t need twenty steps. Our Beauty & Self-Care edit highlights approachable skincare, everyday makeup staples, and practical styling tools that focus on ease of use, steady performance, and calm daily rituals.',
    heroImage: '/images/cat-beauty.jpg',
    heroAlt:
      'Minimalist glass skincare mist bottle, neutral lip balms, ceramic styling brush, and cream waffle towel on travertine tray',
    subcategories: [
      'Skincare',
      'Everyday Makeup',
      'Hair Care',
      'Beauty Tools',
    ],
    keywords: ['everyday beauty', 'skincare essentials', 'beauty tools', 'hair care routine'],
  },
  {
    id: 'tech-workspace',
    slug: 'tech-workspace',
    name: 'Tech & Workspace',
    shortName: 'Tech & Workspace',
    eyebrow: 'Pillar 03',
    tagline: 'Calm, ergonomic tools for focused workdays.',
    description:
      'Desk setup inspiration, ergonomic laptop stands, quiet keyboards and mice, and smart work-from-home accessories.',
    editorialIntro:
      'Where and how you work shapes your focus. Whether you spend your week at a home desk or split time between office and home, these clean, ergonomic tech finds aim to reduce visual clutter, support better posture, and keep daily workflows smooth.',
    heroImage: '/images/cat-tech.jpg',
    heroAlt:
      'Clean oak desk setup with aluminum laptop stand, compact wireless keyboard, quiet mouse, and felt desk mat by sunlit window',
    subcategories: [
      'Desk Setup & Stands',
      'Keyboards & Mice',
      'Work-From-Home Tech',
      'Mobile & Cable Organizers',
    ],
    keywords: ['desk setup', 'laptop stand', 'wireless keyboard', 'work-from-home essentials'],
  },
  {
    id: 'everyday-living',
    slug: 'everyday-living',
    name: 'Everyday Living',
    shortName: 'Everyday Living',
    eyebrow: 'Pillar 04',
    tagline: 'Thoughtful organization for home, commute, and travel.',
    description:
      'Travel essentials, modular home organization, storage solutions, and practical everyday carry items that smooth out busy weeks.',
    editorialIntro:
      'The small systems behind a smooth week rarely draw attention to themselves—until they’re missing. Explore travel organizers, calm home storage, and daily carry staples built to bring order to entryways, drawers, and carry-on bags.',
    heroImage: '/images/cat-living.jpg',
    heroAlt:
      'Sand canvas weekender bag, oat packing cubes, ceramic-lined commuter tumbler, and linen storage box on wooden bench',
    subcategories: [
      'Travel Essentials',
      'Home Organization',
      'Storage Solutions',
      'Daily Carry & Hydration',
    ],
    keywords: ['travel essentials', 'home organization', 'storage solutions', 'everyday carry'],
  },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = {
  fashion: CATEGORIES[0],
  beauty: CATEGORIES[1],
  'tech-workspace': CATEGORIES[2],
  'everyday-living': CATEGORIES[3],
};

export function getCategoryById(id: string | undefined): Category | undefined {
  if (!id) return undefined;
  return CATEGORY_MAP[id as CategoryId];
}
