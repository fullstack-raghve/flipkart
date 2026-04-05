import { Link } from 'react-router-dom';
import { useCategories } from '../../hooks/useProducts';
import { Skeleton } from '../ui/Skeleton';
import { range } from '../../lib/utils';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&q=70';

function CardSkeleton() {
  return (
    <div className="aspect-[4/3] rounded-xl overflow-hidden">
      <Skeleton className="w-full h-full" />
    </div>
  );
}

export function CategoryCards() {
  const { data: categories, isLoading } = useCategories();

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
      <h2 className="text-base font-bold text-gray-800 mb-3">Shop by Category</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {isLoading
          ? range(10).map((i) => <CardSkeleton key={i} />)
          : categories?.map((cat) => {
              const slug = cat.slug;
              const name = cat.name;
              const image = cat.image || FALLBACK_IMAGE;

              return (
                <Link
                  key={slug}
                  to={`/products?category=${encodeURIComponent(slug)}`}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow"
                  aria-label={`Browse ${name}`}
                >
                  {/*
                    Responsive category card image:
                    - srcSet: 200w for mobile (2-col grid), 400w for wider layouts
                    - sizes: browser picks the right variant without JS
                    - width + height prevent CLS
                    - onError: safe fallback if Unsplash CDN is unreachable
                  */}
                  <img
                    src={image}
                    srcSet={`${image} 400w`}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    width={400}
                    height={300}
                    alt={name}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; e.currentTarget.srcset = ''; }}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  {/* Category name */}
                  <span className="absolute bottom-2 left-3 right-3 text-white text-xs sm:text-sm font-semibold leading-tight drop-shadow">
                    {name}
                  </span>
                </Link>
              );
            })}
      </div>
    </section>
  );
}
