import { Product } from '../types';

/**
 * Centralized sample product catalog for The Useful Edit.
 *
 * AFFILIATE CONFIGURATION:
 * Each product includes an `affiliate` object. Currently all items use
 * `status: 'placeholder'` with `url: null` so no fake Amazon links or tracking IDs
 * are generated. To enable live affiliate links later, set `status: 'active'`,
 * `url: 'https://your-approved-affiliate-link'`, and customize `ctaLabel`.
 */
export const PRODUCTS: Product[] = [
  // ── FASHION & STYLE ──────────────────────────────────────────────────────────
  {
    id: 'prod-01',
    slug: 'structured-leather-work-tote',
    name: 'Structured Leather Work Tote',
    category: 'fashion',
    subcategory: 'Work Bags & Totes',
    shortDescription:
      'A clean-lined everyday carryall designed to stand upright beside a desk while keeping work essentials neatly separated.',
    editorialOverview:
      'Sample discovery entry: A structured work tote solves one of the most common daily frustrations—digging through a slouchy bag for keys, badges, or a charger. This silhouette pairs a firm base with tailored shoulder straps for commutes and client meetings alike.',
    image: '/images/prod-tote.jpg',
    imageAlt: 'Structured cognac leather work tote standing upright on warm travertine surface',
    featured: true,
    isSampleListing: true,
    keyHighlights: [
      'Firm base silhouette helps the bag stay upright on floors and conference tables',
      'Neutral leather-style exterior transitions smoothly from office wear to weekend errands',
      'Interior divider concept keeps laptops, notebooks, and smaller pouches separate',
    ],
    whyConsider: [
      'Ideal if you prefer one polished daily tote rather than swapping bags mid-week',
      'Structured lines complement tailored blazers, trench coats, and knitwear',
      'Practical for hybrid workers carrying a laptop, notebook, and personal essentials together',
    ],
    thingsToConsider: [
      'Check laptop sleeve dimensions against your specific device size before ordering',
      'Verify empty bag weight and strap drop length if you walk or take transit daily',
      'Look for zippered top closure if you commute in rainy weather or crowded spaces',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'relaxed-tailored-wool-blend-blazer',
      'block-heel-leather-loafers',
      'anodized-aluminum-laptop-riser',
    ],
  },
  {
    id: 'prod-02',
    slug: 'relaxed-tailored-wool-blend-blazer',
    name: 'Relaxed Tailored Work Blazer',
    category: 'fashion',
    subcategory: 'Workwear & Blazers',
    shortDescription:
      'An easy single-breasted blazer with soft shoulder structure that elevates simple tees, knit tops, and trousers.',
    editorialOverview:
      'Sample discovery entry: A lightly tailored neutral blazer acts as an instant uniform shortcut. Instead of feeling stiff or overly formal, a relaxed cut drapes cleanly over both tailored pants and casual denim for flexible office dress codes.',
    image: '/images/prod-blazer.jpg',
    imageAlt: 'Relaxed camel wool-blend blazer draped neatly beside cream knitwear and loafers',
    featured: true,
    isSampleListing: true,
    keyHighlights: [
      'Single-breasted silhouette layers comfortably over lightweight knits and button-downs',
      'Warm neutral tone pairs effortlessly with ivory, navy, charcoal, and black staples',
      'Clean lapel line adds polish for video calls and in-person presentations',
    ],
    whyConsider: [
      'Reduces decision fatigue on busy mornings by pulling together simple base layers',
      'Works year-round in climate-controlled offices and transitional weather',
      'Offers a softer alternative to rigid corporate suiting',
    ],
    thingsToConsider: [
      'Review garment care instructions (dry clean vs. gentle wash) for your maintenance routine',
      'Check sleeve length and shoulder fit measurements, especially if layering thicker sweaters',
      'Confirm pocket construction and lining material for breathability',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'structured-leather-work-tote',
      'block-heel-leather-loafers',
      'gold-vermeil-everyday-hoop-set',
    ],
  },
  {
    id: 'prod-03',
    slug: 'block-heel-leather-loafers',
    name: 'Minimalist Block-Heel Loafers',
    category: 'fashion',
    subcategory: 'Footwear',
    shortDescription:
      'Classic slip-on loafers with a subtle low block heel designed for long days on your feet.',
    editorialOverview:
      'Sample discovery entry: Finding office footwear that feels comfortable from morning commute through evening errands requires balancing clean lines with sensible support. A classic almond-toe loafer bridges tailored trousers and midi skirts without feeling fussy.',
    image: '/images/prod-loafers.jpg',
    imageAlt: 'Minimalist leather loafers paired with tailored neutral wardrobe essentials',
    featured: false,
    isSampleListing: true,
    keyHighlights: [
      'Slip-on profile speeds up morning routines and airport security lines',
      'Low, stable heel height provides gentle lift without straining arches',
      'Minimalist hardware keeps styling understated and versatile',
    ],
    whyConsider: [
      'Pairs naturally with straight-leg trousers, ankle pants, and structured dresses',
      'More polished than athletic sneakers while remaining practical for walking commutes',
    ],
    thingsToConsider: [
      'Check arch support and insole cushioning details if you walk several miles daily',
      'Verify width options and leather break-in guidance from retailer sizing notes',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'relaxed-tailored-wool-blend-blazer',
      'structured-leather-work-tote',
      'gold-vermeil-everyday-hoop-set',
    ],
  },
  {
    id: 'prod-04',
    slug: 'gold-vermeil-everyday-hoop-set',
    name: 'Sculpted Everyday Hoop Earrings',
    category: 'fashion',
    subcategory: 'Everyday Jewelry',
    shortDescription:
      'Lightweight, understated hoop earrings crafted to frame the face on video calls and everyday outings.',
    editorialOverview:
      'Sample discovery entry: Small, sculpted hoops are one of the easiest ways to feel put-together in seconds. Kept lightweight and close to the ear, they pair effortlessly with glasses, headsets, and collared shirts.',
    image: '/images/prod-blazer.jpg',
    imageAlt: 'Minimalist gold hoop earrings styled on warm linen beside tailored workwear',
    featured: false,
    isSampleListing: true,
    keyHighlights: [
      'Medium-small scale reads polished on camera without catching on collars or scarves',
      'Secure clasp closure suited for full workdays',
      'Warm metallic finish complements neutral wardrobes',
    ],
    whyConsider: [
      'Adds subtle finish to simple knitwear and monochrome outfits',
      'Easy to wear daily without swapping jewelry between work and dinner',
    ],
    thingsToConsider: [
      'Verify base metal and plating details if you have sensitive ears',
      'Check clasp type and hoop diameter to match your personal comfort preference',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'relaxed-tailored-wool-blend-blazer',
      'structured-leather-work-tote',
      'tinted-lip-balm-trio',
    ],
  },

  // ── BEAUTY & SELF-CARE ───────────────────────────────────────────────────────
  {
    id: 'prod-05',
    slug: 'ceramic-heated-styling-brush',
    name: 'Ceramic Thermal Styling Brush',
    category: 'beauty',
    subcategory: 'Beauty Tools',
    shortDescription:
      'A heated smoothing brush designed to refresh second-day hair and tame morning frizz in minutes.',
    editorialOverview:
      'Sample discovery entry: For mornings when a full wash-and-blowout isn’t realistic, a thermal styling brush offers a straightforward way to smooth lengths and add gentle bend at the ends without juggling a separate round brush and dryer.',
    image: '/images/prod-hairtool.jpg',
    imageAlt: 'Minimalist ceramic thermal styling brush and cushioned paddle brush on cream stone surface',
    featured: true,
    isSampleListing: true,
    keyHighlights: [
      'Single-handed brush design simplifies quick morning touch-ups',
      'Smooth ceramic-coated bristles glide through dry hair to polish texture',
      'Compact footprint fits neatly in a vanity drawer or carry-on pouch',
    ],
    whyConsider: [
      'Helpful for extending wash days during busy workweeks',
      'Simpler learning curve than traditional curling irons or round-brush blowouts',
    ],
    thingsToConsider: [
      'Confirm temperature settings and auto-shutoff features on the manufacturer listing',
      'Check voltage compatibility if you plan to pack it for international travel',
      'Always pair heat styling tools with an appropriate heat protectant for your hair type',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'boar-bristle-detangling-paddle-brush',
      'hydrating-barrier-face-mist',
      'tinted-lip-balm-trio',
    ],
  },
  {
    id: 'prod-06',
    slug: 'hydrating-barrier-face-mist',
    name: 'Ultra-Fine Hydrating Face Mist',
    category: 'beauty',
    subcategory: 'Skincare',
    shortDescription:
      'A gentle, fine-spray facial mist created to refresh dry skin in air-conditioned offices and mid-day transit.',
    editorialOverview:
      'Sample discovery entry: Desk hours under dry indoor air conditioning can leave skin feeling tight by mid-afternoon. Keeping a gentle, fine-mist toner at your workspace or in your travel pouch provides an uncomplicated refresh before or over light makeup.',
    image: '/images/prod-skincare.jpg',
    imageAlt: 'Minimalist glass facial mist bottle and conditioning lip balms on warm stone tray',
    featured: true,
    isSampleListing: true,
    keyHighlights: [
      'Ultra-fine atomizer disperses evenly without disturbing daily makeup',
      'Clean apothecary bottle looks tidy on a desk shelf or bathroom counter',
      'Quick one-step boost between morning skincare and evening cleansing',
    ],
    whyConsider: [
      'Practical desk-side companion during dry winter heating or summer office AC',
      'Useful travel companion for long flights when skin feels dehydrated',
    ],
    thingsToConsider: [
      'Review the full ingredient list carefully if you have fragrance sensitivities or reactive skin',
      'Check bottle volume against carry-on liquid limits if buying primarily for flights',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'tinted-lip-balm-trio',
      'ceramic-heated-styling-brush',
      'double-wall-ceramic-travel-tumbler',
    ],
  },
  {
    id: 'prod-07',
    slug: 'tinted-lip-balm-trio',
    name: 'Sheer Conditioning Lip Balm Set',
    category: 'beauty',
    subcategory: 'Everyday Makeup',
    shortDescription:
      'Buildable neutral-toned lip balms that deliver understated color and comfort without requiring a mirror.',
    editorialOverview:
      'Sample discovery entry: Everyday makeup works best when it doesn’t demand constant upkeep. A sheer conditioning balm gives enough warmth for morning meetings while wearing down evenly throughout the day.',
    image: '/images/prod-skincare.jpg',
    imageAlt: 'Minimalist tinted lip balms arranged neatly beside skincare bottle on travertine stone',
    featured: false,
    isSampleListing: true,
    keyHighlights: [
      'Sheer pigment applies smoothly on the go without sharp lip-liner edges',
      'Multi-shade set lets you keep one at your desk, one in your tote, and one at home',
      'Subtle finish complements both bare-skin days and full workday looks',
    ],
    whyConsider: [
      'Ideal low-maintenance alternative to matte liquid lipsticks during long desk days',
      'Easy to reapply between coffee cups and calls',
    ],
    thingsToConsider: [
      'Verify ingredients (such as lanolin, beeswax, or botanical oils) if you have allergies',
      'Check shade undertones against retailer swatches to suit your skin tone',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'hydrating-barrier-face-mist',
      'gold-vermeil-everyday-hoop-set',
      'structured-leather-work-tote',
    ],
  },
  {
    id: 'prod-08',
    slug: 'boar-bristle-detangling-paddle-brush',
    name: 'Cushioned Paddle Hairbrush',
    category: 'beauty',
    subcategory: 'Hair Care',
    shortDescription:
      'A balanced, cushioned paddle brush built for gentle detangling and smooth everyday styling.',
    editorialOverview:
      'Sample discovery entry: Small daily tools make a noticeable difference when they’re comfortable to hold and gentle on hair. A cushioned wooden paddle brush helps distribute natural oils and smooth strands cleanly before heading out.',
    image: '/images/prod-hairtool.jpg',
    imageAlt: 'Wooden cushioned paddle hairbrush beside styling tools on soft cream cloth',
    featured: false,
    isSampleListing: true,
    keyHighlights: [
      'Cushioned pad yields gently to minimize tugging on tangles',
      'Wide paddle surface covers larger sections quickly on busy mornings',
      'Warm wood handle offers steady grip and refined countertop presence',
    ],
    whyConsider: [
      'Simple, durable upgrade over flimsy plastic drugstore brushes',
      'Suited for smoothing sleek ponytails, buns, or straight-to-wavy styles',
    ],
    thingsToConsider: [
      'Consider bristle type (natural, nylon, or mixed) based on your hair thickness and curl pattern',
      'Look for cleaning instructions so buildup doesn’t collect around the cushion',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'ceramic-heated-styling-brush',
      'hydrating-barrier-face-mist',
      'modular-acrylic-vanity-organizer',
    ],
  },

  // ── TECH & WORKSPACE ─────────────────────────────────────────────────────────
  {
    id: 'prod-09',
    slug: 'anodized-aluminum-laptop-riser',
    name: 'Minimalist Aluminum Laptop Stand',
    category: 'tech-workspace',
    subcategory: 'Desk Setup & Stands',
    shortDescription:
      'A sleek, elevated laptop riser crafted to bring screens closer to eye level and free up desk surface.',
    editorialOverview:
      'Sample discovery entry: Hunching over a laptop screen for eight hours takes a toll on neck and shoulder posture. An open-frame aluminum stand elevates your display to a healthier viewing height while leaving room underneath to tuck a keyboard or notebook.',
    image: '/images/prod-laptop-stand.jpg',
    imageAlt: 'Brushed aluminum laptop riser elevating a slim silver laptop on warm oak desk',
    featured: true,
    isSampleListing: true,
    keyHighlights: [
      'Open-frame metal silhouette encourages airflow beneath the laptop chassis',
      'Clean cable pass-through keeps charging cords routed neatly behind the desk',
      'Matte metallic finish blends quietly into modern home office setups',
    ],
    whyConsider: [
      'Pairs with an external keyboard and mouse for much more ergonomic workday posture',
      'Creates extra usable desk space beneath the laptop footprint',
    ],
    thingsToConsider: [
      'Check weight capacity and supported laptop screen sizes before choosing a model',
      'Decide between a fixed-angle stand and a foldable travel-friendly riser depending on where you work',
      'Note that raising a laptop generally works best alongside a separate keyboard and mouse',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'low-profile-wireless-mechanical-keyboard',
      'ergonomic-quiet-wireless-mouse',
      'linen-desk-mat-and-cable-tray',
    ],
  },
  {
    id: 'prod-10',
    slug: 'low-profile-wireless-mechanical-keyboard',
    name: 'Compact Low-Profile Wireless Keyboard',
    category: 'tech-workspace',
    subcategory: 'Keyboards & Mice',
    shortDescription:
      'A slim, wire-free keyboard in warm neutral tones that saves desk width and pairs across multiple devices.',
    editorialOverview:
      'Sample discovery entry: Swapping a bulky wired keyboard for a compact wireless layout immediately calms a crowded desk. A tenkeyless or compact profile lets your mouse sit closer to your body’s natural alignment.',
    image: '/images/prod-keyboard-mouse.jpg',
    imageAlt: 'Compact cream and warm gray wireless keyboard and quiet mouse on felt desk mat',
    featured: true,
    isSampleListing: true,
    keyHighlights: [
      'Cord-free connectivity cuts visual clutter across shared dining tables or dedicated desks',
      'Compact footprint leaves generous room for notebooks and mouse movement',
      'Multi-device pairing helps when switching between work laptop and tablet',
    ],
    whyConsider: [
      'Ideal centerpiece for a cleaner, more ergonomic laptop-stand workspace',
      'Neutral keycap palette feels calm rather than aggressively "gamer"-styled',
    ],
    thingsToConsider: [
      'Confirm OS key layout compatibility (macOS vs. Windows modifier keys)',
      'Check switch sound profile (tactile vs. silent) if you work in shared rooms or take frequent calls',
      'Verify charging method (USB-C rechargeable vs. replaceable batteries)',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'anodized-aluminum-laptop-riser',
      'ergonomic-quiet-wireless-mouse',
      'linen-desk-mat-and-cable-tray',
    ],
  },
  {
    id: 'prod-11',
    slug: 'ergonomic-quiet-wireless-mouse',
    name: 'Sculpted Quiet-Click Wireless Mouse',
    category: 'tech-workspace',
    subcategory: 'Keyboards & Mice',
    shortDescription:
      'A gently contoured wireless mouse built for comfortable grip and soft, low-noise clicks during calls.',
    editorialOverview:
      'Sample discovery entry: Trackpads are convenient in a café, yet a dedicated wireless mouse makes spreadsheets, slide decks, and long editing sessions noticeably easier on the wrist—especially with muted click acoustics during video meetings.',
    image: '/images/prod-keyboard-mouse.jpg',
    imageAlt: 'Sculpted off-white quiet wireless mouse resting beside compact keyboard on desk mat',
    featured: false,
    isSampleListing: true,
    keyHighlights: [
      'Contoured shape supports a relaxed palm posture over full workdays',
      'Quiet click mechanism reduces distracting tapping noise on microphones',
      'Slim profile slips easily into a tech pouch for office commute days',
    ],
    whyConsider: [
      'Helpful upgrade if wrist strain shows up after heavy trackpad use',
      'Clean matte finish avoids glossy fingerprints',
    ],
    thingsToConsider: [
      'Check hand-size sizing notes (small/medium vs. large) for proper palm fit',
      'Confirm whether connection uses Bluetooth, a USB receiver, or both',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'low-profile-wireless-mechanical-keyboard',
      'anodized-aluminum-laptop-riser',
      'linen-desk-mat-and-cable-tray',
    ],
  },
  {
    id: 'prod-12',
    slug: 'linen-desk-mat-and-cable-tray',
    name: 'Felt Desk Mat & Cable Organizer Set',
    category: 'tech-workspace',
    subcategory: 'Mobile & Cable Organizers',
    shortDescription:
      'A soft wool-felt desk pad paired with weighted cord anchors to define your workspace zone and tame stray cables.',
    editorialOverview:
      'Sample discovery entry: Defining the boundaries of a workspace visually makes even a small desk feel intentional. A textured desk mat softens cold tabletops under your forearms while keeping charging cords anchored within easy reach.',
    image: '/images/cat-tech.jpg',
    imageAlt: 'Wool felt desk mat framing a clean laptop stand, keyboard, and mug on oak desk',
    featured: false,
    isSampleListing: true,
    keyHighlights: [
      'Defines keyboard, mouse, and notebook zones on multi-purpose tables',
      'Soft texture dampens typing sound and warms cool wood or glass surfaces',
      'Cable anchors prevent charger tips from slipping behind the desk',
    ],
    whyConsider: [
      'Great for apartments where a work desk doubles as a living space surface',
      'Immediate visual upgrade with minimal setup effort',
    ],
    thingsToConsider: [
      'Measure your desk depth and width carefully before picking a mat size',
      'Check whether the material resists coffee spills or requires spot-cleaning',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'anodized-aluminum-laptop-riser',
      'low-profile-wireless-mechanical-keyboard',
      'modular-acrylic-vanity-organizer',
    ],
  },

  // ── EVERYDAY LIVING ──────────────────────────────────────────────────────────
  {
    id: 'prod-13',
    slug: 'compression-packing-cube-set',
    name: 'Structured Travel Packing Cube Set',
    category: 'everyday-living',
    subcategory: 'Travel Essentials',
    shortDescription:
      'Lightweight, breathable fabric organizers that keep workwear, knitwear, and essentials neatly sorted inside a carry-on.',
    editorialOverview:
      'Sample discovery entry: Living out of a suitcase during business trips is far less chaotic when outfits have dedicated compartments. Structured packing cubes help minimize shifting fabric and keep clean clothing separated from laundry.',
    image: '/images/prod-packing-cubes.jpg',
    imageAlt: 'Oatmeal-toned structured packing cubes arranged beside a sand canvas weekender bag',
    featured: true,
    isSampleListing: true,
    keyHighlights: [
      'Graduated cube sizes separate tops, trousers, undergarments, and chargers',
      'Mesh top panels make it easy to spot garments without unpacking everything',
      'Neutral woven fabric packs flat in a closet drawer between trips',
    ],
    whyConsider: [
      'Makes two-to-four-day work trips manageable in a single carry-on',
      'Lets you transfer categories straight into hotel drawers in seconds',
    ],
    thingsToConsider: [
      'Compare cube dimensions against your carry-on suitcase interior width',
      'Decide whether standard cubes or zippered compression styles better fit your packing habits',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'canvas-weekender-duffel-bag',
      'double-wall-ceramic-travel-tumbler',
      'structured-leather-work-tote',
    ],
  },
  {
    id: 'prod-14',
    slug: 'modular-acrylic-vanity-organizer',
    name: 'Linen-Lined Drawer Organizer Trays',
    category: 'everyday-living',
    subcategory: 'Home Organization',
    shortDescription:
      'Modular shallow trays designed to bring calm order to vanity drawers, desk supplies, and entryway catch-alls.',
    editorialOverview:
      'Sample discovery entry: Junk drawers usually happen because items lack small boundaries. Modular fabric-lined trays fit together inside standard drawers to separate daily skincare, hair clips, stationery, and keys.',
    image: '/images/prod-home-organizer.jpg',
    imageAlt: 'Modular linen-lined drawer organizer trays arranged neatly with stationery and skincare',
    featured: true,
    isSampleListing: true,
    keyHighlights: [
      'Mix-and-match tray proportions adapt to shallow or wide drawers',
      'Soft interior lining prevents jewelry, glasses, and pens from sliding noisily',
      'Muted stone and oat tones look tidy even on open shelves',
    ],
    whyConsider: [
      'Equally useful for bathroom vanities, office credenzas, and bedside tables',
      'Helps keep daily essentials visible so nothing gets lost at the back of a drawer',
    ],
    thingsToConsider: [
      'Measure drawer interior height, width, and depth before ordering a multi-pack',
      'Check if trays are wipe-clean if using them for cosmetics or liquid bottles',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'linen-desk-mat-and-cable-tray',
      'boar-bristle-detangling-paddle-brush',
      'double-wall-ceramic-travel-tumbler',
    ],
  },
  {
    id: 'prod-15',
    slug: 'double-wall-ceramic-travel-tumbler',
    name: 'Ceramic-Lined Insulated Tumbler',
    category: 'everyday-living',
    subcategory: 'Daily Carry & Hydration',
    shortDescription:
      'An insulated commuter mug with a smooth ceramic interior coating crafted to preserve clean coffee or tea flavor.',
    editorialOverview:
      'Sample discovery entry: Stainless steel travel mugs can occasionally leave a faint metallic note in morning coffee or matcha. A ceramic-lined insulated tumbler combines heat retention with the neutral taste experience of a home mug.',
    image: '/images/prod-home-organizer.jpg',
    imageAlt: 'Matte cream ceramic-lined commuter tumbler beside tidy home organization trays',
    featured: false,
    isSampleListing: true,
    keyHighlights: [
      'Smooth interior coating keeps morning coffee and herbal tea tasting clean',
      'Matte exterior sits comfortably in cup holders and tote bottle sleeves',
      'Spill-resistant lid geometry suits desk setups and morning commutes',
    ],
    whyConsider: [
      'Prevents condensation rings near laptops and paper notebooks',
      'Refined silhouette looks natural on a conference table or home desk',
    ],
    thingsToConsider: [
      'Check lid leak-proof rating if you plan to toss it inside a work tote rather than carrying upright',
      'Verify whether the body and lid are top-rack dishwasher safe or hand-wash only',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'structured-leather-work-tote',
      'canvas-weekender-duffel-bag',
      'compression-packing-cube-set',
    ],
  },
  {
    id: 'prod-16',
    slug: 'canvas-weekender-duffel-bag',
    name: 'Structured Canvas Weekender Bag',
    category: 'everyday-living',
    subcategory: 'Travel Essentials',
    shortDescription:
      'A heavy-canvas overnight duffel with trim leather accents and a trolley pass-through sleeve for smooth short trips.',
    editorialOverview:
      'Sample discovery entry: Whether heading out for a two-day work conference or a Friday-to-Sunday getaway, a structured canvas weekender holds its shape while remaining lighter than hard-shell luggage.',
    image: '/images/prod-packing-cubes.jpg',
    imageAlt: 'Sand heavy canvas weekender duffel bag with cognac leather handles and packing cubes',
    featured: false,
    isSampleListing: true,
    keyHighlights: [
      'Wide main opening allows quick visibility into packed layers and pouches',
      'Trolley sleeve concept slides securely over rolling carry-on handles',
      'Detachable shoulder strap balances weight through stations and terminals',
    ],
    whyConsider: [
      'Fits neatly into overhead bins or car trunks without rigid bulk',
      'Pairs naturally with structured packing cubes for clean overnight organization',
    ],
    thingsToConsider: [
      'Confirm airline personal-item vs. carry-on size guidelines if flying budget carriers',
      'Look for protective metal feet on the bottom to keep canvas clean on station floors',
    ],
    affiliate: {
      status: 'placeholder',
      ctaLabel: 'Retailer Link (Affiliate Placeholder)',
      url: null,
      placeholderNote: 'Replace with approved Amazon Associates link when product selection is finalized.',
    },
    relatedProductSlugs: [
      'compression-packing-cube-set',
      'structured-leather-work-tote',
      'double-wall-ceramic-travel-tumbler',
    ],
  },
];

export function getProductBySlug(slug: string | undefined): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return PRODUCTS.filter((product) => product.category === categoryId);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.featured);
}
