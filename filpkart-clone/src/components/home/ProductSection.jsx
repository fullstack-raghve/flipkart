import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProductsByCategory } from '../../lib/api';
import { ProductCard } from '../product/ProductCard';
import { ProductCardSkeleton } from '../product/ProductCardSkeleton';
import { range } from '../../lib/utils';

/**
 * A horizontal product section for the home page.
 * Shows 6 products from a given category with a "View All" link.
 */
export function ProductSection({ title, category, viewAllHref }) {
  const { data, isLoading } = useQuery({
    queryKey: ['products', 'section', category],
    queryFn: () => getProductsByCategory(category, { limit: 6 }),
    staleTime: 5 * 60 * 1000,
  });

  const products = data?.products ?? [];

  return (
    <section className="bg-white rounded shadow-card overflow-hidden" aria-label={title}>
      {/* Section header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <Link
          to={viewAllHref ?? `/products?category=${category}`}
          className="text-sm font-medium text-flipkart-blue hover:underline"
        >
          View All →
        </Link>
      </div>

      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {isLoading
            ? range(6).map((i) => <ProductCardSkeleton key={i} />)
            : products.slice(0, 6).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
        </div>
      </div>
    </section>
  );
}
