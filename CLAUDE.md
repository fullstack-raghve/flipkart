# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

Three independent applications in a monorepo:

| Directory | Purpose | Port |
|---|---|---|
| `filpkart-clone/` | Customer-facing React frontend | 5173 |
| `flipkart-admin/` | Admin dashboard React frontend | 5174 |
| `flipkart-api/` | NestJS REST API backend | 3001 |

Each app has its own `package.json` — there is no root-level package manager or shared workspace config.

---

## Commands

### Customer Frontend (`filpkart-clone/`)
```bash
nvm use 22          # Node 22 required
npm install --legacy-peer-deps
npm run dev         # http://localhost:5173
npm run build
npm run lint
```

### Admin Frontend (`flipkart-admin/`)
```bash
nvm use 22
npm install --legacy-peer-deps
npm run dev         # http://localhost:5174
npm run build
npm run lint
```

### API Backend (`flipkart-api/`)
```bash
npm install
npm run start:dev   # watch mode
npm run build
npm run lint
npm run test        # Jest unit tests
npm run test:e2e    # E2E tests
npm run seed        # Prisma seed database
```

### Database (Prisma)
```bash
# From flipkart-api/
npx prisma migrate dev     # run migrations
npx prisma generate        # regenerate client
npx prisma studio          # DB GUI
```

---

## Environment Setup

**`flipkart-api/.env`**
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/flipkart"
JWT_SECRET="flipkart-admin-jwt-secret-change-in-production"
JWT_EXPIRES_IN="8h"
PORT=3001
```

**`flipkart-admin/.env`**
```
VITE_ADMIN_API_URL=http://localhost:3001
```

**`filpkart-clone/.env`**
```
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxx
# VITE_API_URL=http://localhost:3001
```

No Docker setup — PostgreSQL must be running locally.

---

## Backend Architecture (`flipkart-api`)

NestJS modules: `AuthModule`, `ProductsModule`, `CategoriesModule`, `UploadModule`, `PrismaModule`.

**Prisma Schema Models:** `Category`, `Product`, `Review`, `AdminUser`

**API base:** `http://localhost:3001`
- Swagger/OpenAPI docs: `http://localhost:3001/api/docs`
- Static uploads served at `/uploads`
- CORS allowed origins: `localhost:5173`, `5174`, `4173`

**Auth flow:** Admin-only JWT auth. `POST /auth/admin/login` → returns Bearer token. Protected routes use `JwtAuthGuard` (Passport strategy).

**Global validation:** `ValidationPipe` with `whitelist: true` and `transform: true` applied in `main.ts`.

---

## Customer Frontend Architecture (`filpkart-clone`)

See `filpkart-clone/CLAUDE.md` and `filpkart-clone/PROJECT.md` for full detail. Key patterns:

**Three-layer state management:**
1. **Server state:** TanStack Query (`useProducts`, `useCategories`, `useProduct`)
2. **Global client state:** React Context + useReducer (`AuthContext`, `CartContext`, `OrderContext`)
3. **URL/filter state:** `useUrlFilters` hook via `useSearchParams` (shareable, back-button aware)

**Products data flow:**
```
URL params → useUrlFilters → useProducts (TanStack Query) → DummyJSON API
→ client-side filter (price/rating in useMemo) → ProductGrid
```
> When price/rating filters are active, fetches `limit=100` from API then filters client-side (DummyJSON doesn't support server-side filtering).

**Code splitting:** Every page is `React.lazy()` wrapped in `ErrorBoundary + Suspense` with `PageSkeleton` fallback.

**API layer:** `src/lib/api.js` — `request()` wrapper with 15s `AbortController` timeout. No Axios — uses native `fetch`.

**Conventions:**
- `cn()` from `src/lib/utils.js` for conditional class names (clsx + tailwind-merge)
- `formatPrice()` converts USD → INR (×83)
- `LazyImage` component for all images (fade-in, fallback SVG, CLS prevention)
- Flipkart brand colors defined in `tailwind.config.js`: blue `#2874f0`, yellow `#ff9f00`

**External services:**
- DummyJSON (`https://dummyjson.com`) — products API + auth
- Unsplash — hero/category images
- DiceBear — avatar SVGs
- Razorpay — payment (demo mode when key is placeholder)

---

## Admin Frontend Architecture (`flipkart-admin`)

React 19 + React Router DOM 7 + TanStack Query + React Hook Form + Axios.

**Routing:** All routes behind `ProtectedRoute` (JWT in localStorage). Admin layout has `Sidebar` + nested routes for dashboard, products CRUD, and categories CRUD.

**API calls:** `src/api/` directory with separate files for auth, products, categories. Uses Axios with `Authorization: Bearer <token>` header.

**Forms:** React Hook Form for product create/edit (with `ImageUploader` component that POSTs to `/upload`).

**Auth context:** `AdminAuthContext` stores JWT token and admin user; reads from `localStorage` on init.
