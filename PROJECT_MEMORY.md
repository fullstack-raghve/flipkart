# Flipkart Clone Project Memory

This file is a durable workspace memory for future Codex sessions.

## Workspace layout

- `filpkart-clone/`: customer-facing storefront app built with React + Vite + Tailwind.
- `flipkart-admin/`: separate admin panel built with React + Vite + Tailwind.
- `flipkart-api/`: NestJS API with Prisma and PostgreSQL.
- `project-run.md`: onboarding runbook with commands to set up DB, API, admin, and storefront locally.
- `banner-implement.md`: implementation notes for the dynamic hero banner feature across all three apps.
- `CLAUDE.md`: existing repo notes/instructions.

Note: the storefront folder is spelled `filpkart-clone` in the filesystem.

## High-level architecture

- The API is the source of truth for admin product/category management.
- The admin app talks directly to the Nest API and uses JWT auth.
- The storefront now uses the Nest API for catalog data and hero banners.
- The storefront user auth, cart, and order history are browser-local flows using `localStorage`.

## Backend summary (`flipkart-api`)

Tech stack:

- NestJS 11
- Prisma 7
- PostgreSQL
- JWT auth for admin
- Swagger at `/api/docs`
- Multer uploads served from `/uploads`

Main modules:

- `src/auth`: admin login and JWT strategy
- `src/banners`: public hero banner endpoints plus admin banner CRUD
- `src/products`: public product endpoints plus admin CRUD
- `src/categories`: public category endpoints plus admin create/delete
- `src/upload`: admin-only image upload endpoint
- `src/prisma`: Prisma service/module

Important files:

- `flipkart-api/src/main.ts`: CORS, validation pipe, Swagger, static upload serving
- `flipkart-api/src/app.module.ts`: top-level module wiring
- `flipkart-api/prisma/schema.prisma`: data model
- `flipkart-api/prisma/seed.ts`: seeds admin user + categories/products from DummyJSON

Public API behavior:

- `GET /banners/hero`: returns active hero banners ordered by `sortOrder`
- `GET /products`: paginated products, supports `limit`, `skip`, `sortBy`, `order`
- `GET /products/search`: search by title/description/brand
- `GET /products/category/:slug`: filter by category
- `GET /products/:id`: product detail
- `GET /products/categories`: returns category slug array for DummyJSON compatibility
- `GET /categories`: returns category objects with `slug`, `name`, `image`

Admin API behavior:

- `POST /auth/admin/login`: returns JWT token
- `GET /banners/hero/all`: list all hero banners
- `GET /banners/hero/:id`: get a single hero banner
- `POST /banners/hero`: create hero banner
- `PUT /banners/hero/:id`: update hero banner
- `DELETE /banners/hero/:id`: delete hero banner
- `POST /products`: create product
- `PUT /products/:id`: update product
- `DELETE /products/:id`: delete product
- `POST /categories`: create category
- `DELETE /categories/:slug`: delete category
- `POST /upload/image`: upload image, returns relative `/uploads/...` URL

Data model:

- `HeroBanner`: homepage banner content with active state and sort order
- `Category`: `slug`, `name`, optional `image`
- `Product`: title, description, price, discount, rating, stock, brand, thumbnail, images, `categorySlug`
- `Review`: product reviews
- `AdminUser`: username + password hash

Seed behavior:

- Creates admin user:
  - username: `admin`
  - password: `admin123`
- Creates a default hero banner if none exists
- Pulls category and product data from DummyJSON
- Adds category images using Unsplash URLs
- Upserts products using DummyJSON IDs

Environment assumptions:

- API port defaults to `3001`
- JWT secret falls back to `fallback-secret` if `JWT_SECRET` is missing
- CORS currently allows `http://localhost:5173`, `http://localhost:5174`, and `http://localhost:4173`

## Storefront summary (`filpkart-clone`)

Tech stack:

- React 19
- Vite
- Tailwind
- React Router 6
- TanStack Query
- `react-hot-toast`

Main app structure:

- `src/main.jsx`: providers for router, query client, auth, orders, cart
- `src/App.jsx`: route tree and lazy-loaded pages
- `src/components/layout/Layout.jsx`: shared header/footer shell

Main pages:

- `/`: home page with hero, categories, flash deals, and product sections
- `/products`: product listing page with URL-driven filters
- `/products/:id`: product detail page
- `/cart`: cart page
- `/login`, `/signup`: auth pages
- `/profile`: protected profile page

Important behavior:

- Product listing state lives in the URL via `src/hooks/useUrlFilters.js`
- `src/hooks/useProducts.js` uses React Query and supports:
  - search
  - category
  - sort
  - pagination
  - client-side min/max price and rating filters
- `src/lib/api.js` defaults to `http://localhost:3001`
- storefront now fetches categories from `GET /categories`
- storefront now fetches hero banners from `GET /banners/hero`
- relative image URLs such as `/uploads/...` are normalized against the API origin in the shared API layer

Storefront auth details:

- `src/lib/auth.js` uses `VITE_STOREFRONT_AUTH_URL` and still defaults to DummyJSON auth endpoints
- Signup is simulated locally:
  - stores registered users in `localStorage`
  - stores hashed password using Web Crypto SHA-256
  - stores a generated local token
- `src/context/AuthContext.jsx` persists token/user to `localStorage`

Local-only state:

- Cart is persisted in `localStorage` via `src/context/CartContext.jsx`
- Orders are persisted in `localStorage` via `src/context/OrderContext.jsx`

Important caveat:

- Storefront auth is not integrated with the Nest admin auth system.
- Storefront user accounts/orders are frontend-only demo behavior right now.

## Admin summary (`flipkart-admin`)

Tech stack:

- React 19
- Vite
- Tailwind
- React Router 7
- TanStack Query
- `react-hook-form`
- Axios

Main app structure:

- `src/App.jsx`: router, query client, admin auth provider, protected admin layout
- `src/api/client.js`: axios client with bearer token interceptor
- `src/context/AdminAuthContext.jsx`: login/logout state using `admin_token`

Routes:

- `/login`: admin login
- `/`: dashboard
- `/banners`: hero banner management
- `/products`: product list with pagination/search/delete
- `/products/new`: create product
- `/products/:id/edit`: edit product
- `/categories`: create/delete categories

Admin/API relationship:

- `VITE_ADMIN_API_URL` defaults to `http://localhost:3001`
- Admin login calls `POST /auth/admin/login`
- Axios interceptor injects `Authorization: Bearer <token>`
- Any `401` clears token and redirects to `/login`

Important admin files:

- `src/pages/BannersPage.jsx`: hero banner create/edit/delete UI
- `src/pages/ProductsPage.jsx`: product table, search, delete
- `src/pages/ProductFormPage.jsx`: create/edit form, category dropdown, image uploader
- `src/pages/CategoriesPage.jsx`: category create/delete UI
- `src/components/ImageUploader.jsx`: hooks into upload endpoint for thumbnails

## Suggested local run order

Backend:

- from `flipkart-api`: `npm install`
- configure `DATABASE_URL`
- run Prisma migration/push as needed
- seed with `npm run seed`
- start with `npm run start:dev`

Admin:

- from `flipkart-admin`: `npm install`
- optional env: `VITE_ADMIN_API_URL=http://localhost:3001`
- run `npm run dev`

Storefront:

- from `filpkart-clone`: `npm install`
- set `VITE_API_URL=http://localhost:3001`
- keep `VITE_STOREFRONT_AUTH_URL=https://dummyjson.com` unless storefront user auth is also replaced
- run `npm run dev`

## Things to remember in future sessions

- Onboarding/run commands are documented in `project-run.md`.
- Banner feature implementation details are documented in `banner-implement.md`.
- If the task is about admin CRUD, start in `flipkart-admin` and `flipkart-api`.
- If the task is about homepage hero content, check all three:
  - backend banner endpoints
  - admin `BannersPage`
  - storefront `HeroBanner`
- If the task is about customer auth/orders/cart, much of it is still frontend-local.
- If the task is about product/category data consistency, check both:
  - storefront `src/lib/api.js`
  - API product/category endpoints
- There are some encoding artifacts in terminal output/comments, but source intent is still readable.

## Good next cleanup candidates

- Add real project README files for all three apps
- Unify storefront auth with a real backend user system if needed
- Decide whether storefront should fully stop depending on DummyJSON
- Add env examples for API/storefront/admin
- Document Prisma setup and seed flow
