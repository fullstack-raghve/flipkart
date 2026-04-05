import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind class names safely (handles conflicts).
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number as Indian Rupee price.
 * @param {number} usd - price in USD from DummyJSON
 * @returns {string} e.g. "₹8,499"
 */
export function formatPrice(usd) {
  // Rough USD → INR conversion for demo (1 USD ≈ 83 INR)
  const inr = Math.round(usd * 83);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(inr);
}

/**
 * Truncate text to a max length.
 * @param {string} text
 * @param {number} max
 * @returns {string}
 */
export function truncate(text, max = 60) {
  if (!text || text.length <= max) return text ?? '';
  return text.slice(0, max).trimEnd() + '…';
}

/**
 * Calculate discount percentage.
 * @param {number} price - original price
 * @param {number} discountPercentage
 * @returns {number} discounted price
 */
export function applyDiscount(price, discountPercentage) {
  return Math.round(price * (1 - discountPercentage / 100));
}

/**
 * Clamp a value between min and max.
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Generate an array of n items for skeleton placeholders.
 */
export function range(n) {
  return Array.from({ length: n }, (_, i) => i);
}
