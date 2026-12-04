/** GYMFRESH Lite storefront showcase by VB CREATIVE / Васил Бенков (Vasil Benkov). All rights reserved. */

export interface PromoCodeConfig {
  code: string;
  type: 'percentage' | 'fixed' | 'free_shipping';
  value: number;
  minOrderAmount?: number;
  description: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: NavLinkItem[];
}

export interface SiteConfig {
  proUpgradeUrl: string;
  store: {
    name: string;
    tagline: string;
    description: string;
    url: string;
    logo: {
      text: string;
      icon: string;
      whiteIcon: string;
      favicon: string;
    };
  };
  commerce: {
    currency: string;
    currencyCode: string;
    currencyPlacement: 'before' | 'after';
    freeShippingThreshold: number;
    shippingFee: number;
    standardShippingPrice: number;
    expressShippingPrice: number;
    officeDeliveryPrice: number;
    promoCodes: Record<string, PromoCodeConfig>;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    workingHours: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
    twitter: string;
    youtube: string;
  };
  announcement: {
    enabled: boolean;
    messages: string[];
    autoplaySpeed: number;
  };
  navigation: {
    headerLinks: NavLinkItem[];
    footerSections: FooterSection[];
  };
  theme: {
    primaryColor: string;
    accentColor: string;
  };
  features: {
    enableWishlist: boolean;
    enableQuickAdd: boolean;
    enableQuickView: boolean;
    enableReviews: boolean;
    enablePromoBanners: boolean;
    enableSearch: boolean;
    enableCouponsDrawer: boolean;
    enableLoyaltyCoins: boolean;
    ENABLE_GEO_LOCATION: boolean;
    ENABLE_REVIEWS: boolean;
  };
}

export const siteConfig: SiteConfig = {
  proUpgradeUrl: 'https://themes.cardecal.eu/gymfresh',
  store: {
    name: 'GYMFRESH',
    tagline: 'HIGH PERFORMANCE ATHLETIC WEAR',
    description:
      'GYMFRESH Lite Showcase — Header, responsive athletic storefront landing experience, and footer by VB CREATIVE.',
    url: 'https://gymfresh-lite.cardecal.eu',
    logo: {
      text: 'GYMFRESH',
      icon: '/assets/icons/svg/logo.svg',
      whiteIcon: '/assets/icons/svg/logo.svg',
      favicon: '/assets/favicon.ico',
    },
  },
  commerce: {
    currency: '€',
    currencyCode: 'EUR',
    currencyPlacement: 'after',
    freeShippingThreshold: 75.0,
    shippingFee: 4.99,
    standardShippingPrice: 4.99,
    expressShippingPrice: 8.99,
    officeDeliveryPrice: 3.99,
    promoCodes: {},
  },
  contact: {
    email: 'vbcreative@cardecal.eu',
    phone: '+359 888 123 456',
    address: 'Sofia, Bulgaria',
    workingHours: 'Mon - Fri: 09:00 - 18:00 EET',
  },
  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com',
    twitter: 'https://twitter.com',
    youtube: 'https://youtube.com',
  },
  announcement: {
    enabled: true,
    messages: [
      'FREE SHIPPING AND RETURNS OVER 75.00€',
      'GET 10% OFF YOUR ORDER WITH CODE GYMFRESH10',
      'NEW SOFTSENSE™ & VENGEANCE DROPS NOW LIVE',
      'UP TO 30% OFF SELECTED TRAINING ESSENTIALS',
      '30-DAY HASSLE-FREE RETURNS & SIZE EXCHANGES',
    ],
    autoplaySpeed: 3200,
  },
  navigation: {
    headerLinks: [
      { label: 'Featured', href: '#featured-drops' },
      { label: 'Collections', href: '#softsense-collection' },
      { label: 'Trending', href: '#trending-now' },
      { label: 'Pro Edition', href: '#pro-upgrade' },
    ],
    footerSections: [],
  },
  theme: {
    primaryColor: '#000000',
    accentColor: '#dc2626',
  },
  features: {
    enableWishlist: true,
    enableQuickAdd: true,
    enableQuickView: false,
    enableReviews: false,
    enablePromoBanners: true,
    enableSearch: false,
    enableCouponsDrawer: true,
    enableLoyaltyCoins: false,
    ENABLE_GEO_LOCATION: false,
    ENABLE_REVIEWS: false,
  },
};

export function formatPrice(amount: number): string {
  const formatted = amount.toFixed(2);
  if (siteConfig.commerce.currencyPlacement === 'before') {
    return `${siteConfig.commerce.currency}${formatted}`;
  }
  return `${formatted}${siteConfig.commerce.currency}`;
}
