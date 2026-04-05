import { useState } from 'react';
import { useCategories } from '../../hooks/useProducts';
import { RangeSlider } from '../ui/RangeSlider';
import { Skeleton } from '../ui/Skeleton';
import { range } from '../../lib/utils';

const PRICE_MAX_USD = 2000; // ~₹1,66,000

function FilterSection({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-flipkart-border py-4">
      <button
        className="flex items-center justify-between w-full text-left"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
          {title}
        </span>
        <span className="text-flipkart-gray-dark text-lg leading-none" aria-hidden="true">
          {open ? '−' : '+'}
        </span>
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

export function FilterSidebar({ filters, onFilter }) {
  const { data: categories, isLoading: catsLoading } = useCategories();

  const handleCategory = (slug) => {
    onFilter('category', filters.category === slug ? '' : slug);
  };

  const priceMin = filters.minPrice !== '' ? Number(filters.minPrice) : 0;
  const priceMax = filters.maxPrice !== '' ? Number(filters.maxPrice) : PRICE_MAX_USD;

  const handlePriceChange = ([lo, hi]) => {
    onFilter('minPrice', lo === 0 ? '' : lo);
    onFilter('maxPrice', hi === PRICE_MAX_USD ? '' : hi);
  };

  const formatInr = (usd) => `₹${(usd * 83).toLocaleString('en-IN')}`;

  return (
    <aside className="w-full bg-white rounded shadow-card px-4 sticky top-16 self-start" aria-label="Product filters">
      <div className="py-4 border-b border-flipkart-border">
        <h2 className="text-base font-bold text-gray-900">Filters</h2>
      </div>

      {/* Categories */}
      <FilterSection title="Category">
        {catsLoading
          ? range(5).map((i) => <Skeleton key={i} className="h-4 w-4/5 rounded" />)
          : categories?.map((cat) => {
              const slug = typeof cat === 'string' ? cat : cat.slug;
              const name = typeof cat === 'string' ? cat : cat.name;
              const checked = filters.category === slug;
              return (
                <label key={slug} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleCategory(slug)}
                    className="accent-flipkart-blue w-3.5 h-3.5"
                  />
                  <span className={`text-sm capitalize group-hover:text-flipkart-blue transition-colors ${checked ? 'text-flipkart-blue font-medium' : 'text-gray-700'}`}>
                    {name}
                  </span>
                </label>
              );
            })}
      </FilterSection>

      {/* Price range — dual-thumb slider */}
      <FilterSection title="Price Range" defaultOpen={true}>
        <RangeSlider
          min={0}
          max={PRICE_MAX_USD}
          step={10}
          value={[priceMin, priceMax]}
          onChange={handlePriceChange}
          formatLabel={formatInr}
        />
      </FilterSection>

      {/* Customer rating — wired to minRating URL param */}
      <FilterSection title="Customer Rating" defaultOpen={true}>
        {[4, 3, 2].map((star) => {
          const checked = Number(filters.minRating) === star;
          return (
            <label key={star} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="min-rating"
                checked={checked}
                onChange={() => onFilter('minRating', checked ? '' : star)}
                className="accent-flipkart-blue w-3.5 h-3.5"
              />
              <span className={`text-sm group-hover:text-flipkart-blue transition-colors ${checked ? 'text-flipkart-blue font-medium' : 'text-gray-700'}`}>
                {'★'.repeat(star)}{'☆'.repeat(5 - star)}&nbsp;{star} &amp; above
              </span>
            </label>
          );
        })}
      </FilterSection>
    </aside>
  );
}
