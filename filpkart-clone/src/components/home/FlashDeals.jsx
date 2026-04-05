import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../../lib/api';
import { ProductCard } from '../product/ProductCard';
import { ProductCardSkeleton } from '../product/ProductCardSkeleton';
import { range } from '../../lib/utils';

/**
 * Countdown timer hook that counts down to midnight.
 */
function useCountdown() {
  const getSecondsLeft = () => {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    return Math.max(0, Math.floor((midnight - now) / 1000));
  };

  const [seconds, setSeconds] = useState(getSecondsLeft);

  useEffect(() => {
    const id = setInterval(() => setSeconds(getSecondsLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');

  return `${h}:${m}:${s}`;
}

function TimerBlock({ value }) {
  return (
    <span className="bg-gray-800 text-white text-sm font-bold px-2 py-0.5 rounded">
      {value}
    </span>
  );
}

export function FlashDeals() {
  const countdown = useCountdown();
  const [h, m, s] = countdown.split(':');

  const { data, isLoading } = useQuery({
    queryKey: ['products', 'flash-deals'],
    queryFn: () =>
      getProducts({ limit: 6, sortBy: 'discountPercentage', order: 'desc' }),
    staleTime: 5 * 60 * 1000,
  });

  const products = data?.products ?? [];

  return (
    <section className="bg-white rounded shadow-card overflow-hidden" aria-label="Flash deals">
      {/* Header with countdown */}
      <div className="flex items-center gap-4 px-4 pt-4 pb-3 border-b border-flipkart-border">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          ⚡ Flash Deals
        </h2>
        <div className="flex items-center gap-1 text-gray-700 text-xs font-medium">
          <span>Ends in</span>
          <TimerBlock value={h} />
          <span>:</span>
          <TimerBlock value={m} />
          <span>:</span>
          <TimerBlock value={s} />
        </div>
      </div>

      <div className="px-4 pb-4 pt-3">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {isLoading
            ? range(6).map((i) => <ProductCardSkeleton key={i} />)
            : products.slice(0, 6).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
        </div>
      </div>
    </section>
  );
}
