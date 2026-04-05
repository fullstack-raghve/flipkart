import { Skeleton } from '../ui/Skeleton';

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded shadow-card p-3 flex flex-col animate-fade-in" aria-hidden="true">
      {/* Image placeholder */}
      <Skeleton className="w-full aspect-square mb-3 rounded" />
      {/* Title */}
      <Skeleton className="h-3.5 w-4/5 mb-1.5 rounded" />
      <Skeleton className="h-3.5 w-3/5 mb-3 rounded" />
      {/* Rating */}
      <Skeleton className="h-5 w-16 rounded mb-2" />
      {/* Price row */}
      <div className="flex gap-2 items-center mt-auto pt-1">
        <Skeleton className="h-5 w-20 rounded" />
        <Skeleton className="h-4 w-14 rounded" />
        <Skeleton className="h-4 w-10 rounded" />
      </div>
    </div>
  );
}
