import { createContext, useReducer, useEffect, useMemo } from 'react';

export const CartContext = createContext(null);

const STORAGE_KEY = 'flipkart_cart';

// ─── Reducer ─────────────────────────────────────────────────────────────────

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((item) => item.id === action.product.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...state, { ...action.product, qty: 1 }];
    }
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id);
    case 'UPDATE_QTY':
      if (action.qty <= 0) {
        return state.filter((item) => item.id !== action.id);
      }
      return state.map((item) =>
        item.id === action.id ? { ...item, qty: action.qty } : item
      );
    case 'CLEAR':
      return [];
    case 'HYDRATE':
      return action.items;
    default:
      return state;
  }
}

// ─── Provider ────────────────────────────────────────────────────────────────

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage quota exceeded — ignore silently
    }
  }, [items]);

  const derived = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    return { totalItems, totalPrice };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      totalItems: derived.totalItems,
      totalPrice: derived.totalPrice,
      addToCart: (product) => dispatch({ type: 'ADD', product }),
      removeFromCart: (id) => dispatch({ type: 'REMOVE', id }),
      updateQty: (id, qty) => dispatch({ type: 'UPDATE_QTY', id, qty }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
      isInCart: (id) => items.some((item) => item.id === id),
      getItemQty: (id) => items.find((item) => item.id === id)?.qty ?? 0,
    }),
    [items, derived]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
