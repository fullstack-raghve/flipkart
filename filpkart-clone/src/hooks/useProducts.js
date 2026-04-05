import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProducts, searchProducts, getProductsByCategory } from '../lib/api';

const STALE_TIME = 5 * 60 * 1000; // 5 minutes
const PAGE_SIZE = 20;

/**
 * Fetch product list with support for search, category filter, sort, pagination,
 * and client-side price + rating filtering.
 */
export function useProducts({
  q = '',
  category = '',
  sort = '',
  page = 1,
  minPrice = '',
  maxPrice = '',
  minRating = '',
} = {}) {
  const hasClientFilter = minRating !== '' || minPrice !== '' || maxPrice !== '';

  // When client-side filters are active, fetch a large batch so nothing is missed
  const limit = hasClientFilter ? 100 : PAGE_SIZE;
  const skip = hasClientFilter ? 0 : (page - 1) * PAGE_SIZE;

  const [sortBy = '', order = 'asc'] = sort ? sort.split('-') : [];

  const queryKey = ['products', { q, category, sort, page, minPrice, maxPrice, minRating }];

  const queryFn = () => {
    if (q) return searchProducts({ q, limit, skip });
    if (category) return getProductsByCategory(category, { limit, skip });
    return getProducts({ limit, skip, sortBy, order });
  };

  const { data: rawData, ...rest } = useQuery({
    queryKey,
    queryFn,
    staleTime: STALE_TIME,
    placeholderData: (prev) => prev,
  });

  // Client-side filter helpers
  const applyFilters = (list) => {
    let out = list;
    if (minRating !== '') out = out.filter((p) => p.rating >= Number(minRating));
    if (minPrice !== '') out = out.filter((p) => p.price >= Number(minPrice));
    if (maxPrice !== '') out = out.filter((p) => p.price <= Number(maxPrice));
    return out;
  };

  const products = useMemo(() => {
    if (!rawData?.products) return [];
    const filtered = applyFilters(rawData.products);
    if (hasClientFilter) {
      const start = (page - 1) * PAGE_SIZE;
      return filtered.slice(start, start + PAGE_SIZE);
    }
    return filtered;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawData, minRating, minPrice, maxPrice, page, hasClientFilter]);

  const total = useMemo(() => {
    if (!rawData?.products) return rawData?.total ?? 0;
    if (!hasClientFilter) return rawData.total ?? 0;
    return applyFilters(rawData.products).length;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawData, minRating, minPrice, maxPrice, hasClientFilter]);

  return { ...rest, data: { products, total } };
}

/**
 * Fetch all categories (cached long-term).
 */
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => import('../lib/api').then((m) => m.getCategories()),
    staleTime: 30 * 60 * 1000,
  });
}
