import { Link } from 'react-router-dom';
import { useCategories } from '../../hooks/useProducts';
import { Skeleton } from '../ui/Skeleton';
import { range } from '../../lib/utils';

const CATEGORY_ICONS = {
  smartphones: '📱',
  laptops: '💻',
  tablets: '📲',
  'mens-watches': '⌚',
  'womens-watches': '⌚',
  'mens-shirts': '👔',
  'womens-dresses': '👗',
  'mens-shoes': '👟',
  'womens-shoes': '👠',
  sunglasses: '🕶️',
  furniture: '🛋️',
  'home-decoration': '🏠',
  beauty: '💄',
  fragrances: '🌸',
  groceries: '🛒',
  'skin-care': '🧴',
  'sports-accessories': '⚽',
  automotive: '🚗',
  motorcycle: '🏍️',
  lighting: '💡',
};

const DEFAULT_ICON = '🏷️';

export function CategoryNav() {
  const { data: categories, isLoading } = useCategories();

  return (
    <section className="bg-white shadow-card" aria-label="Browse categories">
      <div
        className="max-w-7xl mx-auto flex gap-1 overflow-x-auto scrollbar-hide px-4 py-3"
        role="navigation"
      >
        {isLoading
          ? range(10).map((i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 min-w-[72px]">
                <Skeleton className="w-12 h-12 rounded-full" />
                <Skeleton className="h-3 w-14 rounded" />
              </div>
            ))
          : categories?.map((cat) => {
              const slug = typeof cat === 'string' ? cat : cat.slug;
              const name = typeof cat === 'string' ? cat : cat.name;
              const icon = CATEGORY_ICONS[slug] ?? DEFAULT_ICON;

              return (
                <Link
                  key={slug}
                  to={`/products?category=${slug}`}
                  className="flex flex-col items-center gap-1 min-w-[72px] px-2 py-1 rounded hover:bg-flipkart-gray transition-colors group"
                  aria-label={`Browse ${name}`}
                >
                  <div className="w-12 h-12 rounded-full bg-flipkart-gray flex items-center justify-center text-2xl group-hover:bg-blue-50 transition-colors">
                    {icon}
                  </div>
                  <span className="text-xs text-center text-gray-700 capitalize leading-tight group-hover:text-flipkart-blue transition-colors whitespace-nowrap overflow-hidden max-w-[72px] text-ellipsis">
                    {name.replace(/-/g, ' ')}
                  </span>
                </Link>
              );
            })}
      </div>
    </section>
  );
}
