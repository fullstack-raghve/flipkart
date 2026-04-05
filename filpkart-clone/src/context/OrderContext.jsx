import { createContext, useState, useCallback, useMemo } from 'react';

export const OrderContext = createContext(null);

const STORAGE_KEY = 'flipkart_orders';

function readOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(readOrders);

  const placeOrder = useCallback(({ items, total, address, paymentId }) => {
    const newOrder = {
      id: `ORD${Date.now()}`,
      date: new Date().toISOString(),
      items,
      total,
      address,
      paymentId,
      status: 'placed',
    };

    setOrders((prev) => {
      const updated = [newOrder, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // quota exceeded — ignore
      }
      return updated;
    });

    return newOrder;
  }, []);

  const value = useMemo(() => ({ orders, placeOrder }), [orders, placeOrder]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}
