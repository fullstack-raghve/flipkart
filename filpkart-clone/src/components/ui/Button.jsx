import { cn } from '../../lib/utils';

const variants = {
  primary: 'bg-flipkart-yellow text-white hover:bg-yellow-500 active:bg-yellow-600',
  secondary: 'bg-white text-flipkart-blue border border-flipkart-blue hover:bg-blue-50',
  ghost: 'bg-transparent text-flipkart-blue hover:bg-blue-50',
  danger: 'bg-flipkart-red text-white hover:bg-red-500',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-8 py-3 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flipkart-blue focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
