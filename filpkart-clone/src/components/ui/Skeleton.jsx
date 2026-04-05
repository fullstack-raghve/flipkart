import { cn } from '../../lib/utils';

/**
 * Reusable skeleton block with shimmer animation.
 * Pass width/height via className for flexibility.
 */
export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('skeleton', className)}
      aria-hidden="true"
      {...props}
    />
  );
}
