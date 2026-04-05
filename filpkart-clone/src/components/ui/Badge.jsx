import { cn } from '../../lib/utils';

const variants = {
  default: 'bg-gray-100 text-gray-700',
  green: 'bg-green-100 text-flipkart-green',
  red: 'bg-red-50 text-flipkart-red',
  blue: 'bg-blue-50 text-flipkart-blue',
  yellow: 'bg-yellow-50 text-yellow-700',
};

export function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-1.5 py-0.5 rounded text-xs font-semibold',
        variants[variant] ?? variants.default,
        className
      )}
    >
      {children}
    </span>
  );
}
