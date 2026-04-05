import { useEffect } from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { CategoryNav } from '../components/home/CategoryNav';
import { CategoryCards } from '../components/home/CategoryCards';
import { FlashDeals } from '../components/home/FlashDeals';
import { ProductSection } from '../components/home/ProductSection';

export function HomePage() {
  useEffect(() => {
    document.title = 'Flipkart — India\'s Fashion, Electronics & More';
  }, []);

  return (
    <div>
      {/* LCP element: hero banner renders immediately */}
      <HeroBanner />

      {/* Category navigation strip */}
      <CategoryNav />

      {/* Visual category cards grid */}
      <CategoryCards />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 space-y-4">
        {/* Flash Deals (highest discount products) */}
        <FlashDeals />

        {/* Product sections by category */}
        <ProductSection
          title="Bestselling Smartphones"
          category="smartphones"
        />
        <ProductSection
          title="Top Laptops"
          category="laptops"
        />
        <ProductSection
          title="Fashion Picks"
          category="mens-shirts"
        />
        <ProductSection
          title="Beauty & Skincare"
          category="beauty"
        />
        <ProductSection
          title="Home & Furniture"
          category="furniture"
        />
      </div>
    </div>
  );
}
