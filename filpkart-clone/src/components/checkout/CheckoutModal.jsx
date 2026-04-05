import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { useOrders } from '../../hooks/useOrders';
import { AddressForm } from './AddressForm';
import { OrderSuccess } from './OrderSuccess';

// ─── Razorpay script loader ───────────────────────────────────────────────────
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

// ─── Modal backdrop + container ──────────────────────────────────────────────
function Modal({ onClose, children }) {
  // Trap focus and close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    // Prevent body scroll while modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Panel */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-flipkart-border sticky top-0 bg-white z-10">
          <h2 className="text-base font-bold text-gray-900">Checkout</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-flipkart-gray"
            aria-label="Close checkout"
          >
            ✕
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

// ─── Price Summary inside Modal ───────────────────────────────────────────────
function ModalPriceSummary({ items, totalINR }) {
  return (
    <div className="bg-flipkart-gray rounded-lg p-3 mb-5">
      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
        Order Summary ({items.length} item{items.length !== 1 ? 's' : ''})
      </p>
      <div className="space-y-1.5 max-h-32 overflow-y-auto mb-2">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span className="text-gray-700 line-clamp-1 flex-1 mr-2">{item.title} × {item.qty}</span>
            <span className="font-medium text-gray-900 flex-shrink-0">
              ₹{(item.price * item.qty * 83).toLocaleString('en-IN')}
            </span>
          </div>
        ))}
      </div>
      <div className="flex justify-between font-bold text-base border-t border-flipkart-border pt-2">
        <span>Total</span>
        <span className="text-flipkart-green">₹{totalINR.toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
}

// ─── CheckoutModal ────────────────────────────────────────────────────────────

/**
 * Full checkout flow:
 * 1. Show address form + price summary
 * 2. On submit → load Razorpay SDK → open payment modal
 * 3. On success → place order → show OrderSuccess
 *
 * Props:
 *   isOpen: boolean
 *   onClose: () => void
 */
export function CheckoutModal({ isOpen, onClose }) {
  const { user } = useAuth();
  const { items, totalPrice, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  // Total in INR (price in cart is already discounted USD, ×83 for INR)
  const totalINR = Math.round(totalPrice * 83);

  const handleAddressSubmit = useCallback(async (address) => {
    setLoading(true);

    // 1. Load Razorpay SDK
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      toast.error('Failed to load payment gateway. Please check your connection.');
      setLoading(false);
      return;
    }

    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
    if (!razorpayKey || razorpayKey === 'rzp_test_xxxxxxxxxxxxxxxx') {
      // Demo fallback — simulate payment without real Razorpay key
      toast('ℹ️ No Razorpay key configured — simulating payment for demo.', { duration: 3000 });
      await new Promise((r) => setTimeout(r, 1500));
      const mockPaymentId = `pay_DEMO_${Date.now()}`;
      const order = placeOrder({ items, total: totalINR, address, paymentId: mockPaymentId });
      clearCart();
      setPlacedOrder(order);
      setLoading(false);
      return;
    }

    // 2. Open Razorpay checkout
    const options = {
      key: razorpayKey,
      amount: totalINR * 100, // paise
      currency: 'INR',
      name: 'Flipkart Clone',
      description: `Order for ${items.length} item${items.length !== 1 ? 's' : ''}`,
      image: '/flipkart-icon.svg',
      prefill: {
        name: address.name || `${user?.firstName} ${user?.lastName}`,
        email: user?.email || '',
        contact: address.phone || '',
      },
      notes: {
        address: `${address.address}, ${address.city} - ${address.pincode}`,
      },
      theme: { color: '#2874f0' },
      handler: function (response) {
        // Called on successful payment
        const order = placeOrder({
          items,
          total: totalINR,
          address,
          paymentId: response.razorpay_payment_id,
        });
        clearCart();
        setPlacedOrder(order);
        setLoading(false);
        toast.success('Payment successful! Order placed. 🎉');
      },
      modal: {
        ondismiss: () => {
          setLoading(false);
          toast('Payment cancelled.', { icon: 'ℹ️' });
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', (response) => {
      setLoading(false);
      toast.error(`Payment failed: ${response.error?.description || 'Unknown error'}`);
    });
    rzp.open();
  }, [items, totalINR, user, placeOrder, clearCart]);

  const handleClose = useCallback(() => {
    setPlacedOrder(null);
    setLoading(false);
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <Modal onClose={handleClose}>
      {placedOrder ? (
        <OrderSuccess order={placedOrder} onClose={handleClose} />
      ) : (
        <>
          {/* Price summary */}
          <ModalPriceSummary items={items} totalINR={totalINR} />

          {/* Delivery address */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span className="w-5 h-5 bg-flipkart-blue text-white rounded-full flex items-center justify-center text-xs font-bold">
                1
              </span>
              Delivery Address
            </h3>
            <AddressForm
              initialValues={{
                name: `${user?.firstName || ''} ${user?.lastName || ''}`.trim(),
                phone: user?.phone || '',
              }}
              onSubmit={handleAddressSubmit}
              loading={loading}
            />
          </div>

          <p className="mt-4 text-xs text-center text-flipkart-gray-dark">
            🔒 Secure payment powered by Razorpay
          </p>
        </>
      )}
    </Modal>
  );
}
