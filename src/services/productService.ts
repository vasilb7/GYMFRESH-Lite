import { LocaleCode } from '@/lib/i18n';
import {
  DISCOVER_CATEGORIES,
  EXCLUSIVE_COLLECTION,
  FEATURED_PRODUCT_IDS,
  MOCK_PRODUCTS,
  NEW_ARRIVAL_PRODUCT_IDS,
  SOFTSENSE_PRODUCT_IDS,
} from '@/data/mockProducts';
import { DiscoverCategory, ExclusiveCollection, Product } from '@/types/product';

function pickProductsByIds(ids: string[]): Product[] {
  const map = new Map(MOCK_PRODUCTS.map((p) => [p.id, p]));
  return ids.map((id) => map.get(id)).filter((p): p is Product => Boolean(p));
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return pickProductsByIds(FEATURED_PRODUCT_IDS);
}

export async function getSoftsenseProducts(): Promise<Product[]> {
  return pickProductsByIds(SOFTSENSE_PRODUCT_IDS);
}

export async function getNewArrivals(): Promise<Product[]> {
  return pickProductsByIds(NEW_ARRIVAL_PRODUCT_IDS);
}

const DISCOVER_CATEGORY_LOCALIZATIONS: Record<
  Exclude<LocaleCode, 'en'>,
  Record<string, { title: string; subtitle: string; actionText: string; tag: string }>
> = {
  bg: {
    'cat-leggings': {
      title: 'ИЗВАЯНИ КЛИНОВЕ',
      subtitle: 'Безшевно оформление и кройка с висока талия за тежки серии',
      actionText: 'ВИЖ КЛИНОВЕ',
      tag: 'БЕСТСЕЛЪР',
    },
    'cat-hoodies': {
      title: 'СУИЧЪРИ И ЯКЕТА',
      subtitle: 'Плътни слоеве за загрявка и почивни дни извън залата',
      actionText: 'ВИЖ СУИЧЪРИ',
      tag: 'ПЛЪТНА МАТЕРИЯ',
    },
    'cat-bras': {
      title: 'СПОРТНИ БЮСТИЕТА',
      subtitle: 'Целенасочена поддръжка с дишащи мрежести панели',
      actionText: 'ВИЖ БЮСТИЕТА',
      tag: 'ВИСОКА ПОДДРЪЖКА',
    },
    'cat-shorts': {
      title: 'ТРЕНИРОВЪЧНИ КЪСИ ПАНТАЛОНИ',
      subtitle: 'Безшевни модели без преден шев за максимален комфорт',
      actionText: 'ВИЖ ПАНТАЛОНИ',
      tag: 'БЕЗ ДРАЗНЕНЕ',
    },
    'cat-tanks': {
      title: 'ТОПОВЕ И ТЕНИСКИ',
      subtitle: 'Отвеждащи влагата кропове и овърсайз модели',
      actionText: 'ВИЖ ТОПОВЕ',
      tag: 'ДИШАЩИ',
    },
    'cat-outerwear': {
      title: 'БОДИТА И КОМПЛЕКТИ',
      subtitle: 'Съчетани оребрени гащеризони и оформящи сетове',
      actionText: 'ВИЖ СЕТОВЕ',
      tag: 'НОВА КОЛЕКЦИЯ',
    },
  },
  pl: {
    'cat-leggings': {
      title: 'MODELUJĄCE LEGGINSY',
      subtitle: 'Bezszwowe wsparcie i wysoki stan stworzone do ciężkich serii',
      actionText: 'ZOBACZ LEGGINSY',
      tag: 'BESTSELLER',
    },
    'cat-hoodies': {
      title: 'BLUZY I KURTKI',
      subtitle: 'Grubsze warstwy na rozgrzewkę i dni regeneracji poza siłownią',
      actionText: 'ZOBACZ BLUZY',
      tag: 'GRUBA BAWEŁNA',
    },
    'cat-bras': {
      title: 'STANIKI SPORTOWE',
      subtitle: 'Dopasowane wsparcie z oddychającymi panelami',
      actionText: 'ZOBACZ STANIKI',
      tag: 'MOCNE WSPARCIE',
    },
    'cat-shorts': {
      title: 'SZORTY TRENINGOWE',
      subtitle: 'Bezszwowe szorty kolarskie bez przedniego szwu',
      actionText: 'ZOBACZ SZORTY',
      tag: 'ZERO OTARĆ',
    },
    'cat-tanks': {
      title: 'TOPY I T-SHIRTY',
      subtitle: 'Odprowadzające wilgoć topy i koszulki oversize',
      actionText: 'ZOBACZ TOPY',
      tag: 'ODDYCHAJĄCE',
    },
    'cat-outerwear': {
      title: 'BODY I ZESTAWY',
      subtitle: 'Dopasowane prążkowane kombinezony i modelujące zestawy',
      actionText: 'ZOBACZ ZESTAWY',
      tag: 'NOWOŚĆ',
    },
  },
};

export function getDiscoverCategoriesSync(locale: LocaleCode = 'en'): DiscoverCategory[] {
  if (locale === 'en') return DISCOVER_CATEGORIES;
  const map = DISCOVER_CATEGORY_LOCALIZATIONS[locale];
  return DISCOVER_CATEGORIES.map((c) => {
    const tr = map[c.id];
    return tr ? { ...c, ...tr } : c;
  });
}

export async function getDiscoverCategories(
  locale: LocaleCode = 'en'
): Promise<DiscoverCategory[]> {
  return getDiscoverCategoriesSync(locale);
}

export async function getExclusiveCollection(): Promise<ExclusiveCollection> {
  return EXCLUSIVE_COLLECTION;
}
