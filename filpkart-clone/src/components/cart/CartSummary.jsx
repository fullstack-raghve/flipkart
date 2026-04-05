import { useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../lib/utils';
import { Button } from '../ui/Button';

const DELIVERY_THRESHOLD_USD = 6; // ~₹500

export function CartSummary({ onCheckout }) {
  const { items, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  const deliveryFee = totalPrice >= DELIVERY_THRESHOLD_USD ? 0 : 0.6; // ~₹50
  const savings = items.reduce((sum, item) => {
    const originalPerUnit = item.price / (1 - (item.discountPercentage ?? 0) / 100);
    return sum + (originalPerUnit - item.price) * item.qty;
  }, 0);

  return (
    <div className="bg-white rounded shadow-card p-4 sticky top-16">
      <h2 className="text-xs font-semibold text-flipkart-gray-dark uppercase tracking-wider mb-4 border-b border-flipkart-border pb-3">
        Price Details ({totalItems} item{totalItems !== 1 ? 's' : ''})
      </h2>

      <div className="space-y-2.5 text-sm mb-4">
        <div className="flex justify-between">
          <span className="text-gray-700">Price ({totalItems} items)</span>
          <span className="font-medium">{formatPrice(totalPrice)}</span>
        </div>
        {savings > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-700">Discount</span>
            <span className="font-medium text-flipkart-green">− {formatPrice(savings)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-gray-700">Delivery Charges</span>
          {deliveryFee === 0 ? (
            <span className="text-flipkart-green font-medium">FREE</span>
          ) : (
            <span className="font-medium">{formatPrice(deliveryFee)}</span>
          )}
        </div>
      </div>

      <div className="border-t border-dashed border-flipkart-border pt-3 mb-4">
        <div className="flex justify-between font-bold text-base text-gray-900">
          <span>Total Amount</span>
          <span>{formatPrice(totalPrice + deliveryFee)}</span>
        </div>
        {savings > 0 && (
          <p className="text-flipkart-green text-sm font-medium mt-1">
            You will save {formatPrice(savings)} on this order
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Button className="w-full" onClick={onCheckout}>
          Place Order
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-flipkart-gray-dark"
          onClick={() => navigate('/products')}
        >
          Continue Shopping
        </Button>
      </div>

      <p className="text-xs text-center text-flipkart-gray-dark mt-3">
        🔒 Safe and Secure Payments. Easy returns. 100% Authentic products.
      </p>
    </div>
  );
}
