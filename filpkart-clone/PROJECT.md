# Flipkart Clone — Full-Stack React Application

> A production-grade e-commerce web application built with React 19, Vite 5, and Tailwind CSS v3.
> Engineered to principal-engineer standards: URL-first state, code-split bundles, Web Crypto security, Core Web Vitals optimised, full auth + payments flow.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Architecture Decisions](#4-architecture-decisions)
5. [Routing & Code Splitting](#5-routing--code-splitting)
6. [URL-First State Management](#6-url-first-state-management)
7. [Data Fetching — TanStack Query](#7-data-fetching--tanstack-query)
8. [API Layer](#8-api-layer)
9. [Cart System](#9-cart-system)
10. [Authentication](#10-authentication)
11. [Order & Checkout (Razorpay)](#11-order--checkout-razorpay)
12. [Home Page](#12-home-page)
13. [Product Listing Page](#13-product-listing-page)
14. [Product Detail Page](#14-product-detail-page)
15. [Profile Page](#15-profile-page)
16. [UI Component Library](#16-ui-component-library)
17. [Performance Optimisations](#17-performance-optimisations)
18. [Security](#18-security)
19. [Accessibility](#19-accessibility)
20. [Styling System](#20-styling-system)
21. [PWA & SEO](#21-pwa--seo)
22. [Build System](#22-build-system)
23. [What Makes This Code High Quality](#23-what-makes-this-code-high-quality)

---

## 1. Project Overview

This is a pixel-faithful Flipkart clone built as a **production-ready single-page application**. It demonstrates how a principal engineer would architect a large-scale React e-commerce app from the ground up — with a focus on real-world concerns: performance scores, security, maintainability, and user experience.

### Core Features

| Feature | Description |
|---|---|
| Product browsing | Paginated product grid with 20 items/page, sort, and filter |
| Category system | Visual category card grid + horizontal nav strip |
| Search | Debounced inline search synced to URL |
| Filtering | Price range slider (dual-thumb), star rating filter, category filter |
| Active filters | Dismissable chip pills showing all active filters |
| Product detail | Full product page with image gallery, specs, add-to-cart |
| Cart | Persistent cart with quantity controls and price summary |
| Authentication | Login (DummyJSON + local users), Signup, Protected routes |
| Checkout | Address form → Razorpay payment gateway → Order confirmation |
| Order history | Profile page with expandable order cards |
| Responsive | Mobile-first, works on all screen sizes |
| PWA-ready | Web manifest, theme-color, favicon |

---

## 2. Tech Stack

### Runtime Dependencies

| Package | Version | Role |
|---|---|---|
| `react` | ^19.2.0 | UI rendering, concurrent features |
| `react-dom` | ^19.2.0 | DOM renderer |
| `react-router-dom` | ^6.30.3 | Client-side routing, `useSearchParams` |
| `@tanstack/react-query` | ^5.90.21 | Server state, caching, background refetching |
| `@tanstack/react-query-devtools` | ^5.91.3 | Dev-only query inspector panel |
| `react-hot-toast` | ^2.6.0 | Toast notifications (success/error/loading) |
| `clsx` | ^2.1.1 | Conditional class name construction |
| `tailwind-merge` | ^3.5.0 | Merge Tailwind classes without conflicts |

### Dev Dependencies

| Package | Version | Role |
|---|---|---|
| `vite` | ^5.4.21 | Build tool, dev server (HMR) |
| `@vitejs/plugin-react` | ^4.7.0 | React fast refresh + JSX transform |
| `tailwindcss` | ^3.4.19 | Utility-first CSS framework |
| `postcss` | ^8.5.6 | CSS processing pipeline |
| `autoprefixer` | ^10.4.27 | Vendor prefix injection |
| `terser` | ^5.46.0 | Production minification (`drop_console`) |
| `eslint` | ^9.39.1 | Static analysis |
| `eslint-plugin-react-hooks` | ^7.0.1 | Hooks dependency linting |

### External Services

| Service | Purpose |
|---|---|
| **DummyJSON** (`https://dummyjson.com`) | Mock product API, auth, user management |
| **Unsplash** (`https://images.unsplash.com`) | Hero banner + category card images |
| **DiceBear** (`https://api.dicebear.com`) | Auto-generated avatar SVGs for registered users |
| **Razorpay** (`https://checkout.razorpay.com`) | Payment gateway (loaded dynamically) |

---

## 3. Project Structure

```
filpkart-clone/
├── index.html                     # Entry HTML — CSP, preloads, PWA meta
├── vite.config.js                 # Build config — Terser, chunk splitting
├── tailwind.config.js             # Custom Flipkart colour palette, animations
├── postcss.config.js
├── .env                           # VITE_RAZORPAY_KEY_ID
├── public/
│   ├── flipkart-icon.svg          # Favicon
│   ├── manifest.json              # PWA manifest
│   └── robots.txt                 # Crawler rules
└── src/
    ├── main.jsx                   # App entry — providers, QueryClient, Toaster
    ├── App.jsx                    # Route tree (all lazy-loaded pages)
    ├── index.css                  # Global CSS, skeleton shimmer, range slider
    ├── lib/
    │   ├── api.js                 # DummyJSON fetch layer (AbortController timeout)
    │   ├── auth.js                # Auth API — SHA-256 hashing, randomUUID tokens
    │   └── utils.js               # cn(), formatPrice(), range(), truncate()
    ├── context/
    │   ├── AuthContext.jsx        # Auth state — login/signup/logout, localStorage
    │   ├── CartContext.jsx        # Cart state — useReducer + localStorage
    │   └── OrderContext.jsx       # Order history — localStorage
    ├── hooks/
    │   ├── useAuth.js             # AuthContext consumer
    │   ├── useCart.js             # CartContext consumer
    │   ├── useOrders.js           # OrderContext consumer
    │   ├── useProducts.js         # TanStack Query — products + client filters
    │   ├── useUrlFilters.js       # URL search params ↔ filter state
    │   └── useDebounce.js         # Value debouncing (350 ms for search)
    ├── pages/
    │   ├── HomePage.jsx           # Hero + CategoryCards + FlashDeals + sections
    │   ├── ProductListPage.jsx    # Listing + sidebar filters + pagination
    │   ├── ProductDetailPage.jsx  # Product detail with image gallery
    │   ├── CartPage.jsx           # Cart items + summary + checkout trigger
    │   ├── LoginPage.jsx          # Split-panel login form
    │   ├── SignupPage.jsx         # Registration form
    │   ├── ProfilePage.jsx        # Account info tabs + order history
    │   └── NotFoundPage.jsx       # 404 page
    └── components/
        ├── layout/
        │   ├── Layout.jsx         # Skip link + Header + main + Footer
        │   ├── Header.jsx         # Sticky header — search, auth, cart badge
        │   └── Footer.jsx
        ├── home/
        │   ├── HeroBanner.jsx     # Accessible carousel (LCP optimised)
        │   ├── CategoryNav.jsx    # Horizontal scrollable emoji strip
        │   ├── CategoryCards.jsx  # Responsive image grid (srcset + onError)
        │   ├── FlashDeals.jsx     # Countdown + top-discount products
        │   └── ProductSection.jsx # Horizontal product scroll by category
        ├── product/
        │   ├── ProductCard.jsx    # React.memo card — hover prefetch
        │   ├── ProductGrid.jsx    # Responsive grid with skeleton state
        │   └── ProductCardSkeleton.jsx
        ├── filters/
        │   ├── FilterSidebar.jsx  # Category, RangeSlider, rating filters
        │   ├── ActiveFilters.jsx  # Dismissable filter chip pills
        │   └── SortDropdown.jsx
        ├── cart/
        │   ├── CartItem.jsx       # Line item with qty controls
        │   └── CartSummary.jsx    # Price breakdown + order button
        ├── checkout/
        │   ├── CheckoutModal.jsx  # Razorpay integration + demo fallback
        │   └── AddressForm.jsx    # Shipping address with validation
        ├── auth/
        │   └── ProtectedRoute.jsx # Redirects unauthenticated users to /login
        └── ui/
            ├── Button.jsx
            ├── Badge.jsx
            ├── Skeleton.jsx       # Shimmer placeholder
            ├── LazyImage.jsx      # Fade-in image with fallback SVG
            ├── StarRating.jsx     # Visual star display
            ├── RangeSlider.jsx    # Dual-thumb price slider (no library)
            └── ErrorBoundary.jsx  # Class component — catches render errors
```

---

## 4. Architecture Decisions

### Provider Hierarchy

```jsx
// src/main.jsx
<BrowserRouter>
  <QueryClientProvider client={queryClient}>  {/* server state */}
    <AuthProvider>                             {/* auth state */}
      <OrderProvider>                          {/* order history */}
        <CartProvider>                         {/* cart state */}
          <App />
          <Toaster />
        </CartProvider>
      </OrderProvider>
    </AuthProvider>
    <ReactQueryDevtools />
  </QueryClientProvider>
</BrowserRouter>
```

**Why this order?**
- `QueryClientProvider` wraps everything so any context can use `useQuery`
- `AuthProvider` is next because cart/orders may want to react to auth changes
- `CartProvider` is innermost because it might eventually call auth-gated APIs

### QueryClient configuration

```js
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,       // data stays fresh for 5 minutes
      gcTime: 10 * 60 * 1000,          // cache kept for 10 minutes
      retry: 1,                         // 1 retry on failure
      refetchOnWindowFocus: false,      // no surprise refetches on tab switch
    },
  },
});
```

---

## 5. Routing & Code Splitting

All pages are **lazily loaded** — each page is a separate JS chunk that only downloads when first visited. This keeps the initial bundle small and Time to Interactive fast.

```jsx
// src/App.jsx — every page is a separate async chunk
const HomePage        = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const ProductListPage = lazy(() => import('./pages/ProductListPage').then(m => ({ default: m.ProductListPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage')...);
const CartPage        = lazy(() => import('./pages/CartPage')...);
const LoginPage       = lazy(() => import('./pages/LoginPage')...);
const SignupPage      = lazy(() => import('./pages/SignupPage')...);
const ProfilePage     = lazy(() => import('./pages/ProfilePage')...);
```

Each lazy page is wrapped in an `ErrorBoundary + Suspense` pair:

```jsx
function Page({ children }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageSkeleton />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

// Route definition
<Route path="products" element={<Page><ProductListPage /></Page>} />
```

**`PageSkeleton`** renders a shimmer grid matching the real layout — preventing Cumulative Layout Shift when the page chunk loads.

### Protected Route

```jsx
// src/components/auth/ProtectedRoute.jsx
export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Preserve the page they tried to visit so login can redirect back
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}

// Usage — only /profile is protected
<Route path="profile" element={
  <Page>
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  </Page>
} />
```

---

## 6. URL-First State Management

**All filter, search, sort, and pagination state lives in the URL.** No `useState` for filter values. This means:
- Filters are fully **shareable** (copy the URL, recipient sees the same results)
- **Back button** correctly restores previous filter state
- **Hard refresh** preserves the current view
- Browser history is not polluted (all writes use `replace: true`)

### `useUrlFilters` hook

```js
// src/hooks/useUrlFilters.js
export function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    q:         searchParams.get('q') || '',
    category:  searchParams.get('category') || '',
    minPrice:  searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : '',
    maxPrice:  searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : '',
    minRating: searchParams.get('minRating') ? Number(searchParams.get('minRating')) : '',
    sort:      searchParams.get('sort') || '',
    page:      searchParams.get('page') ? Number(searchParams.get('page')) : 1,
  };

  // Single filter update — replaces history entry (no spamming)
  const setFilter = useCallback((key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value === '' || value == null) next.delete(key);
      else next.set(key, String(value));
      if (key !== 'page') next.delete('page'); // reset pagination on filter change
      return next;
    }, { replace: true });
  }, [setSearchParams]);

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  return { filters, setFilter, setFilters, resetFilters };
}
```

**Example URL produced:**
```
/products?category=smartphones&minPrice=200&maxPrice=800&minRating=4&sort=price-asc&page=2
```

### Search Debounce

The inline search bar uses local state for the input value only — debounced 350 ms before writing to the URL. This prevents a new network request on every keystroke:

```js
// src/pages/ProductListPage.jsx
const [searchInput, setSearchInput] = useState(q);          // local — renders fast
const debouncedSearch = useDebounce(searchInput, 350);       // waits 350 ms

useEffect(() => {
  setFilter('q', debouncedSearch);                           // then writes to URL
}, [debouncedSearch]);

useEffect(() => {
  setSearchInput(q);                                         // keeps input in sync with back button
}, [q]);
```

```js
// src/hooks/useDebounce.js
export function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);   // ← cleanup on every change
  }, [value, delay]);
  return debounced;
}
```

---

## 7. Data Fetching — TanStack Query

### `useProducts` — Products with client-side filtering

DummyJSON doesn't support server-side rating filters, so we fetch a large batch and filter in memory when client-side filters are active:

```js
// src/hooks/useProducts.js
export function useProducts({ q, category, sort, page, minPrice, maxPrice, minRating } = {}) {
  const hasClientFilter = minRating !== '' || minPrice !== '' || maxPrice !== '';

  // Fetch more when filtering so enough items survive after filtering
  const limit = hasClientFilter ? 100 : PAGE_SIZE;
  const skip  = hasClientFilter ? 0   : (page - 1) * PAGE_SIZE;

  const { data: rawData, ...rest } = useQuery({
    queryKey: ['products', { q, category, sort, page, minPrice, maxPrice, minRating }],
    queryFn: () => { /* calls appropriate DummyJSON endpoint */ },
    staleTime: STALE_TIME,
    placeholderData: (prev) => prev,  // keeps previous page visible while loading next
  });

  // All filtering happens in useMemo — zero extra fetches
  const products = useMemo(() => {
    if (!rawData?.products) return [];
    let list = rawData.products;
    if (minRating !== '') list = list.filter(p => p.rating >= Number(minRating));
    if (minPrice !== '') list = list.filter(p => p.price >= Number(minPrice));
    if (maxPrice !== '') list = list.filter(p => p.price <= Number(maxPrice));
    if (hasClientFilter) return list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    return list;
  }, [rawData, minRating, minPrice, maxPrice, page, hasClientFilter]);

  return { ...rest, data: { products, total } };
}
```

### Hover Prefetch

`ProductCard` prefetches the detail query on mouse enter so navigation to detail pages feels **instant**:

```js
// src/components/product/ProductCard.jsx
const handleMouseEnter = useCallback(() => {
  queryClient.prefetchQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
    staleTime: 10 * 60 * 1000,
  });
}, [id, queryClient]);
```

When the user clicks the card, the data is already in cache — `useQuery` returns it synchronously with no loading state.

### Categories — Long-term caching

```js
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => import('../lib/api').then(m => m.getCategories()),
    staleTime: 30 * 60 * 1000,  // categories change rarely — cache for 30 min
  });
}
```

---

## 8. API Layer

### `src/lib/api.js` — Centralised fetch with timeout

Every request goes through a single `request()` function with a 15-second `AbortController` timeout. This prevents hanging requests from blocking the UI indefinitely:

```js
const BASE_URL = import.meta.env.VITE_API_URL || 'https://dummyjson.com';

async function request(path) {
  const ctrl = new AbortController();
  const tid  = setTimeout(() => ctrl.abort(), 15_000);
  try {
    const res = await fetch(`${BASE_URL}${path}`, { signal: ctrl.signal });
    if (!res.ok) throw new ApiError(`Request failed: ${path}`, res.status);
    return res.json();
  } finally {
    clearTimeout(tid);   // always clean up, even on success
  }
}
```

**Custom `ApiError` class** carries the HTTP status so UI can differentiate 404 (not found) from 500 (server error):

```js
class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name   = 'ApiError';
    this.status = status;
  }
}
```

### Endpoints

| Function | Endpoint | Use |
|---|---|---|
| `getProducts` | `GET /products?limit&skip&sortBy&order` | All products, paginated |
| `searchProducts` | `GET /products/search?q&limit&skip` | Full-text search |
| `getProductsByCategory` | `GET /products/category/:slug?limit&skip` | Category filter |
| `getProduct` | `GET /products/:id` | Detail page |
| `getCategories` | `GET /products/categories` | Category list |

---

## 9. Cart System

### Architecture

The cart uses `useReducer` for predictable state transitions and `localStorage` for persistence across page refreshes:

```jsx
// src/context/CartContext.jsx — reducer
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.find(item => item.id === action.payload.id);
      if (exists) return state.map(item =>
        item.id === action.payload.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
      return [...state, { ...action.payload, qty: 1 }];
    }
    case 'REMOVE':
      return state.filter(item => item.id !== action.payload);
    case 'UPDATE_QTY':
      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, qty: Math.max(1, action.payload.qty) }
          : item
      );
    case 'CLEAR':
      return [];
    case 'HYDRATE':
      return action.payload;
    default:
      return state;
  }
}
```

### Derived values with `useMemo`

```js
const totalItems = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);
const totalPrice = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
```

### Hook interface

```js
// src/hooks/useCart.js
const { items, totalItems, totalPrice, addToCart, removeFromCart, updateQty, clearCart, isInCart, getItemQty } = useCart();
```

### localStorage persistence

Cart is written on every dispatch and hydrated on mount:

```js
// On mount — rehydrate from localStorage
useEffect(() => {
  const stored = localStorage.getItem('flipkart_cart');
  if (stored) dispatch({ type: 'HYDRATE', payload: JSON.parse(stored) });
}, []);

// On every state change — persist
useEffect(() => {
  localStorage.setItem('flipkart_cart', JSON.stringify(items));
}, [items]);
```

---

## 10. Authentication

### Overview

The app supports two user sources:
1. **DummyJSON users** — real auth against `POST /auth/login` (e.g. `emilys / emilyspass`)
2. **Locally registered users** — stored in `localStorage.flipkart_registered_users`

Both flows return the same shape of user object and a token, so the rest of the app is oblivious to the difference.

### Password Security — SHA-256 via Web Crypto API

Passwords are **never stored in plaintext**. We use the browser's built-in `crypto.subtle` API (no library required, available in all modern browsers):

```js
// src/lib/auth.js
async function hashPassword(password) {
  const data = new TextEncoder().encode(password + '_flipkart_salt');
  const buf  = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// On register — store hash, not password
_pwHash: await hashPassword(password),

// On login — compare hashes
const pwHash = await hashPassword(password);
const match  = localUsers.find(u => u._pwHash === pwHash);
```

### Cryptographically random tokens

Local session tokens use `crypto.randomUUID()` — a true random UUID, not a predictable ID:

```js
const secureToken = crypto.randomUUID();
// e.g. "f47ac10b-58cc-4372-a567-0e02b2c3d479"
// Stored as _token on the user record — unguessable even with localStorage access
```

### AuthContext

```js
// src/context/AuthContext.jsx
const login  = useCallback(async (username, password) => { ... }, []);
const signup = useCallback(async (formData) => { ... }, []);
const logout = useCallback(() => { writeStorage(null, null); setState(...); }, []);

// Cross-tab logout — if token removed in another tab, log out here too
useEffect(() => {
  const onStorage = e => { if (e.key === 'flipkart_token' && !e.newValue) logout(); };
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}, []);
```

### Login page — return URL preservation

After login, users are redirected back to the page they were trying to visit:

```js
// Cart triggers login with return state
navigate('/login', { state: { from: '/cart' } });

// LoginPage reads it back
const { from } = location.state || {};
navigate(from || '/', { replace: true });
```

---

## 11. Order & Checkout (Razorpay)

### Flow

```
Cart → Place Order → Auth check → AddressForm → Load Razorpay SDK
  → Razorpay modal → Payment success → placeOrder() + clearCart()
  → Order confirmation screen
```

### Dynamic SDK Loading

The Razorpay JS SDK is loaded on-demand only when the user actually tries to check out — it never blocks the initial page load:

```js
// src/components/checkout/CheckoutModal.jsx
function loadRazorpayScript() {
  return new Promise(resolve => {
    if (window.Razorpay) return resolve(true);   // already loaded — reuse
    const script = document.createElement('script');
    script.src   = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload  = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
```

### Demo fallback

When `VITE_RAZORPAY_KEY_ID` is set to the placeholder value (`rzp_test_xxxxxxxxxxxxxxxx`), the app simulates payment completion without opening the Razorpay modal:

```js
const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
const isDemo = !razorpayKey || razorpayKey === 'rzp_test_xxxxxxxxxxxxxxxx';

if (isDemo) {
  const fakePaymentId = `pay_DEMO_${Date.now()}`;
  handlePaymentSuccess({ razorpay_payment_id: fakePaymentId });
  return;
}
```

### Order storage

```js
// src/context/OrderContext.jsx
// Order shape stored in localStorage:
{
  id:        "ord_1748761234567",
  date:      "2025-06-01T12:00:00.000Z",
  items:     [{ id, title, thumbnail, price, qty }],
  total:     1248300,          // INR paise (price × 83 × qty × 100)
  address:   { name, phone, pincode, address, city, state },
  paymentId: "pay_abc123xyz",
  status:    "placed"
}
```

---

## 12. Home Page

### Component hierarchy

```
HomePage
├── HeroBanner          ← LCP element (carousel, auto-advance, accessible)
├── CategoryNav         ← Horizontal scrollable emoji strip
├── CategoryCards       ← Responsive image grid (Shop by Category)
└── [max-w-7xl container]
    ├── FlashDeals      ← Countdown timer + top-discount products
    ├── ProductSection (Smartphones)
    ├── ProductSection (Laptops)
    ├── ProductSection (Fashion)
    ├── ProductSection (Beauty)
    └── ProductSection (Furniture)
```

### HeroBanner — LCP Optimisation

The first slide image is the **Largest Contentful Paint element**. Multiple techniques are applied to make it paint as fast as possible:

```jsx
// Responsive srcset — mobile fetches 640px variant (3× smaller than 1200px)
<img
  src={unsplash(slide.photo, 1200)}
  srcSet={`${unsplash(slide.photo, 640, 75)} 640w,
           ${unsplash(slide.photo, 1024)} 1024w,
           ${unsplash(slide.photo, 1200)} 1200w`}
  sizes="100vw"
  width={1200} height={375}   // prevents CLS — browser reserves space immediately
  loading="eager"              // first slide — do not defer
  fetchpriority="high"         // hint browser to prioritise over other resources
  decoding="async"             // decode off main thread
/>
```

Plus a preload link in `<head>` with matching `imagesrcset` so the browser starts fetching **before the JS bundle even executes**:

```html
<!-- index.html -->
<link rel="preload" as="image"
  href="...?w=1200&q=80"
  imagesrcset="...?w=640&q=75 640w, ...?w=1024&q=80 1024w, ...?w=1200&q=80 1200w"
  imagesizes="100vw"
  fetchpriority="high" />
```

### CategoryCards — Responsive Image Grid

```jsx
// 5-column desktop, 3-column tablet, 2-column mobile
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
  {categories.map(cat => (
    <Link to={`/products?category=${slug}`} className="group relative aspect-[4/3]...">
      <img
        src={`${base}?w=400&q=70`}
        srcSet={`${base}?w=200&q=70 200w, ${base}?w=400&q=70 400w`}
        sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 20vw"
        width={400} height={300}
        loading="lazy"
        onError={e => { e.currentTarget.src = fallbackSrc; e.currentTarget.srcset = ''; }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70..." />
      <span className="absolute bottom-2 left-3 text-white font-semibold">{name}</span>
    </Link>
  ))}
</div>
```

---

## 13. Product Listing Page

The listing page is driven **entirely by URL state**. No `useState` for filter values:

```jsx
// src/pages/ProductListPage.jsx
const { filters, setFilter, resetFilters } = useUrlFilters();
const { q, category, sort, page, minPrice, maxPrice, minRating } = filters;

const { data, isLoading, isFetching } = useProducts({
  q, category, sort, page, minPrice, maxPrice, minRating,
});
```

### Filter Sidebar

Three filter sections in `FilterSidebar`:

**1. Category checkboxes** — toggle behaviour (click same to deselect)

**2. Price Range Slider** — dual-thumb, no external library:

```jsx
// src/components/ui/RangeSlider.jsx
// Two overlapping <input type="range"> elements with z-index control
// CSS linear-gradient fills the track between the two thumbs:
const leftPct  = ((minVal - min) / (max - min)) * 100;
const rightPct = ((maxVal - min) / (max - min)) * 100;
const trackStyle = {
  background: `linear-gradient(to right,
    #e0e0e0 ${leftPct}%, #2874f0 ${leftPct}%,
    #2874f0 ${rightPct}%, #e0e0e0 ${rightPct}%)`
};
```

**3. Rating filter** — radio buttons wired to `minRating` URL param:

```jsx
{[4, 3, 2].map(star => {
  const checked = Number(filters.minRating) === star;
  return (
    <label key={star}>
      <input
        type="radio"
        name="min-rating"
        checked={checked}
        onChange={() => onFilter('minRating', checked ? '' : star)}
      />
      {'★'.repeat(star)}{'☆'.repeat(5 - star)} {star} & above
    </label>
  );
})}
```

### Active Filters Bar

Dismissable pill chips for all active filters:

```jsx
// src/components/filters/ActiveFilters.jsx
const formatValue = (key, val) => {
  if (key === 'minRating') return `${val}★ & above`;
  if (key === 'minPrice' || key === 'maxPrice') return `₹${(val * 83).toLocaleString('en-IN')}`;
  if (key === 'sort') return { 'price-asc': 'Price ↑', 'price-desc': 'Price ↓', ... }[val];
  return val;
};
```

---

## 14. Product Detail Page

- Main image with thumbnail strip (click to swap active image)
- `loading="eager"` + `fetchpriority="high"` on main image (it's the LCP on this page)
- Add to cart with quantity selector
- Specs grid (brand, SKU, weight, stock, warranty)
- `useQuery(['product', id])` — often pre-populated by hover prefetch on ProductCard

---

## 15. Profile Page

Two tabs: **Account Info** (editable) and **My Orders**.

```jsx
// src/pages/ProfilePage.jsx
const TABS = ['Account Info', 'My Orders'];
const [activeTab, setActiveTab] = useState('Account Info');
```

Order cards are expandable with full item list, shipping address, and payment ID:

```jsx
function OrderCard({ order }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="bg-white rounded shadow-card p-4">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold">Order #{order.id.slice(-8).toUpperCase()}</p>
          <p className="text-sm text-flipkart-gray-dark">{formatDate(order.date)}</p>
        </div>
        <span className="text-flipkart-green font-medium text-sm">
          {order.status.toUpperCase()}
        </span>
      </div>
      {expanded && (
        <div className="mt-3 border-t pt-3 space-y-2">
          {order.items.map(item => <OrderItem key={item.id} item={item} />)}
          <p className="text-xs text-flipkart-gray-dark">Payment ID: {order.paymentId}</p>
        </div>
      )}
    </div>
  );
}
```

---

## 16. UI Component Library

### `LazyImage` — Fade-in image with fallback

```jsx
// src/components/ui/LazyImage.jsx
export function LazyImage({ src, alt, className, eager = false, aspectRatio = '1 / 1', ...props }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError]   = useState(false);

  return (
    <div className={cn('overflow-hidden bg-flipkart-gray', className)} style={{ aspectRatio }}>
      <img
        src={error ? FALLBACK_SVG : src}
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={cn(
          'w-full h-full object-contain transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0'  // fade in when loaded
        )}
        {...props}
      />
    </div>
  );
}
```

### `Skeleton` — Shimmer placeholder

```jsx
// src/components/ui/Skeleton.jsx
export function Skeleton({ className }) {
  return <div className={cn('skeleton', className)} aria-hidden="true" />;
}
// .skeleton in index.css uses CSS background-position animation for the shimmer effect
```

### `Button` — Polymorphic button

```jsx
// Supports variants: primary | secondary | ghost | danger
// Supports sizes: sm | md | lg
// Renders as <button> by default, accessible disabled state
export function Button({ variant = 'primary', size = 'md', className, disabled, ...props }) { ... }
```

### `ErrorBoundary` — Catches render errors

```jsx
// src/components/ui/ErrorBoundary.jsx — must be a class component (React requirement)
export class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('[ErrorBoundary]', error, info.componentStack);
    }
    // Production: plug in Sentry/Datadog here
  }

  render() {
    if (this.state.hasError) {
      return <ErrorUI error={this.state.error} onRetry={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}
```

### `cn()` — Class name utility

```js
// src/lib/utils.js
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Combines clsx (conditional classes) + twMerge (deduplicates Tailwind)
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Example:
cn('px-4 py-2', isActive && 'bg-blue-500', 'px-6')
// → "py-2 bg-blue-500 px-6"  (px-4 overridden by px-6 via twMerge)
```

### `formatPrice()` — USD → INR conversion

```js
// src/lib/utils.js
// DummyJSON products use USD — multiply by 83 for approximate INR
export function formatPrice(usd) {
  const inr = Math.round(usd * 83);
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(inr);
}
// formatPrice(9.99)  → "₹829"
// formatPrice(1299)  → "₹1,07,817"
```

---

## 17. Performance Optimisations

### LCP (Largest Contentful Paint)

| Technique | Where | Effect |
|---|---|---|
| `<link rel="preload" fetchpriority="high">` with `imagesrcset` | `index.html` | Browser starts hero image download before JS runs |
| `loading="eager" fetchpriority="high"` on first slide | `HeroBanner.jsx` | First hero image treated as high-priority resource |
| Responsive `srcSet` (640/1024/1200) | `HeroBanner.jsx` | Mobile devices fetch 640px image (~3× smaller) |
| Inline critical CSS in `<head>` | `index.html` | Prevents FOUC before Tailwind loads |
| `<link rel="preconnect">` to DummyJSON CDN | `index.html` | DNS + TLS handshake done before first API call |

### CLS (Cumulative Layout Shift)

| Technique | Where | Effect |
|---|---|---|
| `width` + `height` attributes on all images | `HeroBanner`, `CategoryCards` | Browser reserves space before image loads |
| `aspect-ratio` CSS on `LazyImage` wrapper | `LazyImage.jsx` | Cards maintain shape while image loads |
| Skeleton screens matching final layout | `ProductGrid`, `CategoryCards` | No content jump when data arrives |

### Render Performance

| Technique | Where | Effect |
|---|---|---|
| `React.memo` on `ProductCard` | `ProductCard.jsx` | 20-card grid only re-renders changed cards |
| `useCallback` on all event handlers | `ProductCard`, `FilterSidebar`, etc. | Stable references — memo stays effective |
| `useMemo` on derived cart values | `CartContext.jsx` | `totalItems`, `totalPrice` not recalculated on every render |
| `useMemo` on filtered product list | `useProducts.js` | Client filtering doesn't re-run unless deps change |
| `placeholderData: prev => prev` | `useProducts.js` | Previous page shown while next page loads (no flash) |

### Bundle Size

| Technique | Effect |
|---|---|
| Route-based code splitting via `React.lazy()` | Each page ~4–15 kB; only downloads when visited |
| Manual Vite chunks (vendor/router/query/utils) | Browsers cache stable deps separately |
| Terser `drop_console: true` | Removes all `console.*` from prod; main bundle ~200 kB (was 241 kB) |
| `assetsInlineLimit: 4096` | Assets < 4 kB inlined as base64 (fewer HTTP requests) |
| `imagesrcset` in HTML preload | Correct image fetched before JS parses |

---

## 18. Security

### Content Security Policy

A strict CSP meta tag prevents execution of scripts from unexpected origins:

```html
<!-- index.html -->
<meta http-equiv="Content-Security-Policy"
  content="default-src 'self';
           script-src 'self' https://checkout.razorpay.com;
           style-src 'self' 'unsafe-inline';
           img-src 'self' https: data:;
           connect-src 'self' https://dummyjson.com https://api.dicebear.com;
           frame-src https://api.razorpay.com;" />
```

This means:
- Only our own scripts + Razorpay checkout can execute
- Injected `<script>` tags from XSS are blocked by the browser
- Only whitelisted domains can receive API calls

### Password Hashing

Passwords use SHA-256 via `crypto.subtle` (Web Crypto API — zero dependencies):

```
Raw password  →  TextEncoder  →  crypto.subtle.digest('SHA-256')  →  hex string
"mypassword"  →  Uint8Array   →  32-byte ArrayBuffer              →  "5f4dcc3b..."
```

What you see in localStorage: `_pwHash: "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3"`
Not: `_password: "mypassword"`

### Token Security

```js
// Before (predictable — anyone can compute it)
token: `local_token_${userId}`

// After (cryptographically random — 122 bits of entropy)
token: crypto.randomUUID()  // "f47ac10b-58cc-4372-a567-0e02b2c3d479"
```

### Fetch Timeout

Every API call is capped at 15 seconds. Without this, a slow connection could cause the UI to wait forever on a pending request:

```js
const ctrl = new AbortController();
const tid  = setTimeout(() => ctrl.abort(), 15_000);
try {
  const res = await fetch(url, { signal: ctrl.signal });
} finally {
  clearTimeout(tid);  // cleanup even on success
}
```

### Cross-Tab Logout

If a user logs out in one browser tab, all other open tabs detect it via the `storage` event and immediately log out too:

```js
window.addEventListener('storage', e => {
  if (e.key === 'flipkart_token' && !e.newValue) logout();
});
```

---

## 19. Accessibility

| Feature | Implementation |
|---|---|
| Skip-to-content link | First focusable element in `Layout.jsx` — visible on keyboard focus only (`sr-only focus:not-sr-only`) |
| Semantic HTML | `<header>`, `<main id="main-content">`, `<nav>`, `<aside>`, `<section>`, `<footer>` |
| ARIA carousel | `aria-label`, `aria-hidden` on inactive slides, `role="tablist"` on dots, `aria-selected` on each dot |
| Search form | `role="search"`, `aria-label="Search products"` |
| Cart icon | `aria-label="Cart, N items"` |
| User dropdown | `aria-haspopup="true"`, `aria-expanded={open}` |
| Filter inputs | All labels associated with inputs, `aria-label` on range thumbs |
| Disabled buttons | `disabled` attribute (not just visual) with `aria-label` change |
| Error boundary | Renders accessible error UI with retry button |
| Page titles | `document.title` updated on every route change |
| Focus management | Tab order preserved, interactive elements are all keyboard-reachable |

---

## 20. Styling System

### Custom Colour Palette (Tailwind extension)

```js
// tailwind.config.js
colors: {
  flipkart: {
    blue:       '#2874f0',   // primary brand colour
    'blue-dark':'#1a5dc8',   // hover state
    yellow:     '#ff9f00',   // CTA buttons, badges
    green:      '#388e3c',   // success states, savings text
    red:        '#ff6161',   // error states, discount badges
    gray:       '#f1f3f6',   // page background
    'gray-dark':'#878787',   // secondary text
    border:     '#e0e0e0',   // dividers, borders
  },
},
```

### Custom Shadows

```js
boxShadow: {
  card:       '0 1px 2px 0 rgba(0,0,0,.1)',
  'card-hover':'0 2px 8px 0 rgba(0,0,0,.15)',
  header:     '0 2px 4px 0 rgba(0,0,0,.1)',
},
```

### Animations

```js
// tailwind.config.js — keyframes
keyframes: {
  shimmer: {
    '0%':   { backgroundPosition: '-200% 0' },
    '100%': { backgroundPosition: '200% 0' },
  },
  'fade-in': {
    from: { opacity: '0', transform: 'translateY(-4px)' },
    to:   { opacity: '1', transform: 'translateY(0)' },
  },
},
animation: {
  shimmer:  'shimmer 1.5s infinite linear',
  'fade-in':'fade-in 0.15s ease-out',
},
```

### `cn()` Usage Pattern

Throughout the codebase, `cn()` is used for conditional class names:

```jsx
// Merge conditional + override classes cleanly
<input
  className={cn(
    'w-full px-4 py-2 rounded border text-sm',           // base
    error ? 'border-red-400 bg-red-50' : 'border-gray-300', // conditional
    className                                             // override from parent
  )}
/>
```

---

## 21. PWA & SEO

### Web App Manifest

```json
{
  "name": "Flipkart",
  "short_name": "Flipkart",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#f1f3f6",
  "theme_color": "#2874f0",
  "icons": [{ "src": "/flipkart-icon.svg", "sizes": "any", "type": "image/svg+xml", "purpose": "any maskable" }]
}
```

This enables:
- Android Chrome → "Add to Home Screen" → full-screen app
- iOS Safari → standalone mode (no browser chrome)
- Correct splash screen background and status bar colour

### SEO

- `<title>` and `<meta name="description">` on every page
- `document.title` updated dynamically on route/filter changes
- `robots.txt` allows all public pages, disallows `/profile` and `/cart`
- Semantic HTML throughout (helps crawlers understand page structure)
- All images have meaningful `alt` text

---

## 22. Build System

### Vite Configuration

```js
// vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    minify: 'terser',
    terserOptions: {
      compress: { drop_console: true, drop_debugger: true },
      format:   { comments: false },
    },
    chunkSizeWarningLimit: 500,
    assetsInlineLimit: 4096,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          query:  ['@tanstack/react-query'],
          utils:  ['clsx', 'tailwind-merge', 'react-hot-toast'],
        },
      },
    },
    target: 'es2015',
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', '@tanstack/react-query'],
  },
});
```

### Production Build Output

```
dist/index.html                         2.80 kB │ gzip:  1.20 kB
dist/assets/index.css                  30.84 kB │ gzip:  6.25 kB
dist/assets/vendor.js                   0.03 kB │ gzip:  0.05 kB  ← react/react-dom (runtime)
dist/assets/LoginPage.js                4.54 kB │ gzip:  1.93 kB
dist/assets/ProfilePage.js              8.76 kB │ gzip:  2.62 kB
dist/assets/HomePage.js                10.11 kB │ gzip:  3.84 kB
dist/assets/ProductListPage.js         12.27 kB │ gzip:  4.01 kB
dist/assets/CartPage.js                14.29 kB │ gzip:  4.51 kB
dist/assets/router.js                  32.16 kB │ gzip: 11.34 kB  ← react-router-dom
dist/assets/query.js                   39.98 kB │ gzip: 11.79 kB  ← @tanstack/react-query
dist/assets/utils.js                   40.27 kB │ gzip: 13.00 kB  ← clsx, tailwind-merge, toast
dist/assets/index.js                  200.88 kB │ gzip: 62.96 kB  ← React core + shared components
```

### Key npm Scripts

```bash
npm run dev      # Vite dev server with HMR at http://localhost:5173
npm run build    # Production build to dist/
npm run preview  # Preview the production build locally
npm run lint     # ESLint with React Hooks rules
```

---

## 23. What Makes This Code High Quality

### 1. URL as the single source of truth

The entire filter/search/sort/pagination state lives in the URL. This is the correct mental model for a search/browse interface — the URL IS the state. No `useState` for filter values means no synchronisation bugs, automatic back-button support, and fully shareable deep links.

### 2. Zero-cost abstractions

Every abstraction earns its place:
- `useUrlFilters` — wraps `useSearchParams` with domain semantics (page reset on filter change, type coercion)
- `useDebounce` — a 12-line hook with correct cleanup, used in multiple places
- `cn()` — 2 lines that eliminate an entire class of CSS merge bugs
- `LazyImage` — 45 lines that handle loading states, fallbacks, and CLS prevention once, used 30+ times

No over-engineered abstractions — three similar patterns are kept as three separate instances rather than forced into a premature abstraction.

### 3. React Query as the data layer

Rather than scattered `useEffect + fetch + setState` patterns (which lead to race conditions, stale data, and loading state management hell), all server data goes through TanStack Query. This gives:
- Automatic deduplication of identical requests
- Background refetching on stale data
- Cache sharing between components (product grid and detail page share the same cache key)
- `placeholderData` for instant page transitions

### 4. Security without a server

This is a frontend-only app, but it still implements real security practices:
- Passwords hashed with SHA-256 before storage (not plaintext)
- Session tokens generated with `crypto.randomUUID()` (not predictable IDs)
- CSP meta tag blocking XSS script injection
- Fetch timeouts preventing UI hangs on bad network conditions

### 5. Performance built-in, not bolted on

- LCP image is preloaded from the HTML `<head>` with `imagesrcset` — the browser starts downloading the correct resolution before JavaScript even parses
- `React.memo` on `ProductCard` + `useCallback` on all handlers = grid of 20 cards does not re-render when filters change
- Terser `drop_console: true` removes ~40 kB of debug code from production

### 6. Defensive UI

The app handles every failure state gracefully:
- Network timeout → AbortController cancels the fetch, React Query shows error state
- Image load failure → `onError` swaps to a fallback SVG (never a broken image icon)
- Chunk load failure → ErrorBoundary shows a retry button
- Unauthenticated access → ProtectedRoute redirects with return URL preserved
- Empty cart → dedicated EmptyCart component with CTA
- Zero search results → empty state with suggestion to clear filters

### 7. Accessibility as a first-class concern

Not an afterthought — every interactive element has an accessible name, the carousel has full ARIA semantics, keyboard users can skip navigation via the skip link, and loading states announce themselves via `aria-busy`.

---

## Quick Start

```bash
# Clone and install
git clone <repo-url>
cd filpkart-clone
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Build for production
npm run build
npm run preview

# Test credentials (DummyJSON users)
Username: emilys
Password: emilyspass
```

### Environment Variables

```env
# .env
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxx   # placeholder → demo mode
# Replace with real Razorpay test key to enable actual payment modal
```

---

*Built with React 19 · Vite 5 · Tailwind CSS v3 · TanStack Query v5 · React Router v6*
