import { useQuery } from '@tanstack/react-query';
import { getProduct } from '../lib/api';

/**
 * Fetch a single product by ID.
 * Leverages React Query's cache — if the product was already in the list,
 * the detail page may render instantly.
 */
export function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
    staleTime: 10 * 60 * 1000, // 10 minutes
    enabled: !!id,
  });
}
