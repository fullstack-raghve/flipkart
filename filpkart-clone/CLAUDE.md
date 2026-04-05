# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Node.js Version Requirement

The system default Node is v12 (too old for Vite 5). Switch to Node 22 via nvm before running any command:

```bash
nvm use 22
```

Then run commands normally:
```bash
npm run dev
npm run build
```

---

## Commands

```bash
npm run dev        # Vite dev server with HMR → http://localhost:5173
npm run build      # Production build (Terser minification, outputs to dist/)
npm run preview    # Serve the production build locally
npm run lint       # ESLint with React Hooks rules
```

When installing new packages, always add `--legacy-peer-deps`:
```bash
npm install <pkg> --legacy-peer-deps
```

---

## Architecture

### State Management — Three separate layers

| Layer | Tool | Persisted |
|---|---|---|
| Server / async data | TanStack Query (`useProducts`, `useCategories`) | In-memory cache |
| Client global state | React Context + `useReducer` (cart, auth, orders) | `localStorage` |
| URL / filter state | `useSearchParams` via `useUrlFilters` hook | URL search params |

**Never use `useState` for filter/search/sort/page values.** These always live in the URL via `useUrlFilters` (`src/hooks/useUrlFilters.js`) so they are shareable and back-button aware.

### Data Flow on the Product Listing Page

```
URL params → useUrlFilters → useProducts (TanStack Query)
                                  ↓
                          DummyJSON API (via src/lib/api.js)
                                  ↓ useMemo
                          Client-side filter (minPrice/maxPrice/minRating)
                                  ↓
                          ProductGrid → ProductCard
```

When `minPrice`, `maxPrice`, or `minRating` are active, `useProducts` fetches `limit=100` and filters in `useMemo` (DummyJSON doesn't support server-side rating/price filters).

### Code Splitting

Every page in `src/pages/` is `React.lazy()`-loaded in `src/App.jsx`. Each is wrapped in `<ErrorBoundary><Suspense fallback={<PageSkeleton />}>`. New pages must follow this pattern.

### Auth Flow

Two user sources share the same token interface:
1. **DummyJSON users** — real `POST /auth/login` (test: `emilys / emilyspass`)
2. **Locally registered users** — stored in `localStorage.flipkart_registered_users` with SHA-256 hashed passwords (`crypto.subtle`) and `crypto.randomUUID()` tokens

`AuthContext` (`src/context/AuthContext.jsx`) exposes `{ user, token, isAuthenticated, login, signup, logout }`. Auth API logic is in `src/lib/auth.js`.

### API Layer

All fetch calls go through `request()` in `src/lib/api.js` which wraps every request in a 15-second `AbortController` timeout. The base URL reads from `import.meta.env.VITE_API_URL` (defaults to `https://dummyjson.com`). Throw `ApiError` for non-ok responses — React Query's `error` state will carry it.

---

## Key Conventions

### Class names — always use `cn()`

```js
import { cn } from '../../lib/utils';
// cn() = clsx + tailwind-merge — prevents conflicting utility class bugs
className={cn('base-classes', condition && 'conditional', className)}
```

### Price formatting — always use `formatPrice()`

DummyJSON prices are USD. `formatPrice(usd)` from `src/lib/utils.js` multiplies by 83 and formats as INR (₹8,499). Never do raw USD → INR conversion inline.

### Images

- All product images go through `<LazyImage>` (`src/components/ui/LazyImage.jsx`) — handles fade-in, fallback SVG, and aspect-ratio CLS prevention.
- External images (Unsplash) should include `srcSet`, `sizes`, `width`, and `height` attributes to prevent CLS. See `HeroBanner.jsx` and `CategoryCards.jsx` for the pattern.
- The first/hero image on any page: add `loading="eager" fetchpriority="high"`.

### Adding a new filter

1. Add the param to the `filters` object in `useUrlFilters.js`
2. Pass it to `useProducts` in `ProductListPage.jsx`
3. Apply client-side filtering in the `useMemo` inside `useProducts.js`
4. Add a label + `formatValue` case in `ActiveFilters.jsx`
5. Add UI in `FilterSidebar.jsx`

### Toasts

```js
import toast from 'react-hot-toast';
toast.success('Added to cart');
toast.error('Something went wrong');
```

---

## Environment

```env
# .env
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxx  # placeholder = demo payment mode
```

The Razorpay SDK is loaded dynamically (on checkout only) from `https://checkout.razorpay.com/v1/checkout.js`. When the key is the placeholder value, payment is simulated with a `pay_DEMO_` prefix — no modal opens.
