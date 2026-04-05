import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Consume cart state and actions.
 * Must be used inside <CartProvider>.
 */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within <CartProvider>');
  }
  return ctx;
}
