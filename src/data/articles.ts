import { Article } from '../types';

export const ARTICLES: Article[] = [
  {
    id: 'art-01',
    slug: 'workwear-essentials-for-a-more-versatile-wardrobe',
    title: 'Workwear Essentials for a More Versatile Wardrobe',
    category: 'fashion',
    publishedLabel: 'Editorial Feature',
    readTime: '6 min read',
    excerpt:
      'How a concise rotation of tailored layers, structured bags, and comfortable footwear takes the friction out of Monday-through-Friday dressing.',
    image: '/images/cat-fashion.jpg',
    imageAlt: 'Tailored camel blazer, leather loafers, and structured work tote laid out neatly',
    featured: true,
    intro:
      'A dependable work wardrobe rarely comes from owning more clothes. Most mornings run smoother when your closet centers on a small set of cohesive shapes—pieces that layer cleanly, hold their structure through a commute, and work across office meetings, remote video calls, and evening plans.',
    pullQuote:
      'The most versatile wardrobe pieces are the quiet ones: neutral layers, comfortable shoes you can actually walk in, and one bag that holds everything without losing its shape.',
    sections: [
      {
        heading: 'Start With a Cohesive Neutral Base',
        paragraphs: [
          'When tops, trousers, and outer layers share a compatible color palette—think warm camel, ivory, navy, charcoal, and soft black—almost every combination works without trial and error. Rather than buying statement outfits designed for a single occasion, prioritize clean base layers that welcome subtle texture.',
          'A relaxed single-breasted blazer acts as the anchor of this approach. Worn over a fine-gauge knit or crisp cotton tee, it brings immediate polish to video calls while feeling far less rigid than traditional suiting.',
        ],
      },
      {
        heading: 'Invest Effort in the Pieces That Carry the Day',
        paragraphs: [
          'Two categories quietly determine how comfortable a workday feels: your footwear and your work bag. Even the sharpest outfit loses its ease if your bag digs into your shoulder or your shoes pinch halfway to the train.',
        ],
        bullets: [
          'Look for a structured work tote with a firm base and internal separation so chargers, notebooks, and cosmetics don’t pool at the bottom.',
          'Choose walkable block-heel loafers or clean leather flats with enough toe room and cushioning for transit and standing meetings.',
          'Keep jewelry simple and lightweight—medium hoops or subtle studs that sit comfortably beside headphones and shirt collars.',
        ],
      },
      {
        heading: 'Bridge Hybrid and In-Office Days Effortlessly',
        paragraphs: [
          'Hybrid schedules ask clothes to work harder across different settings. Soft tailoring, breathable natural blends, and wrinkle-resistant weaves ensure you look pulled together whether you’re presenting in a conference room or stepping onto your front porch for a midday walk.',
        ],
      },
    ],
    takeawayChecklist: [
      'Anchor your rotation with one relaxed neutral blazer that layers over tees and knits.',
      'Choose a structured tote sized accurately for your daily laptop and essentials.',
      'Prioritize supportive, walkable office shoes over trend-driven heels.',
      'Keep accessories minimal so every piece mixes easily across the week.',
    ],
    relatedProductSlugs: [
      'relaxed-tailored-wool-blend-blazer',
      'structured-leather-work-tote',
      'block-heel-leather-loafers',
      'gold-vermeil-everyday-hoop-set',
    ],
  },
  {
    id: 'art-02',
    slug: 'everyday-beauty-essentials-worth-discovering',
    title: 'Everyday Beauty Essentials Worth Discovering',
    category: 'beauty',
    publishedLabel: 'Beauty Edit',
    readTime: '5 min read',
    excerpt:
      'Cutting through cluttered bathroom shelves with straightforward skincare, effortless lip color, and time-saving hair tools.',
    image: '/images/cat-beauty.jpg',
    imageAlt: 'Skincare mist bottle, conditioning lip balms, and hair styling brush arranged on stone vanity tray',
    featured: true,
    intro:
      'Weekday mornings rarely leave room for an elaborate ten-step routine. Yet small, thoughtful rituals—hydrating dry skin before a commute, smoothing second-day hair in three minutes, or swiping on a comfortable tinted balm—can make the start of the day feel noticeably calmer.',
    pullQuote:
      'Good everyday beauty products earn their spot by saving time, feeling comfortable eight hours later, and requiring zero guesswork at 7:30 a.m.',
    sections: [
      {
        heading: 'Build Around Comfort and Repeatability',
        paragraphs: [
          'When evaluating skincare or everyday makeup, consistency matters far more than novelty. Products you actually look forward to using daily—because they absorb smoothly, don’t pill under sunscreen, and wear comfortably through dry office air—will always outperform aspirational bottles gathering dust.',
          'Keeping an ultra-fine hydrating mist within reach at your desk or in a travel pouch is one simple way to counter afternoon tightness without redoing makeup.',
        ],
      },
      {
        heading: 'Low-Effort Hair Tools for Busy Weeks',
        paragraphs: [
          'Hair routines take up disproportionate morning bandwidth. Pairing a gentle cushioned paddle brush for daily detangling with a single-pass ceramic thermal brush for quick polish helps extend wash days cleanly.',
        ],
        bullets: [
          'Always check temperature control and auto-shutoff features when comparing heated brushes.',
          'Match bristle material to your hair’s thickness so detangling remains gentle.',
          'Store everyday tools in a dedicated drawer tray so cords and brushes stay organized.',
        ],
      },
      {
        heading: 'Keep Color Intuitive and Portable',
        paragraphs: [
          'Sheer conditioning lip balms remove the stress of precision application. Having one neutral shade at your desk and another tucked into your work bag means effortless polish right before joining a video call or meeting a friend after work.',
        ],
      },
    ],
    takeawayChecklist: [
      'Focus morning shelves on reliable hydration and sun protection before adding extras.',
      'Choose sheer, buildable lip formulas you can apply comfortably without a mirror.',
      'Use one multi-tasking thermal brush to speed up second-day hair refreshes.',
      'Group daily items on a single tray to eliminate counter clutter.',
    ],
    relatedProductSlugs: [
      'hydrating-barrier-face-mist',
      'tinted-lip-balm-trio',
      'ceramic-heated-styling-brush',
      'boar-bristle-detangling-paddle-brush',
    ],
  },
  {
    id: 'art-03',
    slug: 'how-to-create-a-clean-and-functional-desk-setup',
    title: 'How to Create a Clean and Functional Desk Setup',
    category: 'tech-workspace',
    publishedLabel: 'Workspace Guide',
    readTime: '7 min read',
    excerpt:
      'Practical ergonomic tweaks and quiet tech accessories that transform cramped corners into calm, productive workspaces.',
    image: '/images/cat-tech.jpg',
    imageAlt: 'Minimalist wooden home office desk with laptop stand, compact wireless keyboard, and felt desk mat',
    featured: true,
    intro:
      'A functional workspace doesn’t require an expansive home office or dramatic studio lighting. Whether your desk sits in a dedicated study or tucked along a living room wall, reducing visual noise and correcting screen height can transform how you feel by 5:00 p.m.',
    pullQuote:
      'A clean desk isn’t about minimalism for its own sake—it’s about removing small physical and visual friction from eight hours of daily focus.',
    sections: [
      {
        heading: 'Fix Screen Height First',
        paragraphs: [
          'Working directly off a flat laptop pulls your chin downward and rounds your shoulders forward. Lifting the screen onto a sturdy aluminum laptop stand immediately brings the top third of your display closer to natural eye level.',
          'Because raising the laptop takes its built-in keyboard out of comfortable reach, pairing the stand with a compact wireless keyboard and a sculpted quiet-click mouse completes the ergonomic loop.',
        ],
      },
      {
        heading: 'Tame Surface Clutter With Zones',
        paragraphs: [
          'When work equipment shares space with home life, clear boundaries make it easier to sit down and focus—and easier to mentally clock out at night.',
        ],
        bullets: [
          'Anchor your keyboard, mouse, and notebook on a wool-felt desk mat to define a calm visual frame.',
          'Route charging cords through weighted cable anchors so plugs never slip behind the desk.',
          'Keep a small tray nearby for sticky notes, pens, and lip balm so loose items stay corralled.',
        ],
      },
      {
        heading: 'Mind Acoustics and Lighting',
        paragraphs: [
          'Soft-click peripherals and low-profile keyboards keep typing noise unobtrusive during back-to-back calls. Position your desk perpendicular to a window when possible to enjoy daylight without harsh screen glare.',
        ],
      },
    ],
    takeawayChecklist: [
      'Elevate your laptop screen to eye level using an open-frame stand.',
      'Pair the stand with an external wireless keyboard and quiet mouse.',
      'Use a desk mat and simple cord anchors to keep surfaces uncluttered.',
      'Keep only active workday essentials within arm’s reach.',
    ],
    relatedProductSlugs: [
      'anodized-aluminum-laptop-riser',
      'low-profile-wireless-mechanical-keyboard',
      'ergonomic-quiet-wireless-mouse',
      'linen-desk-mat-and-cable-tray',
    ],
  },
  {
    id: 'art-04',
    slug: 'practical-travel-essentials-for-working-women',
    title: 'Practical Travel Essentials for Working Women',
    category: 'everyday-living',
    publishedLabel: 'Travel & Living',
    readTime: '6 min read',
    excerpt:
      'Smart packing systems, versatile carryalls, and thoughtful daily accessories that keep short work trips calm and unhurried.',
    image: '/images/cat-living.jpg',
    imageAlt: 'Structured canvas weekender bag, packing cubes, and commuter tumbler arranged on wooden bench',
    featured: true,
    intro:
      'Business travel and quick weekend escapes rarely allow time for fussy luggage. The difference between scrambling at the gate and breezing through a two-day itinerary usually comes down to a repeatable packing system—where every item has a predictable home.',
    pullQuote:
      'Packing well means opening your bag in a hotel room and finding exactly what you need without turning everything upside down.',
    sections: [
      {
        heading: 'Organize by Category With Packing Cubes',
        paragraphs: [
          'Instead of folding outfits loosely into one open suitcase cavity, group garments into graduated packing cubes: tailored tops and blazers in one, base layers in another, and smaller essentials in a slim zip pouch.',
          'When you reach your destination, lifting two or three tidy cubes straight into a dresser drawer takes thirty seconds and keeps wrinkles to a minimum.',
        ],
      },
      {
        heading: 'Pair a Weekender With Your Work Tote',
        paragraphs: [
          'For two-night train or regional trips, a structured canvas weekender with a trolley sleeve lets you carry outfits separately from your daily work tote. Your laptop, badge, and travel tumbler remain instantly accessible while clothes stay neatly tucked away.',
        ],
        bullets: [
          'Choose a commuter tumbler with a ceramic interior coating so airport coffee still tastes clean.',
          'Keep duplicate travel-sized skincare essentials packed permanently in a small pouch so you never forget cleanser or mist.',
          'Verify carry-on dimensions for regional jets before settling on an overnight bag.',
        ],
      },
      {
        heading: 'Reset Smoothly When You Return Home',
        paragraphs: [
          'A thoughtful travel kit makes unpacking effortless too. Folding empty cubes flat inside your weekender after laundry ensures you’re ready for the next trip without hunting down misplaced pouches.',
        ],
      },
    ],
    takeawayChecklist: [
      'Pack garments by category inside structured, breathable packing cubes.',
      'Keep laptop and flight essentials separated in an upright work tote.',
      'Bring an insulated tumbler for long train rides and early flights.',
      'Maintain a dedicated travel toiletries pouch to speed up departure prep.',
    ],
    relatedProductSlugs: [
      'compression-packing-cube-set',
      'canvas-weekender-duffel-bag',
      'double-wall-ceramic-travel-tumbler',
      'structured-leather-work-tote',
    ],
  },
  {
    id: 'art-05',
    slug: 'building-a-capsule-work-bag-for-hybrid-weeks',
    title: 'Building a Capsule Work Bag for Hybrid Weeks',
    category: 'fashion',
    publishedLabel: 'Daily Carry',
    readTime: '4 min read',
    excerpt:
      'What actually earns a place inside a weekday tote when you split time between home desks, offices, and transit.',
    image: '/images/prod-tote.jpg',
    imageAlt: 'Structured leather work tote styled alongside daily commute accessories',
    featured: false,
    intro:
      'Switching between home and office days often leads to forgotten chargers, duplicate lip balms, and sore shoulders from carrying too much "just in case." Treating your work bag like a focused capsule keeps weight down and essentials predictable.',
    pullQuote:
      'A lighter work bag starts with separating what stays permanently in your tote from what moves in and out each morning.',
    sections: [
      {
        heading: 'The Two-Pouch Rule',
        paragraphs: [
          'Instead of tossing loose items into a deep bag, use two small pouches: one for tech (charging cable, compact adapter, earbuds) and one for personal care (hand cream, lip balm, hair ties, mini facial mist). Transferring between bags becomes a ten-second swap.',
        ],
      },
      {
        heading: 'Leave Room for Structure and Comfort',
        paragraphs: [
          'Choose a tote whose straps distribute weight comfortably over coats and blazers, and avoid overstuffing it past the point where the top can close cleanly.',
        ],
      },
    ],
    takeawayChecklist: [
      'Group cables and adapters inside one dedicated zip pouch.',
      'Keep personal touch-up staples together in a second slim pouch.',
      'Empty receipts and stray papers every Friday afternoon.',
    ],
    relatedProductSlugs: [
      'structured-leather-work-tote',
      'tinted-lip-balm-trio',
      'double-wall-ceramic-travel-tumbler',
    ],
  },
  {
    id: 'art-06',
    slug: 'small-home-organization-habits-that-stick',
    title: 'Small Home Organization Habits That Stick',
    category: 'everyday-living',
    publishedLabel: 'Home & Order',
    readTime: '5 min read',
    excerpt:
      'Low-friction storage systems—from modular drawer trays to entryway catch-alls—that keep busy apartments serene.',
    image: '/images/prod-home-organizer.jpg',
    imageAlt: 'Linen-lined modular drawer trays holding stationery and daily essentials',
    featured: false,
    intro:
      'Grand weekend decluttering projects rarely hold up through a busy quarter unless everyday drop zones are effortless to maintain. The calmest homes rely on tiny, forgiving boundaries right where clutter naturally gathers.',
    pullQuote:
      'The best storage system is the one that takes less effort to put an item away than to set it down on the counter.',
    sections: [
      {
        heading: 'Give Every Drawer Clear Subdivisions',
        paragraphs: [
          'Open drawers invite mixing—scissors tangled with hairbrushes, lip balms rolling behind pens. Dropping modular linen-lined trays inside bathroom vanities and desk drawers gives each category a quiet boundary without requiring perfection.',
        ],
      },
      {
        heading: 'Create an Intentional Entryway Reset',
        paragraphs: [
          'A designated tray for keys, sunglasses, and transit cards right inside the door removes the daily five-minute morning search and keeps kitchen counters clear.',
        ],
      },
    ],
    takeawayChecklist: [
      'Measure drawer dimensions before buying modular organizer trays.',
      'Place shallow catch-all trays near high-traffic entryways and desks.',
      'Reset high-use surfaces for two minutes each evening.',
    ],
    relatedProductSlugs: [
      'modular-acrylic-vanity-organizer',
      'linen-desk-mat-and-cable-tray',
      'boar-bristle-detangling-paddle-brush',
    ],
  },
];

export function getArticleBySlug(slug: string | undefined): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getArticlesByCategory(categoryId: string): Article[] {
  return ARTICLES.filter((article) => article.category === categoryId);
}
