import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found — Flipkart';
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="text-8xl mb-6">🔍</div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">404</h1>
      <h2 className="text-xl font-semibold text-gray-600 mb-3">Page Not Found</h2>
      <p className="text-flipkart-gray-dark text-sm mb-8 max-w-sm">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-3">
        <Link
          to="/"
          className="bg-flipkart-blue text-white font-semibold px-6 py-2.5 rounded hover:bg-flipkart-blue-dark transition-colors"
        >
          Go Home
        </Link>
        <Link
          to="/products"
          className="border border-flipkart-blue text-flipkart-blue font-semibold px-6 py-2.5 rounded hover:bg-blue-50 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
