export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  colorName: string;
  colorHex: string;
  slug: string;
  images: string[];
  inStock: boolean;
}

export interface ProductReviewMetricScores {
  quality: number;
  value: number;
  comfort: number;
  sizing: number;
  length: number;
}

export interface ProductReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  title?: string;
  comment: string;
  helpfulCount: number;
  dislikeCount?: number;
  verifiedBuyer?: boolean;
  fitFeedback?: 'Runs Small' | 'True to Size' | 'Runs Large';
  ageRange?: string;
  height?: string;
  bodyType?: string;
  activity?: string;
  workoutFrequency?: string;
  usualSize?: string;
  metricScores?: ProductReviewMetricScores;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  badgeType?: 'new' | 'discount' | 'limited';
  marketingBadges?: string[];
  lowStockBadge?: string;
  sku: string;
  brand: string;
  category: string;
  fit: string;
  features: string[];
  activity: string[];
  collection: string;
  materialTag: string;
  fabricCare: string[];
  tags: string[];
  variants: ProductVariant[];
  sizes: string[];
  outOfStockSizes?: string[];
  images: string[];
  colors: ProductColor[];
  reviews?: ProductReview[];
}

export interface DiscoverCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  actionText: string;
  tag: string;
  filterCategory?: string;
}

export interface ExclusiveCollection {
  brand: string;
  title: string;
  subtitle: string;
  price: number;
  description: string;
  slug: string;
  packshotViews: {
    id: string;
    label: string;
    image: string;
  }[];
  modelImage: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
}

export type ProductSortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';

export interface ProductFilterParams {
  category?: string;
  collection?: string;
  sizes?: string[];
  colors?: string[];
  fit?: string;
  activity?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  query?: string;
}

export interface PaginatedProductsResult {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type PromoTargetType = 'all' | 'category' | 'brand' | 'product';

export interface PromoCode {
  code: string;
  type: 'percentage' | 'fixed' | 'free_shipping';
  value: number;
  minOrderAmount?: number;
  description: string;
  /** Scope targeting: entire cart, category, collection/brand, or specific product */
  targetType?: PromoTargetType;
  targetValue?: string;
  targetLabel?: string;
  brandName?: string;
  /** ISO date string for coupon expiration countdown */
  expiresAt?: string;
  /** Created by user/store owner via coupon builder */
  isCustom?: boolean;
  /** Redeemed using loyalty coins */
  isReward?: boolean;
}

export interface CoinTransaction {
  id: string;
  date: string;
  type: 'earn' | 'redeem';
  amount: number;
  description: string;
  orderId?: string;
  promoCode?: string;
}

export interface CoinsAndPromosState {
  coinsBalance: number;
  transactions: CoinTransaction[];
  customPromos: PromoCode[];
}

export type ShippingMethodType = 'standard' | 'express' | 'office';
export type OrderStatus = 'Processing' | 'Paid' | 'Shipped' | 'Delivered';

export interface ShippingAddress {
  id?: string;
  label?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  addressLine: string;
  postalCode: string;
  deliveryType: 'address' | 'courier_office';
  courierName?: string;
  officeName?: string;
  isDefault?: boolean;
}

export interface OrderItem {
  productId: string;
  slug: string;
  title: string;
  price: number;
  originalPrice?: number;
  fit?: string;
  badge?: string;
  badgeType?: 'new' | 'discount' | 'limited';
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  promoCode?: string;
  shippingMethod: ShippingMethodType;
  shippingCost: number;
  total: number;
  paymentMethod: 'card' | 'cod';
  shippingAddress: ShippingAddress;
}

export type FaqCategory = string;

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}
