import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { cn } from '../../lib/utils';
import { getHeroBanners } from '../../lib/api';

const FALLBACK_SLIDES = [
  {
    id: 'fallback-1',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80',
    title: 'Big Savings on Top Picks',
    subtitle: 'Fresh deals across electronics, fashion, and home essentials.',
    ctaText: 'Shop Now',
    ctaLink: '/products',
  },
];

const AUTO_ADVANCE_MS = 5000;

function HeroSkeleton() {
  return (
    <section
      className="relative w-full overflow-hidden bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-pulse"
      style={{ aspectRatio: '16 / 5' }}
      aria-label="Loading hero banner"
    />
  );
}

export function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const { data: banners = [], isLoading } = useQuery({
    queryKey: ['hero-banners'],
    queryFn: getHeroBanners,
    staleTime: 5 * 60 * 1000,
  });

  const slides = useMemo(() => {
    if (Array.isArray(banners) && banners.length > 0) {
      return banners
        .filter((banner) => banner.isActive !== false)
        .map((banner) => ({
          id: banner.id,
          image: banner.image,
          title: banner.title,
          subtitle: banner.subtitle || '',
          ctaText: banner.ctaText || 'Shop Now',
          ctaLink: banner.ctaLink || '/products',
        }));
    }

    return FALLBACK_SLIDES;
  }, [banners]);

  useEffect(() => {
    setCurrent(0);
  }, [slides.length]);

  const advance = useCallback(
    (dir = 1) => setCurrent((c) => (c + dir + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    timerRef.current = setInterval(() => advance(1), AUTO_ADVANCE_MS);
    return () => clearInterval(timerRef.current);
  }, [paused, advance, slides.length]);

  if (isLoading && banners.length === 0) {
    return <HeroSkeleton />;
  }

  return (
    <section
      className="relative w-full overflow-hidden bg-gray-900"
      style={{ aspectRatio: '16 / 5' }}
      aria-label="Hero banner carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={cn(
            'absolute inset-0 transition-opacity duration-700',
            i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          )}
          aria-hidden={i !== current}
        >
          <img
            src={slide.image}
            width={1200}
            height={375}
            alt={slide.title}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchpriority={i === 0 ? 'high' : undefined}
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8 sm:px-16">
            <div className="text-white max-w-sm">
              <h2 className="text-2xl sm:text-4xl font-bold mb-2 leading-tight">{slide.title}</h2>
              {slide.subtitle && (
                <p className="text-base sm:text-lg text-gray-200 mb-4">{slide.subtitle}</p>
              )}
              <Link
                to={slide.ctaLink}
                className="inline-block bg-flipkart-yellow text-white font-semibold px-5 py-2.5 rounded hover:bg-yellow-500 transition-colors text-sm"
                tabIndex={i !== current ? -1 : 0}
              >
                {slide.ctaText}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <>
          <button
            onClick={() => advance(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow"
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            onClick={() => advance(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow"
            aria-label="Next slide"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5" role="tablist">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                role="tab"
                aria-selected={i === current}
                onClick={() => setCurrent(i)}
                className={cn(
                  'rounded-full transition-all duration-300',
                  i === current ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/50'
                )}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
