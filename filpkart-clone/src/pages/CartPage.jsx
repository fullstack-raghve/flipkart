import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { CartItem } from '../components/cart/CartItem';
import { CartSummary } from '../components/cart/CartSummary';
import { CheckoutModal } from '../components/checkout/CheckoutModal';

function EmptyCart() {
  return (
    <div className="flex flex-col items-center py-20 px-4 text-center bg-white rounded shadow-card">
      <div className="text-7xl mb-6">🛒</div>
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Your cart is empty!</h2>
      <p className="text-sm text-flipkart-gray-dark mb-6 max-w-xs">Add items to it now.</p>
      <Link
        to="/products"
        className="bg-flipkart-blue text-white font-semibold px-10 py-3 rounded hover:bg-flipkart-blue-dark transition-colors"
      >
        Shop Now
      </Link>
    </div>
  );
}

export function CartPage() {
  const { items, totalItems } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    document.title = `Cart (${totalItems}) — Flipkart`;
  }, [totalItems]);

  const handlePlaceOrder = () => {
    if (!isAuthenticated) {
      // Redirect to login with return URL
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    setCheckoutOpen(true);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4">
      <h1 className="text-lg font-bold text-gray-800 mb-4">
        My Cart ({totalItems} item{totalItems !== 1 ? 's' : ''})
      </h1>

      <div className="flex flex-col lg:flex-row gap-4 items-start">
        {/* Cart items */}
        <div className="flex-1 bg-white rounded shadow-card overflow-hidden">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          {/* Place order row */}
          <div className="p-4 flex justify-end border-t border-flipkart-border">
            <button
              onClick={handlePlaceOrder}
              className="bg-flipkart-yellow text-white font-semibold px-16 py-3 rounded hover:bg-yellow-500 transition-colors"
            >
              Place Order
            </button>
          </div>
        </div>

        {/* Price summary */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <CartSummary onCheckout={handlePlaceOrder} />
        </div>
      </div>

      {/* Checkout modal (renders Razorpay flow) */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
