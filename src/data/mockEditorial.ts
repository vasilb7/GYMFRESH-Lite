export interface TrainPromoCard {
  id: string;
  image: string;
  title: string;
  linkCategory: string;
  collectionFilter?: string;
}

export interface TrendingPromoCard {
  id: string;
  title: string;
  description: string;
  image: string;
  linkCategory: string;
  isBlackFriday?: boolean;
}

export interface MorePromoCard {
  id: string;
  title: string;
  description: string;
  image: string;
  linkCategory: string;
}

export type MoreTabKey = 'guides' | 'trending' | 'training' | 'apps';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  country: string;
  team: string;
  image: string;
}

export interface CultureStripImage {
  src: string;
  alt: string;
}

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export type CoreValueIconKey = 'award' | 'globe' | 'heart' | 'shield' | 'users' | 'zap';

export interface CoreValueItem {
  id: string;
  iconKey: CoreValueIconKey;
  title: string;
  description: string;
  detailLabel: string;
  detailText: string;
}

export const HOW_DO_YOU_TRAIN_DATA: Record<'women' | 'men', TrainPromoCard[]> = {
  women: [
    {
      id: 'train-women-1',
      image: '/assets/banners/how_do_you_train/women/promo-models-1.jpg',
      title: 'STRENGTH & LIFTING',
      linkCategory: 'shop',
      collectionFilter: 'Sculpt',
    },
    {
      id: 'train-women-2',
      image: '/assets/banners/how_do_you_train/women/promo-models-2.jpg',
      title: 'INTERVAL & CONDITIONING',
      linkCategory: 'shop',
      collectionFilter: 'Apex',
    },
    {
      id: 'train-women-3',
      image: '/assets/banners/how_do_you_train/women/promo-models-3.jpg',
      title: 'STUDIO & PILATES',
      linkCategory: 'shop',
      collectionFilter: 'SoftSense',
    },
    {
      id: 'train-women-4',
      image: '/assets/banners/how_do_you_train/women/promo-models-4.webp',
      title: 'RUNNING & CARDIO',
      linkCategory: 'shop',
      collectionFilter: 'Stride',
    },
  ],
  men: [
    {
      id: 'train-men-1',
      image: '/assets/banners/how_do_you_train/men/promo-models-1.webp',
      title: 'HEAVY IRON TRAINING',
      linkCategory: 'shop',
      collectionFilter: 'Vengeance',
    },
    {
      id: 'train-men-2',
      image: '/assets/banners/how_do_you_train/men/promo-models-2.jpg',
      title: 'FUNCTIONAL CONDITIONING',
      linkCategory: 'shop',
      collectionFilter: 'Apex',
    },
    {
      id: 'train-men-3',
      image: '/assets/banners/how_do_you_train/men/promo-models-3.jpg',
      title: 'TRACK & ENDURANCE',
      linkCategory: 'shop',
      collectionFilter: 'Stride',
    },
    {
      id: 'train-men-4',
      image: '/assets/banners/how_do_you_train/men/promo-models-4.jpg',
      title: 'REST DAY & RECOVERY',
      linkCategory: 'shop',
      collectionFilter: 'Legacy',
    },
  ],
};

export const TRENDING_NOW_DATA: Record<'women' | 'men', TrendingPromoCard[]> = {
  women: [
    {
      id: 'bf-women',
      isBlackFriday: true,
      image: '/assets/banners/black_friday/women/black_friday.jpg',
      title: 'Up To 50% Off Seasonal Kits',
      description: 'Limited-time reductions across signature compression sets and seamless essentials.',
      linkCategory: 'shop',
    },
    {
      id: 'power-women',
      image: '/assets/banners/black_friday/women/1.webp',
      title: 'Power Seamless Collection',
      description: 'Ribbed waist support and sculpted contouring engineered for heavy lower-body days.',
      linkCategory: 'shop',
    },
    {
      id: 'tracksuits-women',
      image: '/assets/banners/black_friday/women/2.jpg',
      title: 'Brushed Warm-Up Fleeces',
      description: 'Heavyweight zip hoodies and relaxed joggers built for gym commutes and rest days.',
      linkCategory: 'shop',
    },
    {
      id: 'running-women',
      image: '/assets/banners/black_friday/women/3.webp',
      title: 'All-Weather Run Layers',
      description: 'Featherweight sweat-wicking tops and breathable tights made for road and track.',
      linkCategory: 'shop',
    },
  ],
  men: [
    {
      id: 'bf-men',
      isBlackFriday: true,
      image: '/assets/banners/black_friday/men/black_friday.jpg',
      title: 'Up To 50% Off Training Gear',
      description: 'Save on heavyweight tees, compression base layers, and technical outerwear.',
      linkCategory: 'shop',
    },
    {
      id: 'power-men',
      image: '/assets/banners/black_friday/men/1.jpg',
      title: 'Oversized Lifting Tees',
      description: '300 GSM washed cotton silhouettes with raw hems and drop-shoulder mobility.',
      linkCategory: 'shop',
    },
    {
      id: 'tracksuits-men',
      image: '/assets/banners/black_friday/men/2.jpg',
      title: 'Technical Track Systems',
      description: 'Four-way stretch shell jackets and tapered woven pants ready for travel or warm-ups.',
      linkCategory: 'shop',
    },
    {
      id: 'running-men',
      image: '/assets/banners/black_friday/men/3.jpg',
      title: 'Endurance Base Layers',
      description: 'Chafe-free laser-perforated singlets and lined shorts built for high-output intervals.',
      linkCategory: 'shop',
    },
  ],
};

export const WAIT_THERES_MORE_TABS: { id: MoreTabKey; label: string }[] = [
  { id: 'guides', label: 'Guides' },
  { id: 'trending', label: 'Trending' },
  { id: 'training', label: 'Training' },
  { id: 'apps', label: 'Community' },
];

export const WAIT_THERES_MORE_DATA: Record<MoreTabKey, MorePromoCard[]> = {
  guides: [
    {
      id: 'more-guides-1',
      image: '/assets/banners/wait_theres_more/guides/1.jpg',
      title: 'How to Choose Leggings',
      description: 'Compare SoftSense brushed nylon, Vital seamless, and compression fits for your sessions.',
      linkCategory: 'shop',
    },
    {
      id: 'more-guides-2',
      image: '/assets/banners/wait_theres_more/guides/2.jpg',
      title: 'Sports Bra Impact Guide',
      description: 'Find your exact support level across yoga, lifting, and high-impact conditioning.',
      linkCategory: 'shop',
    },
    {
      id: 'more-guides-3',
      image: '/assets/banners/wait_theres_more/guides/3.jpg',
      title: 'Fabrics & Wash Care',
      description: 'Keep seamless elasticity and sweat-wicking coatings performing wash after wash.',
      linkCategory: 'shop',
    },
    {
      id: 'more-guides-4',
      image: '/assets/banners/wait_theres_more/guides/4.jpg',
      title: 'True-to-Size Fit Matrix',
      description: 'Clear chest, waist, and inseam measurements so every order lands spot on.',
      linkCategory: 'shop',
    },
  ],
  trending: [
    {
      id: 'more-trending-1',
      image: '/assets/banners/wait_theres_more/trending/1.webp',
      title: 'SoftSense Espresso Drop',
      description: 'Rich tonal browns in peached studio fabrics built for pilates and recovery.',
      linkCategory: 'shop',
    },
    {
      id: 'more-trending-2',
      image: '/assets/banners/wait_theres_more/trending/2.jpg',
      title: 'Heavy Cotton Graphics',
      description: 'Acid-washed boxy tees and cut-off tanks back in stock across core sizes.',
      linkCategory: 'shop',
    },
    {
      id: 'more-trending-3',
      image: '/assets/banners/wait_theres_more/trending/3.jpg',
      title: 'Studio Unitards & Rompers',
      description: 'Streamlined one-piece silhouettes with zero ride-up during deep stretches.',
      linkCategory: 'shop',
    },
    {
      id: 'more-trending-4',
      image: '/assets/banners/wait_theres_more/trending/4.gif',
      title: 'Monochrome Match Sets',
      description: 'Pair seamless crops, long sleeves, and sculpted shorts in coordinated tones.',
      linkCategory: 'shop',
    },
  ],
  training: [
    {
      id: 'more-training-1',
      image: '/assets/banners/wait_theres_more/training/1.webp',
      title: 'Lower Body Hypertrophy',
      description: 'Compound squat and hinge gear tested to stay completely opaque under tension.',
      linkCategory: 'shop',
    },
    {
      id: 'more-training-2',
      image: '/assets/banners/wait_theres_more/training/2.jpg',
      title: 'Hybrid Athlete Conditioning',
      description: 'Breathable zoned knit tops engineered for sled pushes, runs, and barbell complexes.',
      linkCategory: 'shop',
    },
    {
      id: 'more-training-3',
      image: '/assets/banners/wait_theres_more/training/3.webp',
      title: 'Mobility & Core Flow',
      description: 'Zero-dig waistbands and four-way stretch jerseys for uninterrupted range of motion.',
      linkCategory: 'shop',
    },
    {
      id: 'more-training-4',
      image: '/assets/banners/wait_theres_more/training/4.jpg',
      title: 'Track Interval Preparation',
      description: 'Lightweight windproof shells and sweat-wicking crops built for outdoor speed work.',
      linkCategory: 'shop',
    },
  ],
  apps: [
    {
      id: 'more-apps-1',
      image: '/assets/banners/wait_theres_more/apps/1.webp',
      title: 'Gymfresh Run Club',
      description: 'Weekly 5K community pace groups meeting across Sofia, London, and Amsterdam.',
      linkCategory: 'shop',
    },
    {
      id: 'more-apps-2',
      image: '/assets/banners/wait_theres_more/apps/2.jpg',
      title: 'Member Early Access',
      description: 'Sign in for 24-hour priority access before seasonal capsule drops open publicly.',
      linkCategory: 'shop',
    },
    {
      id: 'more-apps-3',
      image: '/assets/banners/wait_theres_more/apps/3.webp',
      title: 'Athlete Testing Lab',
      description: 'Every prototype undergoes 100 hours of lifter feedback before entering production.',
      linkCategory: 'shop',
    },
    {
      id: 'more-apps-4',
      image: '/assets/banners/wait_theres_more/apps/4.jpg',
      title: '30-Day Performance Promise',
      description: 'Train in your kit and exchange sizes free across the EU within 30 days.',
      linkCategory: 'shop',
    },
  ],
};

export const ABOUT_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Laura Palmer',
    role: 'Head of Technical Patterning',
    location: 'Sofia Studio',
    country: 'Bulgaria',
    team: 'Apparel Design',
    image: '/assets/about/team/women/1.webp',
  },
  {
    id: 'tm-2',
    name: 'Boris Vasilev',
    role: 'Biomechanics & Wear Testing Lead',
    location: 'Sofia Lab',
    country: 'Bulgaria',
    team: 'Biomechanics Lab',
    image: '/assets/about/team/men/1.webp',
  },
  {
    id: 'tm-3',
    name: 'Hannah Brooks',
    role: 'Senior Seamless Knit Engineer',
    location: 'London Studio',
    country: 'United Kingdom',
    team: 'Apparel Design',
    image: '/assets/about/team/women/2.jpg',
  },
  {
    id: 'tm-4',
    name: 'Stefan Kolarov',
    role: 'Principal Frontend Architect',
    location: 'Sofia Tech Hub',
    country: 'Bulgaria',
    team: 'E-Commerce UX',
    image: '/assets/about/team/men/2.webp',
  },
  {
    id: 'tm-5',
    name: 'Clara Lindholm',
    role: 'Textile Sustainability Lead',
    location: 'Berlin Hub',
    country: 'Germany',
    team: 'Apparel Design',
    image: '/assets/about/team/women/3.jpg',
  },
  {
    id: 'tm-6',
    name: 'Daniel Alvarez',
    role: 'Strength Community Director',
    location: 'London Studio',
    country: 'United Kingdom',
    team: 'Community & Brand',
    image: '/assets/about/team/men/3.webp',
  },
  {
    id: 'tm-7',
    name: 'Desislava Koleva',
    role: 'E-Commerce Product Designer',
    location: 'Sofia Tech Hub',
    country: 'Bulgaria',
    team: 'E-Commerce UX',
    image: '/assets/about/team/women/4.jpg',
  },
  {
    id: 'tm-8',
    name: 'Lukas Vermeer',
    role: 'Supply Chain & QA Manager',
    location: 'Amsterdam Hub',
    country: 'Netherlands',
    team: 'Operations',
    image: '/assets/about/team/men/unknown-men.svg',
  },
  {
    id: 'tm-9',
    name: 'Teodora Dimitrova',
    role: 'Fit & Compression Analyst',
    location: 'Sofia Lab',
    country: 'Bulgaria',
    team: 'Biomechanics Lab',
    image: '/assets/about/team/women/5.webp',
  },
  {
    id: 'tm-10',
    name: 'Noah Patel',
    role: 'Performance Creative Lead',
    location: 'London Studio',
    country: 'United Kingdom',
    team: 'Community & Brand',
    image: '/assets/about/team/men/unknown-men.svg',
  },
  {
    id: 'tm-11',
    name: 'Maya Kostova',
    role: 'Apparel Merchandising Planner',
    location: 'Sofia Studio',
    country: 'Bulgaria',
    team: 'Operations',
    image: '/assets/about/team/women/6.webp',
  },
  {
    id: 'tm-12',
    name: 'Sander De Vries',
    role: 'Fulfillment & Logistics Lead',
    location: 'Amsterdam Hub',
    country: 'Netherlands',
    team: 'Operations',
    image: '/assets/about/team/men/unknown-men.svg',
  },
  {
    id: 'tm-13',
    name: 'Ivaylo Todorov',
    role: 'Strength Lab Coordinator',
    location: 'Plovdiv Studio',
    country: 'Bulgaria',
    team: 'Biomechanics Lab',
    image: '/assets/about/team/men/unknown-men.svg',
  },
  {
    id: 'tm-14',
    name: 'Mia Johansson',
    role: 'Technical Fabric Sourcing',
    location: 'Berlin Hub',
    country: 'Germany',
    team: 'Apparel Design',
    image: '/assets/about/team/women/7.webp',
  },
  {
    id: 'tm-15',
    name: 'Liam O’Connor',
    role: 'Athlete Community Manager',
    location: 'London Studio',
    country: 'United Kingdom',
    team: 'Community & Brand',
    image: '/assets/about/team/men/unknown-men.svg',
  },
  {
    id: 'tm-16',
    name: 'Raya Ivanova',
    role: 'Frontend Performance Engineer',
    location: 'Sofia Tech Hub',
    country: 'Bulgaria',
    team: 'E-Commerce UX',
    image: '/assets/about/team/women/unknown-women.svg',
  },
  {
    id: 'tm-17',
    name: 'Jonas Weber',
    role: 'Quality Assurance Specialist',
    location: 'Berlin Hub',
    country: 'Germany',
    team: 'Operations',
    image: '/assets/about/team/men/unknown-men.svg',
  },
  {
    id: 'tm-18',
    name: 'Sofia Marinova',
    role: 'Garment Fit Grader',
    location: 'Sofia Studio',
    country: 'Bulgaria',
    team: 'Apparel Design',
    image: '/assets/about/team/women/unknown-women.svg',
  },
  {
    id: 'tm-19',
    name: 'Eva Jansen',
    role: 'EU Logistics Specialist',
    location: 'Amsterdam Hub',
    country: 'Netherlands',
    team: 'Operations',
    image: '/assets/about/team/women/unknown-women.svg',
  },
  {
    id: 'tm-20',
    name: 'Oliver Grant',
    role: 'Conditioning Apparel Tester',
    location: 'London Studio',
    country: 'United Kingdom',
    team: 'Biomechanics Lab',
    image: '/assets/about/team/men/unknown-men.svg',
  },
];

export const ABOUT_CULTURE_STRIP_IMAGES: CultureStripImage[] = [
  { src: '/assets/about/story/1.jpg', alt: 'Gymfresh design studio pattern prototyping' },
  { src: '/assets/about/story/2.jpg', alt: 'Gymfresh wear-trial conditioning session' },
  { src: '/assets/about/story/3.jpg', alt: 'Gymfresh seamless knit inspection' },
  { src: '/assets/about/story/4.jpg', alt: 'Gymfresh athlete testing floor' },
  { src: '/assets/about/team/women/6.webp', alt: 'Gymfresh community lift night' },
  { src: '/assets/about/team/men/2.webp', alt: 'Gymfresh studio fit review' },
];

export const ABOUT_CORE_VALUES: CoreValueItem[] = [
  {
    id: 'val-1',
    iconKey: 'award',
    title: 'Engineered Without Shortcuts',
    description:
      'Every seam, gsm weight, and elastane recovery curve is tested across 100 training hours before release.',
    detailLabel: 'Inside our testing standard',
    detailText:
      'Prototypes undergo abrasion, wash-shrinkage, and squat-opacity checks under real studio lighting before pattern sign-off.',
  },
  {
    id: 'val-2',
    iconKey: 'globe',
    title: 'European Craft & Fast Dispatch',
    description:
      'Sourced from specialist knitting mills and dispatched from our regional hubs for reliable EU delivery.',
    detailLabel: 'Regional logistics network',
    detailText:
      'Orders ship within 24 business hours across Bulgaria and the EU with transparent EUR pricing and zero hidden duties.',
  },
  {
    id: 'val-3',
    iconKey: 'heart',
    title: 'Zero-Distraction Comfort',
    description:
      'Eliminating front seams, rolling waistbands, and itchy tags so your focus stays locked on your training.',
    detailLabel: 'Ergonomic seam philosophy',
    detailText:
      'Flatlock stitching and contoured rib gussets reduce skin friction across high-repetition movements.',
  },
  {
    id: 'val-4',
    iconKey: 'shield',
    title: '30-Day Wear Confidence',
    description:
      'If a size feels off or a stitch ever fails under load, our support team exchanges or replaces it quickly.',
    detailLabel: 'How returns work',
    detailText:
      'Free prepaid size exchanges across the European Union within 30 days of delivery with instant store credit options.',
  },
  {
    id: 'val-5',
    iconKey: 'users',
    title: 'Co-Created With Lifters',
    description:
      'Real strength athletes, pilates instructors, and runners vote directly on fit adjustments and seasonal colorways.',
    detailLabel: 'Join the test roster',
    detailText:
      'Community testers receive early prototype drops in exchange for honest fit and durability notes after training.',
  },
  {
    id: 'val-6',
    iconKey: 'zap',
    title: 'Built for Consistency',
    description:
      'Function-first essentials designed to simplify your daily training rotation rather than chase disposable hype.',
    detailLabel: 'Capsule longevity',
    detailText:
      'Core Black, Charcoal, and Espresso silhouettes restock year-round so your favourite kit stays dependable.',
  },
];

export const ABOUT_FOUNDERS: FounderProfile[] = [
  {
    id: 'founder-1',
    name: 'Elena Nikolova',
    role: 'CO-FOUNDER & CEO',
    bio: 'Leads long-term product direction and European textile partnerships.',
    image: '/assets/about/founders/Elena-Nikolova.webp',
  },
  {
    id: 'founder-2',
    name: 'Kalina Stoyanova',
    role: 'CO-FOUNDER & HEAD OF DESIGN',
    bio: 'Shapes signature seamless compression patterns and studio silhouettes.',
    image: '/assets/about/founders/Kalina-Stoyanova.webp',
  },
  {
    id: 'founder-3',
    name: 'Martin Petrov',
    role: 'CO-FOUNDER & BIOMECHANICS LEAD',
    bio: 'Runs 100-hour wear-trial protocols across heavy strength and conditioning.',
    image: '/assets/about/founders/Martin-Petrov.webp',
  },
  {
    id: 'founder-4',
    name: 'Victor Georgiev',
    role: 'CO-FOUNDER & PRODUCT DIRECTOR',
    bio: 'Built our direct-to-athlete platform and regional fulfillment network.',
    image: '/assets/about/founders/Victor-Georgiev.webp',
  },
];
