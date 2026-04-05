import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/utils';

/**
 * Shown inside CheckoutModal after successful Razorpay payment.
 */
export function OrderSuccess({ order, onClose }) {
  return (
    <div className="text-center py-4">
      {/* Success icon */}
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-flipkart-green" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-1">Order Placed!</h2>
      <p className="text-sm text-flipkart-gray-dark mb-4">
        Your order has been placed successfully.
      </p>

      <div className="bg-flipkart-gray rounded-lg p-4 text-left mb-5 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Order ID</span>
          <span className="font-semibold text-gray-800">{order.id}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Amount Paid</span>
          <span className="font-bold text-gray-900">{formatPrice(order.total / 83)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Payment ID</span>
          <span className="font-mono text-xs text-flipkart-blue">{order.paymentId}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Deliver to</span>
          <span className="font-medium text-gray-800 text-right max-w-[60%]">
            {order.address?.name}, {order.address?.city}
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          to="/profile"
          onClick={onClose}
          className="flex-1 bg-flipkart-blue text-white font-semibold py-2.5 rounded hover:bg-flipkart-blue-dark transition-colors text-sm text-center"
        >
          View Orders
        </Link>
        <Link
          to="/products"
          onClick={onClose}
          className="flex-1 border border-flipkart-border text-gray-700 font-semibold py-2.5 rounded hover:bg-flipkart-gray transition-colors text-sm text-center"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
