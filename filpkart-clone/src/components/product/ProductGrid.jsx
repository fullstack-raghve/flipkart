import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './ProductCardSkeleton';
import { range } from '../../lib/utils';

/**
 * Responsive product grid.
 * Shows skeletons during loading, error message on failure,
 * empty state when no results found.
 */
export function ProductGrid({ products, isLoading, error, skeletonCount = 20 }) {
  if (error) {
    return (
      <div className="flex flex-col items-center py-16 text-center px-4">
        <div className="text-5xl mb-3">😕</div>
        <p className="text-gray-600 font-medium mb-1">Failed to load products</p>
        <p className="text-sm text-flipkart-gray-dark">{error.message}</p>
      </div>
    );
  }

  if (!isLoading && products?.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center px-4">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-lg font-semibold text-gray-700 mb-1">No products found</p>
        <p className="text-sm text-flipkart-gray-dark">Try different search terms or filters</p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"
      role="list"
      aria-label="Product listing"
    >
      {isLoading
        ? range(skeletonCount).map((i) => (
            <div key={i} role="listitem">
              <ProductCardSkeleton />
            </div>
          ))
        : products.map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard product={product} />
            </div>
          ))}
    </div>
  );
}
