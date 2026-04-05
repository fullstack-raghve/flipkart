import { useState, useCallback, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';

// Flipkart logo
function FlipkartLogo() {
  return (
    <Link to="/" className="flex flex-col items-start leading-none flex-shrink-0" aria-label="Flipkart Home">
      <span className="text-white font-bold text-xl italic tracking-tight">Flipkart</span>
      <span className="text-[11px] text-flipkart-yellow italic font-medium -mt-0.5">
        Explore&nbsp;<span className="text-white">Plus</span>&nbsp;🌟
      </span>
    </Link>
  );
}

// Cart icon with badge
function CartIcon({ count }) {
  return (
    <Link
      to="/cart"
      className="flex items-center gap-1.5 text-white font-medium hover:text-flipkart-yellow transition-colors flex-shrink-0"
      aria-label={`Cart, ${count} item${count !== 1 ? 's' : ''}`}
    >
      <div className="relative">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6h13M7 13L5.4 5M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
        </svg>
        {count > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-flipkart-yellow text-gray-900 text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-0.5 leading-none">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </div>
      <span className="hidden sm:inline text-sm">Cart</span>
    </Link>
  );
}

// User dropdown for authenticated state
function UserDropdown({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const initials = `${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`.toUpperCase();

  return (
    <div className="relative flex-shrink-0" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 text-white hover:text-flipkart-yellow transition-colors"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="User menu"
      >
        {user?.image ? (
          <img
            src={user.image}
            alt={`${user.firstName} ${user.lastName}`}
            loading="lazy"
            className="w-7 h-7 rounded-full object-cover border border-white/30"
          />
        ) : (
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
            {initials || '?'}
          </div>
        )}
        <span className="hidden sm:inline text-sm font-medium max-w-[100px] truncate">
          {user?.firstName}
        </span>
        <svg className="w-3.5 h-3.5 opacity-70" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 bg-white rounded shadow-card-hover w-48 py-1 z-50 animate-fade-in">
          <div className="px-4 py-2 border-b border-flipkart-border">
            <p className="text-sm font-semibold text-gray-800">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-flipkart-gray-dark truncate">{user?.email}</p>
          </div>
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-flipkart-gray transition-colors"
          >
            My Profile
          </Link>
          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-flipkart-gray transition-colors"
          >
            My Orders
          </Link>
          <button
            onClick={() => { onLogout(); setOpen(false); }}
            className="block w-full text-left px-4 py-2.5 text-sm text-flipkart-red hover:bg-red-50 transition-colors border-t border-flipkart-border"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { totalItems } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = useCallback(
    (e) => {
      e.preventDefault();
      const q = query.trim();
      navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
    },
    [query, navigate]
  );

  return (
    <header className="sticky top-0 z-50 bg-flipkart-blue shadow-header">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 h-14 flex items-center gap-3 sm:gap-4">
        <FlipkartLogo />

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl flex" role="search">
          <div className="flex w-full rounded overflow-hidden shadow-sm">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for products, brands and more"
              className="flex-1 px-4 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400 bg-white"
              aria-label="Search products"
              autoComplete="off"
            />
            <button
              type="submit"
              className="bg-white px-4 border-l border-gray-200 text-flipkart-blue hover:text-flipkart-blue-dark transition-colors"
              aria-label="Submit search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </button>
          </div>
        </form>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-4 text-white text-sm font-medium">
          <Link to="/products" className="hover:text-flipkart-yellow transition-colors">
            All Products
          </Link>
        </nav>

        {/* Auth */}
        {isAuthenticated ? (
          <UserDropdown user={user} onLogout={logout} />
        ) : (
          <Link
            to="/login"
            className="flex-shrink-0 bg-white text-flipkart-blue font-semibold text-sm px-4 py-1.5 rounded hover:bg-blue-50 transition-colors"
          >
            Login
          </Link>
        )}

        <CartIcon count={totalItems} />
      </div>
    </header>
  );
}
