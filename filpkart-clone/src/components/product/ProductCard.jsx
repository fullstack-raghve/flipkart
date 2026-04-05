import { memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { LazyImage } from '../ui/LazyImage';
import { StarRating } from '../ui/StarRating';
import { Badge } from '../ui/Badge';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../lib/utils';
import { getProduct } from '../../lib/api';

/**
 * Product card matching Flipkart's design.
 * Wrapped in React.memo — only re-renders when the product prop actually changes.
 * Combined with useCallback on handlers, this prevents cascading re-renders
 * across an entire 20-card grid when unrelated state (filters, sort) changes.
 */
export const ProductCard = memo(function ProductCard({ product }) {
  const { id, title, thumbnail, price, discountPercentage, rating, stock, brand } = product;
  const { addToCart, isInCart } = useCart();
  const queryClient = useQueryClient();

  const discountedPrice = Math.round(price * (1 - discountPercentage / 100));
  const inCart = isInCart(id);

  // Prefetch product detail on hover — makes navigation feel instant
  const handleMouseEnter = useCallback(() => {
    queryClient.prefetchQuery({
      queryKey: ['product', id],
      queryFn: () => getProduct(id),
      staleTime: 10 * 60 * 1000,
    });
  }, [id, queryClient]);

  const handleAddToCart = useCallback(
    (e) => {
      e.preventDefault(); // Don't navigate when clicking the button
      addToCart({ id, title, thumbnail, price: discountedPrice, discountPercentage, brand });
    },
    [id, title, thumbnail, discountedPrice, discountPercentage, brand, addToCart]
  );

  return (
    <Link
      to={`/products/${id}`}
      className="group bg-white rounded shadow-card hover:shadow-card-hover transition-shadow duration-200 flex flex-col overflow-hidden cursor-pointer"
      onMouseEnter={handleMouseEnter}
      aria-label={title}
    >
      {/* Product image */}
      <div className="relative p-2">
        <LazyImage
          src={thumbnail}
          alt={title}
          className="w-full"
          aspectRatio="1 / 1"
        />
        {discountPercentage >= 5 && (
          <Badge
            variant="red"
            className="absolute top-2 left-2"
          >
            {Math.round(discountPercentage)}% off
          </Badge>
        )}
        {stock === 0 && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="text-sm font-semibold text-gray-500">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Info section */}
      <div className="px-3 pb-3 flex flex-col flex-1">
        {/* Brand */}
        {brand && (
          <p className="text-xs text-flipkart-gray-dark uppercase tracking-wide mb-0.5 line-clamp-1">
            {brand}
          </p>
        )}

        {/* Title */}
        <p className="text-sm text-gray-800 font-medium line-clamp-2 mb-1.5 leading-snug">
          {title}
        </p>

        {/* Rating */}
        <div className="mb-2">
          <StarRating rating={rating} count={Math.floor(rating * 100)} />
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mt-auto">
          <span className="text-base font-bold text-gray-900">
            {formatPrice(discountedPrice)}
          </span>
          {discountPercentage >= 5 && (
            <span className="text-xs text-flipkart-gray-dark line-through">
              {formatPrice(price)}
            </span>
          )}
        </div>

        {/* Add to cart button */}
        <button
          onClick={handleAddToCart}
          disabled={stock === 0}
          className={`mt-2 w-full py-1.5 rounded text-sm font-semibold transition-colors ${
            inCart
              ? 'bg-green-100 text-flipkart-green border border-flipkart-green'
              : 'bg-flipkart-yellow text-white hover:bg-yellow-500 active:bg-yellow-600'
          } disabled:opacity-40 disabled:cursor-not-allowed`}
          aria-label={inCart ? 'Added to cart' : `Add ${title} to cart`}
        >
          {inCart ? '✓ Added' : 'Add to Cart'}
        </button>
      </div>
    </Link>
  );
});
