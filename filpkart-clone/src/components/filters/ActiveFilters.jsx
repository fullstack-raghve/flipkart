/**
 * Pill chips showing currently active filters.
 * Clicking × removes that individual filter.
 */
export function ActiveFilters({ filters, onRemove, onReset }) {
  const active = Object.entries(filters).filter(([key, val]) => {
    if (key === 'page') return false;
    return val !== '' && val !== null && val !== undefined && val !== 1;
  });

  if (active.length === 0) return null;

  const labels = {
    q: 'Search',
    category: 'Category',
    minPrice: 'Min Price',
    maxPrice: 'Max Price',
    minRating: 'Rating',
    sort: 'Sort',
  };

  const formatValue = (key, val) => {
    if (key === 'minRating') return `${val}★ & above`;
    if (key === 'minPrice' || key === 'maxPrice') return `₹${(val * 83).toLocaleString('en-IN')}`;
    if (key === 'sort') {
      const map = {
        'price-asc': 'Price ↑',
        'price-desc': 'Price ↓',
        'rating-desc': 'Top Rated',
        'discountPercentage-desc': 'Discount',
      };
      return map[val] ?? val;
    }
    return val;
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <span className="text-xs text-flipkart-gray-dark font-medium">Filters:</span>
      {active.map(([key, val]) => (
        <button
          key={key}
          onClick={() => onRemove(key)}
          className="inline-flex items-center gap-1 bg-blue-50 text-flipkart-blue text-xs font-medium px-2 py-1 rounded-full hover:bg-blue-100 transition-colors"
          aria-label={`Remove ${labels[key] ?? key} filter`}
        >
          <span>{labels[key] ?? key}: {formatValue(key, val)}</span>
          <span className="text-xs leading-none" aria-hidden="true">×</span>
        </button>
      ))}
      {active.length > 1 && (
        <button
          onClick={onReset}
          className="text-xs text-flipkart-red hover:underline font-medium"
        >
          Clear all
        </button>
      )}
    </div>
  );
}
