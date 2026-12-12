import { BuyingGuide } from '../types';

export const BUYING_GUIDES: BuyingGuide[] = [
  {
    id: 'guide-01',
    slug: 'best-desk-accessories-for-a-more-organized-workspace',
    title: 'Best Desk Accessories for a More Organized Workspace',
    category: 'tech-workspace',
    subtitle:
      'How to choose ergonomic stands, desk mats, and drawer organizers that turn any desk into a calm place to think.',
    readTime: '6 min guide',
    image: '/images/cat-tech.jpg',
    imageAlt: 'Organized oak workspace featuring aluminum laptop stand, wireless keyboard, and felt mat',
    intro:
      'Desk clutter rarely happens all at once—it accumulates from stray charging cords, stacked notebooks, and peripherals without a clear home. Choosing a few complementary workspace accessories helps you build an orderly setup that supports posture and focus all week.',
    selectionCriteria: [
      {
        title: 'Ergonomic Elevation & Alignment',
        detail:
          'Look for a stable laptop stand that raises your display toward eye level without wobbling while typing or adjusting screen tilt.',
      },
      {
        title: 'Surface Protection & Visual Framing',
        detail:
          'A properly sized wool-felt or leather desk mat softens hard tabletops and creates an immediate visual boundary for work equipment.',
      },
      {
        title: 'Cord Discipline',
        detail:
          'Prioritize accessories with pass-through channels or weighted anchors so power cables stay accessible without sprawling across your desk.',
      },
    ],
    curatedPicks: [
      {
        productSlug: 'anodized-aluminum-laptop-riser',
        bestForLabel: 'Screen Posture',
        editorialNote:
          'Open-frame aluminum construction promotes airflow while freeing space underneath for notebooks or compact keyboards.',
      },
      {
        productSlug: 'linen-desk-mat-and-cable-tray',
        bestForLabel: 'Visual Calm',
        editorialNote:
          'Pairs a tactile desk mat with simple cable control to turn multi-purpose tables into intentional work zones.',
      },
      {
        productSlug: 'modular-acrylic-vanity-organizer',
        bestForLabel: 'Drawer Order',
        editorialNote:
          'Brings tidy subdivision to shallow desk drawers holding stationery, sticky notes, and USB adapters.',
      },
    ],
    beforeYouBuyChecklist: [
      'Measure your desk width and depth before choosing a desk mat or monitor riser.',
      'Confirm your laptop’s screen size and weight match the stand’s listed support range.',
      'Decide whether you need portable, folding accessories for office commutes or stationary home pieces.',
    ],
  },
  {
    id: 'guide-02',
    slug: 'everyday-work-bags-worth-exploring',
    title: 'Everyday Work Bags Worth Exploring',
    category: 'fashion',
    subtitle:
      'What separates a thoughtful daily work tote or travel duffel from a bag that wears out your shoulder.',
    readTime: '5 min guide',
    image: '/images/prod-tote.jpg',
    imageAlt: 'Structured cognac leather tote bag curated for modern office commutes',
    intro:
      'A great work bag should carry your laptop, notebook, and daily necessities cleanly without looking oversized or collapsing into a shapeless pile beside your chair. Here is what to look for before committing to an everyday carryall.',
    selectionCriteria: [
      {
        title: 'Base Structure & Standing Balance',
        detail:
          'A reinforced flat bottom keeps your bag upright next to conference tables and prevents laptops from tipping awkwardly.',
      },
      {
        title: 'Strap Comfort & Drop Length',
        detail:
          'Check that shoulder straps are wide enough to distribute weight comfortably and long enough to clear winter coats or blazers.',
      },
      {
        title: 'Thoughtful Interior Layout',
        detail:
          'Dedicated laptop padding, key leashes, and zip pockets prevent small items from disappearing beneath heavier gear.',
      },
    ],
    curatedPicks: [
      {
        productSlug: 'structured-leather-work-tote',
        bestForLabel: 'Daily Office Commute',
        editorialNote:
          'Tailored exterior proportions look polished in client meetings while keeping laptop and daily pouches separated.',
      },
      {
        productSlug: 'canvas-weekender-duffel-bag',
        bestForLabel: 'Overnight Work Trips',
        editorialNote:
          'Ideal companion when a two-day itinerary calls for a separate clothing duffel with a luggage pass-through sleeve.',
      },
      {
        productSlug: 'compression-packing-cube-set',
        bestForLabel: 'Carry-On Organization',
        editorialNote:
          'Helps convert larger travel totes and weekenders into neatly segmented packing systems.',
      },
    ],
    beforeYouBuyChecklist: [
      'Measure your laptop diagonally and by outer chassis width—padded sleeves vary significantly.',
      'Consider whether you prefer a full top zipper for weather protection or quick magnetic snap access.',
      'Pay attention to the bag’s empty weight before adding a laptop and water bottle.',
    ],
  },
  {
    id: 'guide-03',
    slug: 'beauty-tools-that-simplify-your-routine',
    title: 'Beauty Tools That Simplify Your Routine',
    category: 'beauty',
    subtitle:
      'Practical brushes, thermal stylers, and countertop staples selected to trim time off weekday prep.',
    readTime: '5 min guide',
    image: '/images/prod-hairtool.jpg',
    imageAlt: 'Ceramic thermal styling brush and cushioned wooden paddle brush on warm stone',
    intro:
      'Beauty tools earn their drawer space when they replace multiple clumsy steps with one steady motion. Instead of chasing complex gadgets, focus on dependable basics that treat hair and skin gently while shaving minutes off busy mornings.',
    selectionCriteria: [
      {
        title: 'One-Handed Ease of Use',
        detail:
          'Tools that combine brushing and smoothing simplify morning touch-ups without demanding salon-level coordination.',
      },
      {
        title: 'Gentle Surface Materials',
        detail:
          'Look for smooth ceramic plates, cushioned bristle bases, and fine-mist atomizers designed to minimize friction.',
      },
      {
        title: 'Easy Storage & Cleanup',
        detail:
          'Compact profiles and uncluttered shapes fit easily into vanity drawers and weekend toiletry bags.',
      },
    ],
    curatedPicks: [
      {
        productSlug: 'ceramic-heated-styling-brush',
        bestForLabel: 'Second-Day Refresh',
        editorialNote:
          'Streamlines smoothing and light shaping in minutes without needing a separate round brush.',
      },
      {
        productSlug: 'boar-bristle-detangling-paddle-brush',
        bestForLabel: 'Daily Detangling',
        editorialNote:
          'Cushioned wooden paddle construction keeps everyday brushing gentle and static-controlled.',
      },
      {
        productSlug: 'hydrating-barrier-face-mist',
        bestForLabel: 'Midday Skin Refresh',
        editorialNote:
          'Fine mist dispersion refreshes dry indoor skin without smudging everyday makeup.',
      },
    ],
    beforeYouBuyChecklist: [
      'Verify heat settings and automatic shutoff features on any thermal styling tool.',
      'Choose bristle firmness matched to fine, medium, or thick hair textures.',
      'Always patch-test new skincare mists if you have sensitive or reactive skin.',
    ],
  },
  {
    id: 'guide-04',
    slug: 'practical-tech-accessories-for-everyday-work',
    title: 'Practical Tech Accessories for Everyday Work',
    category: 'tech-workspace',
    subtitle:
      'Quiet keyboards, ergonomic mice, and portable workspace upgrades built for focused hybrid schedules.',
    readTime: '6 min guide',
    image: '/images/prod-keyboard-mouse.jpg',
    imageAlt: 'Wireless low-profile keyboard and sculpted quiet mouse on felt desk pad',
    intro:
      'You don’t need a wall of monitors to work comfortably. A small trio of well-chosen tech peripherals—focused on wireless neatness, quiet acoustics, and wrist comfort—can immediately upgrade how your laptop feels during full days of writing, spreadsheets, and meetings.',
    selectionCriteria: [
      {
        title: 'Multi-Device & Wireless Flexibility',
        detail:
          'Bluetooth pairing across laptop and tablet keeps cords off the table and adapts quickly to different work setups.',
      },
      {
        title: 'Call-Friendly Acoustics',
        detail:
          'Dampened mouse clicks and low-profile key switches avoid distracting background clatter during video calls.',
      },
      {
        title: 'Comfort Over Long Sessions',
        detail:
          'Compact keyboard widths align your mouse closer to your shoulder, while contoured mice reduce wrist pronation.',
      },
    ],
    curatedPicks: [
      {
        productSlug: 'low-profile-wireless-mechanical-keyboard',
        bestForLabel: 'Clean Wireless Typing',
        editorialNote:
          'Compact profile preserves valuable desk space while keeping key travel crisp and comfortable.',
      },
      {
        productSlug: 'ergonomic-quiet-wireless-mouse',
        bestForLabel: 'Quiet Meetings & Grip',
        editorialNote:
          'Soft-click switches and palm support make long document reviews gentler on the wrist.',
      },
      {
        productSlug: 'anodized-aluminum-laptop-riser',
        bestForLabel: 'Eye-Level Screen Setup',
        editorialNote:
          'Essential companion piece that lifts your display once you switch to external peripherals.',
      },
    ],
    beforeYouBuyChecklist: [
      'Confirm macOS or Windows shortcut key compatibility before purchasing a compact keyboard.',
      'Check rechargeable battery convenience (USB-C) vs. disposable AA/AAA cells.',
      'Verify hand-size fit for contoured ergonomic mice whenever dimensions are listed.',
    ],
  },
];

export function getGuideBySlug(slug: string | undefined): BuyingGuide | undefined {
  return BUYING_GUIDES.find((guide) => guide.slug === slug);
}

export function getGuidesByCategory(categoryId: string): BuyingGuide[] {
  return BUYING_GUIDES.filter((guide) => guide.category === categoryId);
}
