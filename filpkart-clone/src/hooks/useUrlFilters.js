import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * Read and write all product filter state from/to the URL.
 *
 * URL schema:
 *   /products?q=laptop&category=smartphones&minPrice=100&maxPrice=500&sort=price-asc&page=2
 *
 * Using `replace: true` to avoid polluting history with every keystroke.
 */
export function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    q: searchParams.get('q') || '',
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : '',
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : '',
    minRating: searchParams.get('minRating') ? Number(searchParams.get('minRating')) : '',
    sort: searchParams.get('sort') || '',
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
  };

  const setFilter = useCallback(
    (key, value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value === '' || value === null || value === undefined) {
            next.delete(key);
          } else {
            next.set(key, String(value));
          }
          // Reset page to 1 when any filter (other than page itself) changes
          if (key !== 'page') {
            next.delete('page');
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const setFilters = useCallback(
    (updates) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(updates).forEach(([key, value]) => {
            if (value === '' || value === null || value === undefined) {
              next.delete(key);
            } else {
              next.set(key, String(value));
            }
          });
          next.delete('page');
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  return { filters, setFilter, setFilters, resetFilters };
}
