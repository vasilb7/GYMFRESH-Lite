import { Product } from '@/types/product';

export type ProductBadgeKind = 'promotion' | 'marketing' | 'attribute';

export interface ProductBadgeDescriptor {
  id: string;
  label: string;
  kind: ProductBadgeKind;
  tone: 'red' | 'white';
  icon?: 'heart' | 'ok';
}

const IGNORED_NON_MARKETING_BADGES = new Set([
  'softsense',
  'heavy cotton',
  'sculpt fit',
  'made for the studio',
]);

function mapMarketingLabel(raw: string): ProductBadgeDescriptor | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();

  if (IGNORED_NON_MARKETING_BADGES.has(lower)) {
    return null;
  }

  if (lower === 'promotion' || lower === 'promo') {
    return {
      id: 'promotion',
      label: 'PROMOTION',
      kind: 'promotion',
      tone: 'red',
    };
  }

  if (lower === 'unisex') {
    return {
      id: 'unisex',
      label: 'Unisex',
      kind: 'attribute',
      tone: 'white',
    };
  }

  if (lower === 'premium') {
    return {
      id: 'premium',
      label: 'Premium',
      kind: 'marketing',
      tone: 'white',
    };
  }

  if (lower === 'favorite brands') {
    return {
      id: 'favorite-brands',
      label: 'Favorite Brands',
      kind: 'marketing',
      tone: 'white',
      icon: 'heart',
    };
  }

  if (lower === 'our picks') {
    return {
      id: 'our-picks',
      label: 'Our Picks',
      kind: 'marketing',
      tone: 'white',
      icon: 'ok',
    };
  }

  return {
    id: lower.replace(/[^a-z0-9]+/g, '-'),
    label: trimmed,
    kind: 'marketing',
    tone: 'white',
  };
}

export function resolveAllProductBadges(product: Product): ProductBadgeDescriptor[] {
  const result: ProductBadgeDescriptor[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: ProductBadgeDescriptor | null) => {
    if (!item || seen.has(item.id)) return;
    seen.add(item.id);
    result.push(item);
  };

  const hasDiscount =
    product.badgeType === 'discount' ||
    Boolean(product.originalPrice && product.originalPrice > product.price);

  if (hasDiscount) {
    pushUnique({
      id: 'promotion',
      label: 'PROMOTION',
      kind: 'promotion',
      tone: 'red',
    });
  }

  if (product.marketingBadges && product.marketingBadges.length > 0) {
    for (const label of product.marketingBadges) {
      pushUnique(mapMarketingLabel(label));
    }
  } else if (product.badge && product.badgeType !== 'discount') {
    pushUnique(mapMarketingLabel(product.badge));
  }

  return result;
}

/**
 * PDL / PLP cards only display promotional and marketing badges.
 */
export function getPdlBadges(product: Product): ProductBadgeDescriptor[] {
  return resolveAllProductBadges(product).filter(
    (b) => b.kind === 'promotion' || b.kind === 'marketing'
  );
}

/**
 * PDP first-image badges include promotions, marketing tags, and attributes (e.g. Unisex).
 */
export function getPdpFirstImageBadges(product: Product): ProductBadgeDescriptor[] {
  return resolveAllProductBadges(product);
}
