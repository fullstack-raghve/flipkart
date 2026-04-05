import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../lib/utils';
import { LazyImage } from '../ui/LazyImage';

export function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();
  const { id, title, thumbnail, price, qty, brand } = item;

  return (
    <div className="flex gap-4 p-4 border-b border-flipkart-border last:border-b-0">
      {/* Thumbnail */}
      <div className="w-24 h-24 flex-shrink-0 bg-flipkart-gray rounded overflow-hidden">
        <LazyImage src={thumbnail} alt={title} className="w-24 h-24" aspectRatio="1/1" />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        {brand && <p className="text-xs text-flipkart-gray-dark uppercase mb-0.5">{brand}</p>}
        <p className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">{title}</p>
        <p className="text-base font-bold text-gray-900 mb-3">{formatPrice(price)}</p>

        {/* Quantity controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-flipkart-border rounded overflow-hidden">
            <button
              onClick={() => updateQty(id, qty - 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors font-bold text-lg"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-10 text-center text-sm font-semibold text-gray-800" aria-label={`Quantity: ${qty}`}>
              {qty}
            </span>
            <button
              onClick={() => updateQty(id, qty + 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors font-bold text-lg"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            onClick={() => removeFromCart(id)}
            className="text-sm text-flipkart-red hover:underline font-medium"
            aria-label={`Remove ${title} from cart`}
          >
            Remove
          </button>
        </div>
      </div>

      {/* Line total */}
      <div className="text-right flex-shrink-0">
        <p className="text-sm text-flipkart-gray-dark">Total</p>
        <p className="font-bold text-gray-900">{formatPrice(price * qty)}</p>
      </div>
    </div>
  );
}
