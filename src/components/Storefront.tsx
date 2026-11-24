'use client';

import React from 'react';
import { StoreHeader } from '@/components/StoreHeader';
import { Hero } from '@/components/Hero';
import { TrustBar } from '@/components/TrustBar';
import { ProductSection } from '@/components/ProductSection';
import { SplitBanners } from '@/components/SplitBanners';
import { CategoryShowcase } from '@/components/CategoryShowcase';
import { PromoDiscountBanner } from '@/components/PromoDiscountBanner';
import { TrendingRightNow } from '@/components/TrendingRightNow';
import { HowDoYouTrain } from '@/components/HowDoYouTrain';
import { WaitTheresMore } from '@/components/WaitTheresMore';
import { ExploreCategoriesSlider } from '@/components/ExploreCategoriesSlider';
import { TrustProcessCollage } from '@/components/TrustProcessCollage';
import { Footer } from '@/components/Footer';
import { useStore } from '@/context/StoreContext';
import { Product, DiscoverCategory } from '@/types/product';
import { LocaleCode } from '@/lib/i18n';

interface StorefrontProps {
  initialLocale: LocaleCode;
  initialFeaturedProducts: Product[];
  initialSoftsenseProducts: Product[];
  initialNewArrivals: Product[];
  initialDiscoverCategories: DiscoverCategory[];
}

export const Storefront: React.FC<StorefrontProps> = ({
  initialLocale,
  initialFeaturedProducts,
  initialSoftsenseProducts,
  initialNewArrivals,
  initialDiscoverCategories,
}) => {
  const {
    cartCount,
    wishlistCount,
    wishlistIds,
    setIsMenuOpen,
    setIsSearchOpen,
    setIsCartOpen,
    addToCart,
    toggleWishlist,
    setQuickAddProduct,
    notifyProFeature,
    scrollTo,
    t,
  } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-white text-black font-sans antialiased">
      <StoreHeader
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={notifyProFeature}
        onOpenUser={notifyProFeature}
        cartCount={cartCount}
        wishlistCount={wishlistCount}
      />

      <main id="main-content" className="flex-1">
        <Hero
          onShopCollection={() => scrollTo('featured-drops')}
          onSeeWhatsNew={() => scrollTo('new-arrivals')}
        />

        <TrustBar />

        <ProductSection
          id="featured-drops"
          title={t.home.featuredItemsTitle}
          actionText={t.home.seeMore}
          onActionClick={notifyProFeature}
          products={initialFeaturedProducts}
          wishlistIds={wishlistIds}
          onToggleWishlist={toggleWishlist}
          onAddToCart={addToCart}
          onOpenQuickAdd={(product, color) => setQuickAddProduct({ product, color })}
          className="pt-8 sm:pt-12 pb-6 sm:pb-8"
        />

        <SplitBanners />

        <CategoryShowcase
          initialCategories={initialDiscoverCategories}
          initialLocale={initialLocale}
        />

        <PromoDiscountBanner />

        <ProductSection
          id="softsense-collection"
          title={t.home.newDropsTitle}
          actionText={t.common.viewAll}
          onActionClick={notifyProFeature}
          products={initialSoftsenseProducts}
          wishlistIds={wishlistIds}
          onToggleWishlist={toggleWishlist}
          onAddToCart={addToCart}
          onOpenQuickAdd={(product, color) => setQuickAddProduct({ product, color })}
          className="py-8 sm:py-12"
        />

        <ProductSection
          id="new-arrivals"
          title={t.home.newArrivalsTitle}
          actionText={t.home.seeAll}
          onActionClick={notifyProFeature}
          products={initialNewArrivals}
          wishlistIds={wishlistIds}
          onToggleWishlist={toggleWishlist}
          onAddToCart={addToCart}
          onOpenQuickAdd={(product, color) => setQuickAddProduct({ product, color })}
          className="pt-2 pb-12 sm:pb-16"
        />

        <div id="trending-now">
          <TrendingRightNow />
        </div>

        <HowDoYouTrain onSelectCategory={notifyProFeature} />

        <WaitTheresMore onSelectCategory={notifyProFeature} />

        <ExploreCategoriesSlider />

        <TrustProcessCollage />
      </main>

      <Footer />
    </div>
  );
};
