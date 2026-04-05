import { useState } from 'react';
import { cn } from '../../lib/utils';

const FALLBACK = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect width="200" height="200" fill="%23f1f3f6"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23878787" font-size="14"%3ENo Image%3C/text%3E%3C/svg%3E';

/**
 * Image with:
 * - Lazy/eager loading toggle
 * - Graceful fallback on error
 * - Fade-in once loaded
 * - Explicit aspect ratio to prevent CLS
 */
export function LazyImage({
  src,
  alt,
  className,
  eager = false,
  aspectRatio = '1 / 1',
  ...props
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div
      className={cn('overflow-hidden bg-flipkart-gray', className)}
      style={{ aspectRatio }}
    >
      <img
        src={error ? FALLBACK : src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchpriority={eager ? 'high' : undefined}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={cn(
          'w-full h-full object-contain transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0'
        )}
        {...props}
      />
    </div>
  );
}
