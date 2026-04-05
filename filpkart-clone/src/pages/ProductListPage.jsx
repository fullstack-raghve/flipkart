import { useEffect, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useUrlFilters } from '../hooks/useUrlFilters';
import { useDebounce } from '../hooks/useDebounce';
import { ProductGrid } from '../components/product/ProductGrid';
import { FilterSidebar } from '../components/filters/FilterSidebar';
import { SortDropdown } from '../components/filters/SortDropdown';
import { ActiveFilters } from '../components/filters/ActiveFilters';

const PAGE_SIZE = 20;

/**
 * Product Listing Page — ALL state (search, filters, sort, page) lives in the URL.
 * Filters are shareable, back-button preserves state, no useState for filter values.
 */
export function ProductListPage() {
  const { filters, setFilter, setFilters, resetFilters } = useUrlFilters();
  const { q, category, sort, page, minPrice, maxPrice, minRating } = filters;

  // Local state ONLY for the input value — debounced before writing to URL
  const [searchInput, setSearchInput] = useState(q);
  const debouncedSearch = useDebounce(searchInput, 350);

  // Sync debounced search to URL
  useEffect(() => {
    setFilter('q', debouncedSearch);
  }, [debouncedSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep local input in sync when URL changes (e.g., back button)
  useEffect(() => {
    setSearchInput(q);
  }, [q]);

  const { data, isLoading, isFetching, error } = useProducts({
    q,
    category,
    sort,
    page,
    minPrice,
    maxPrice,
    minRating,
  });

  const products = data?.products ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  useEffect(() => {
    const parts = [];
    if (q) parts.push(`"${q}"`);
    if (category) parts.push(category.replace(/-/g, ' '));
    document.title = parts.length
      ? `${parts.join(' in ')} — Flipkart`
      : 'All Products — Flipkart';
  }, [q, category]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
      {/* Page heading */}
      <div className="mb-3 flex items-center justify-between">
        <h1 className="text-base font-semibold text-gray-700">
          {q
            ? `Search results for "${q}"`
            : category
            ? category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
            : 'All Products'}
          {!isLoading && total > 0 && (
            <span className="text-flipkart-gray-dark font-normal ml-2 text-sm">
              ({total.toLocaleString('en-IN')} results)
            </span>
          )}
        </h1>

        {/* Sort — desktop */}
        <div className="hidden sm:block">
          <SortDropdown value={sort} onChange={(v) => setFilter('sort', v)} />
        </div>
      </div>

      {/* Active filter pills */}
      <ActiveFilters
        filters={filters}
        onRemove={(key) => setFilter(key, '')}
        onReset={resetFilters}
      />

      <div className="flex gap-4">
        {/* Filter sidebar — visible on md+ */}
        <div className="hidden md:block w-56 flex-shrink-0">
          <FilterSidebar filters={filters} onFilter={setFilter} />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Inline search bar */}
          <div className="relative mb-4">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </div>
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={category ? `Search in ${category.replace(/-/g, ' ')}…` : 'Search products…'}
              className="w-full pl-9 pr-4 py-2 border border-flipkart-border rounded-lg text-sm outline-none focus:border-flipkart-blue bg-white transition-colors"
              aria-label="Search within listing"
              autoComplete="off"
            />
          </div>

          {/* Sort — mobile */}
          <div className="sm:hidden mb-3">
            <SortDropdown value={sort} onChange={(v) => setFilter('sort', v)} />
          </div>

          {/* Loading indicator while re-fetching (not initial load) */}
          {isFetching && !isLoading && (
            <div className="text-xs text-flipkart-blue font-medium mb-2 animate-pulse">
              Updating results…
            </div>
          )}

          <ProductGrid
            products={products}
            isLoading={isLoading}
            error={error}
          />

          {/* Pagination */}
          {totalPages > 1 && !isLoading && (
            <div
              className="flex items-center justify-center gap-2 mt-6"
              role="navigation"
              aria-label="Pagination"
            >
              <button
                onClick={() => setFilter('page', page - 1)}
                disabled={page <= 1}
                className="px-3 py-1.5 rounded border border-flipkart-border text-sm font-medium text-gray-700 hover:bg-flipkart-gray disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous page"
              >
                ← Prev
              </button>

              {/* Page numbers — show up to 7 around current */}
              {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                const pageNum =
                  totalPages <= 7
                    ? i + 1
                    : Math.max(1, Math.min(totalPages - 6, page - 3)) + i;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setFilter('page', pageNum)}
                    aria-current={pageNum === page ? 'page' : undefined}
                    className={`w-9 h-9 rounded text-sm font-medium transition-colors ${
                      pageNum === page
                        ? 'bg-flipkart-blue text-white'
                        : 'border border-flipkart-border text-gray-700 hover:bg-flipkart-gray'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => setFilter('page', page + 1)}
                disabled={page >= totalPages}
                className="px-3 py-1.5 rounded border border-flipkart-border text-sm font-medium text-gray-700 hover:bg-flipkart-gray disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Next page"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
