import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useCart } from '../hooks/useCart';
import { LazyImage } from '../components/ui/LazyImage';
import { StarRating } from '../components/ui/StarRating';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';
import { formatPrice, range } from '../lib/utils';

function ProductDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-5 gap-6">
      <div className="md:col-span-2">
        <Skeleton className="aspect-square rounded-lg" />
      </div>
      <div className="md:col-span-3 space-y-3">
        <Skeleton className="h-6 w-4/5 rounded" />
        <Skeleton className="h-4 w-2/5 rounded" />
        <Skeleton className="h-8 w-1/3 rounded" />
        <Skeleton className="h-4 w-full rounded" />
        <Skeleton className="h-4 w-5/6 rounded" />
        <Skeleton className="h-4 w-4/6 rounded" />
        <div className="flex gap-3 pt-4">
          <Skeleton className="h-12 w-36 rounded" />
          <Skeleton className="h-12 w-36 rounded" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useProduct(Number(id));
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    if (product) {
      document.title = `${product.title} — Flipkart`;
    }
  }, [product]);

  if (isLoading) return <ProductDetailSkeleton />;

  if (error || !product) {
    return (
      <div className="flex flex-col items-center py-20 text-center px-4">
        <div className="text-6xl mb-4">😕</div>
        <h1 className="text-xl font-semibold text-gray-800 mb-2">Product not found</h1>
        <Link to="/products" className="text-flipkart-blue hover:underline text-sm">
          Browse all products
        </Link>
      </div>
    );
  }

  const {
    title, description, price, discountPercentage,
    rating, stock, brand, category, images, thumbnail,
    reviews,
  } = product;

  const discountedPrice = Math.round(price * (1 - discountPercentage / 100));
  const savings = price - discountedPrice;
  const inCart = isInCart(product.id);

  const handleAddToCart = () => {
    addToCart({ id: product.id, title, thumbnail, price: discountedPrice, discountPercentage, brand });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
      {/* Breadcrumb */}
      <nav className="text-xs text-flipkart-gray-dark mb-4 flex items-center gap-1.5" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-flipkart-blue">Home</Link>
        <span>/</span>
        <Link to={`/products?category=${category}`} className="hover:text-flipkart-blue capitalize">
          {category?.replace(/-/g, ' ')}
        </Link>
        <span>/</span>
        <span className="text-gray-600 line-clamp-1">{title}</span>
      </nav>

      <div className="bg-white rounded shadow-card">
        <div className="grid md:grid-cols-5 gap-0">
          {/* Image panel */}
          <div className="md:col-span-2 p-6 border-b md:border-b-0 md:border-r border-flipkart-border">
            {/* Main image */}
            <div className="aspect-square bg-flipkart-gray rounded-lg overflow-hidden mb-3">
              <img
                src={images?.[0] ?? thumbnail}
                alt={title}
                loading="eager"
                fetchpriority="high"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>

            {/* Thumbnail strip */}
            {images?.length > 1 && (
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {images.slice(0, 5).map((img, i) => (
                  <div
                    key={i}
                    className="w-14 h-14 flex-shrink-0 border-2 border-flipkart-border rounded overflow-hidden bg-flipkart-gray cursor-pointer hover:border-flipkart-blue transition-colors"
                  >
                    <img
                      src={img}
                      alt={`${title} view ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* CTA buttons on desktop */}
            <div className="mt-6 hidden md:flex gap-3">
              <Button
                variant="secondary"
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                aria-label={inCart ? 'Added to cart' : 'Add to cart'}
              >
                🛒 {inCart ? 'Go to Cart' : 'Add to Cart'}
              </Button>
              <Button
                size="lg"
                className="flex-1"
                onClick={handleBuyNow}
              >
                ⚡ Buy Now
              </Button>
            </div>
          </div>

          {/* Details panel */}
          <div className="md:col-span-3 p-6">
            {brand && (
              <p className="text-xs font-semibold text-flipkart-gray-dark uppercase tracking-wider mb-1">
                {brand}
              </p>
            )}

            <h1 className="text-xl font-semibold text-gray-900 leading-snug mb-2">{title}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={rating} count={Math.floor(rating * 200)} />
              {stock <= 5 && stock > 0 && (
                <Badge variant="red">Only {stock} left!</Badge>
              )}
              {stock === 0 && <Badge variant="red">Out of Stock</Badge>}
            </div>

            {/* Price block */}
            <div className="border-t border-b border-flipkart-border py-4 mb-4">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-3xl font-bold text-gray-900">
                  {formatPrice(discountedPrice)}
                </span>
                {discountPercentage >= 1 && (
                  <>
                    <span className="text-base text-flipkart-gray-dark line-through">
                      {formatPrice(price)}
                    </span>
                    <Badge variant="green">
                      {Math.round(discountPercentage)}% off
                    </Badge>
                  </>
                )}
              </div>
              {savings > 0 && (
                <p className="text-sm text-flipkart-green font-medium">
                  You save {formatPrice(savings)} 🎉
                </p>
              )}
            </div>

            {/* Description */}
            <div className="mb-5">
              <h2 className="text-sm font-semibold text-gray-800 mb-1.5">Description</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
            </div>

            {/* Offers */}
            <div className="bg-flipkart-gray rounded p-3 mb-5">
              <p className="text-sm font-semibold text-gray-800 mb-2">Available Offers</p>
              <ul className="space-y-1.5">
                <li className="text-sm text-gray-700 flex gap-2">
                  <span className="text-flipkart-green font-bold">✦</span>
                  10% instant discount on Flipkart Axis Bank Credit Card
                </li>
                <li className="text-sm text-gray-700 flex gap-2">
                  <span className="text-flipkart-green font-bold">✦</span>
                  5% cashback on Flipkart UPI transactions
                </li>
                <li className="text-sm text-gray-700 flex gap-2">
                  <span className="text-flipkart-green font-bold">✦</span>
                  Free Delivery on orders above ₹499
                </li>
              </ul>
            </div>

            {/* CTA buttons on mobile */}
            <div className="flex gap-3 md:hidden">
              <Button
                variant="secondary"
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={stock === 0}
              >
                🛒 {inCart ? 'Go to Cart' : 'Add to Cart'}
              </Button>
              <Button
                size="lg"
                className="flex-1"
                onClick={handleBuyNow}
                disabled={stock === 0}
              >
                ⚡ Buy Now
              </Button>
            </div>
          </div>
        </div>

        {/* Reviews section */}
        {reviews?.length > 0 && (
          <div className="border-t border-flipkart-border p-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">
              Ratings & Reviews
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {reviews.map((review, i) => (
                <div key={i} className="border border-flipkart-border rounded p-3">
                  <div className="flex items-center gap-2 mb-1.5">
                    <StarRating rating={review.rating} />
                    <span className="text-sm font-semibold text-gray-800">
                      {review.reviewerName}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
