# Interview Question Answer Guide

This guide is based on this Flipkart clone project and is meant for interview preparation using the actual stack and implementation choices in this workspace.

Project areas covered:

- storefront: `filpkart-clone`
- admin panel: `flipkart-admin`
- backend API: `flipkart-api`
- database: PostgreSQL + Prisma
- feature example: dynamic hero banners

## 1. Project Overview

### Q1. What is the architecture of this project?

Answer:

This project is split into three apps:

- `flipkart-api`: NestJS backend with Prisma and PostgreSQL
- `flipkart-admin`: React admin panel for managing products, categories, and hero banners
- `filpkart-clone`: React storefront for customer-facing pages

The backend acts as the source of truth for catalog and banner data. The admin panel calls the backend directly using JWT-protected endpoints. The storefront consumes public endpoints for products, categories, and hero banners.

### Q2. Why was the project split into three separate apps instead of one monolith frontend?

Answer:

The separation keeps concerns clear:

- admin workflows are isolated from customer-facing UI
- deployment and permissions are easier to reason about
- admin auth is different from storefront user flows
- the backend can serve both clients cleanly through REST endpoints

It also makes the codebase easier to maintain because admin and storefront have different UX and data needs.

### Q3. What tech stack is used in this project?

Answer:

Backend:

- NestJS
- Prisma
- PostgreSQL
- JWT auth
- Swagger

Frontend storefront:

- React
- Vite
- React Router
- TanStack Query
- Tailwind CSS

Frontend admin:

- React
- Vite
- React Router
- TanStack Query
- React Hook Form
- Axios

## 2. Backend / NestJS

### Q4. Why did you choose NestJS for the backend?

Answer:

NestJS gives a modular and structured architecture out of the box. For this project, that helped organize the API into modules like:

- `auth`
- `products`
- `categories`
- `upload`
- `banners`

It also integrates well with validation, guards, Swagger, and dependency injection, which made the API easier to scale as features were added.

### Q5. How is the NestJS backend organized in this project?

Answer:

Each feature is split into:

- module
- controller
- service
- DTOs when needed

Examples:

- `src/products`
- `src/categories`
- `src/banners`

Controllers handle HTTP routes, services contain business logic, and Prisma handles persistence.

### Q6. How is request validation handled?

Answer:

The app uses NestJS `ValidationPipe` globally in `main.ts` with:

- `whitelist: true`
- `transform: true`

DTOs use `class-validator` and `class-transformer` to validate request bodies and convert types. For example, numeric fields like `price`, `stock`, and `sortOrder` are transformed into numbers before reaching the service layer.

### Q7. How is API documentation handled?

Answer:

Swagger is configured in `flipkart-api/src/main.ts`. Tags are defined for:

- products
- categories
- banners
- admin-products
- admin-categories
- admin-banners
- upload
- auth

This makes it easy to test both public and JWT-protected endpoints from `/api/docs`.

### Q8. How is authentication implemented for admin routes?

Answer:

Admin authentication is implemented with JWT:

- admin logs in via `POST /auth/admin/login`
- the backend verifies username and password using bcrypt
- a JWT is returned
- protected routes use `JwtAuthGuard`
- the JWT strategy extracts the bearer token and validates the payload

This keeps public routes open while protecting admin write operations.

### Q9. Why is JWT a good fit here?

Answer:

JWT works well because:

- admin authentication is stateless
- the admin app is a separate client
- bearer token auth is straightforward for REST APIs
- it integrates cleanly with Nest guards and Swagger authorization

### Q10. What is the role of the `banners` module?

Answer:

The `banners` module supports dynamic homepage hero banners. It exposes:

- a public endpoint: `GET /banners/hero`
- admin CRUD endpoints for create, update, list, and delete

This allows the homepage hero section to be managed from the admin panel instead of being hardcoded in the storefront.

## 3. Prisma / PostgreSQL

### Q11. Why did you use Prisma in this project?

Answer:

Prisma was useful because it provides:

- a typed schema
- generated client APIs
- easy integration with PostgreSQL
- clear data modeling for entities like `Product`, `Category`, `Review`, `AdminUser`, and `HeroBanner`

It improved developer speed and reduced manual SQL for standard CRUD operations.

### Q12. How do you add a new table to the database in this project?

Answer:

The process is:

1. update `flipkart-api/prisma/schema.prisma`
2. run `npx.cmd prisma generate`
3. run `npx.cmd prisma db push`
4. optionally run `npm.cmd run db:seed`

For example, this is how the `HeroBanner` table was added.

### Q13. What problem did you face with PostgreSQL sequences after seeding products?

Answer:

Products were seeded with explicit IDs from DummyJSON. PostgreSQL does not automatically advance the autoincrement sequence when explicit IDs are inserted. That caused admin-created products to fail with unique constraint violations on `id`.

The fix was:

- create a sequence repair script
- sync the sequence to `MAX(id)` after seeding

That script was added as `db:repair-sequences`.

### Q14. Why is sequence repair important in this project?

Answer:

Because seeded products reuse external IDs from DummyJSON. If the sequence is not repaired, the next insert may try to reuse an already existing ID, breaking admin product creation.

### Q15. What entities exist in the database?

Answer:

Main entities are:

- `AdminUser`
- `Category`
- `Product`
- `Review`
- `HeroBanner`

Relationships:

- a `Category` has many `Product`
- a `Product` has many `Review`
- `HeroBanner` is standalone

## 4. Admin Panel

### Q16. What is the purpose of the admin panel?

Answer:

The admin panel is used to manage platform content:

- product creation and editing
- category management
- hero banner management
- image uploads

It is separate from the storefront because the workflow and access rules are different.

### Q17. How does the admin panel communicate with the backend?

Answer:

It uses Axios through a shared API client. The client:

- uses `VITE_ADMIN_API_URL`
- automatically adds the bearer token from `localStorage`
- redirects to login on `401`

This keeps admin auth centralized in one place.

### Q18. Why use React Hook Form in the admin app?

Answer:

React Hook Form helps build forms with less boilerplate and better performance. In this project it is especially useful for:

- product forms
- banner forms
- validation and error handling
- edit mode with prefilled values

### Q19. How is image upload handled in admin?

Answer:

The admin app reuses a common `ImageUploader` component. It uploads files to:

- `POST /upload/image`

The backend stores the file in `uploads/` and returns a public URL. The admin form then stores that URL in the related entity such as product thumbnail or hero banner image.

### Q20. How was the hero banner admin feature implemented?

Answer:

A new page was added in the admin app:

- `src/pages/BannersPage.jsx`

It supports:

- list all banners
- create banner
- edit banner
- delete banner
- upload image
- set active state
- set sort order

This page calls the new banner endpoints on the backend.

## 5. Storefront / React

### Q21. How is data fetching handled in the storefront?

Answer:

The storefront uses TanStack Query for server-state management. It is used for:

- product list fetching
- single product fetching
- category fetching
- hero banner fetching

Benefits:

- caching
- stale time control
- reduced duplicate requests
- better loading/error states

### Q22. How is product filtering implemented in the storefront?

Answer:

The product listing page stores filter state in the URL using `useSearchParams`. This includes:

- search query
- category
- sort
- page
- min price
- max price
- min rating

This makes the listing shareable and preserves state across refresh and navigation.

### Q23. Why keep filter state in the URL instead of local state?

Answer:

Because URL-driven state gives:

- shareable filtered links
- better browser back/forward behavior
- page refresh persistence
- easier debugging

That is more suitable for an e-commerce listing page than plain in-memory state.

### Q24. How does the storefront hero banner work now?

Answer:

It used to be a static hardcoded component. It now:

- calls `GET /banners/hero`
- renders active banners dynamically
- keeps carousel behavior if multiple banners are returned
- shows a loading skeleton
- falls back to a default local banner if the API returns nothing

This made the homepage content manageable from the admin panel.

### Q25. How are uploaded image URLs handled on the storefront?

Answer:

The shared API layer normalizes relative asset paths like `/uploads/...` into full URLs based on the backend origin. That allows admin-uploaded images to work correctly in the storefront without every component having to implement that logic separately.

### Q26. Why keep a fallback hero banner in the storefront?

Answer:

A fallback prevents the homepage from looking broken if:

- the API returns no banner
- the backend is temporarily unavailable
- a fresh local setup has not created banners yet

It improves resilience without hiding that the main data source is the API.

## 6. React Design Decisions

### Q27. Why use TanStack Query instead of manual `useEffect` fetching everywhere?

Answer:

TanStack Query reduces complexity by handling:

- caching
- request deduplication
- loading states
- stale data control
- refetch behavior

For a project with repeated catalog queries, it is much cleaner than writing manual fetch logic in many components.

### Q28. How is code splitting used in the storefront?

Answer:

The storefront lazily loads pages in `App.jsx` using `React.lazy` and `Suspense`. That reduces initial bundle cost and improves first load performance.

### Q29. How is protected routing handled in the storefront?

Answer:

Protected pages such as `/profile` are wrapped with a `ProtectedRoute` component. It checks auth state from the custom auth context and redirects unauthenticated users to `/login`.

### Q30. What is the current limitation of storefront auth?

Answer:

Storefront auth is still mostly demo/local behavior:

- login falls back to DummyJSON auth
- signup stores users locally
- cart and orders are stored in `localStorage`

It is separate from admin auth and not yet backed by a real customer user system in the Nest API.

## 7. Feature Deep Dive

### Q31. Walk me through the banner feature end-to-end.

Answer:

Flow:

1. Admin uploads an image using the shared upload endpoint.
2. Admin creates or updates a hero banner in the admin panel.
3. Backend stores the banner in PostgreSQL.
4. Storefront calls `GET /banners/hero`.
5. The homepage hero component renders active banners dynamically.

This feature touches all three apps and is a good example of full-stack coordination.

### Q32. What was the hardest part of the banner feature?

Answer:

The main challenge was coordinating changes across:

- Prisma schema
- NestJS API
- admin CRUD UI
- storefront rendering

Another important point was making the storefront resilient, so a fallback banner and API normalization layer were added.

### Q33. What improvements would you make next to the banner feature?

Answer:

Next improvements could be:

- scheduling with `startAt` and `endAt`
- separate desktop/mobile images
- drag-and-drop ordering
- preview in admin
- analytics on banner click-through

## 8. Debugging / Real Issues From This Project

### Q34. What real bugs did you debug in this project?

Answer:

Examples:

- seed script not loading `.env`, which caused database connection issues
- PostgreSQL database not existing yet
- Prisma engine download problems during schema push/generate
- sequence drift after seeding explicit product IDs
- CSP blocking storefront API requests
- DummyJSON category payload shape changing from strings to objects

These were practical full-stack debugging issues, not just coding exercises.

### Q35. How did you fix the seed connection issue?

Answer:

The seed script was updated to explicitly load `dotenv/config` and fail clearly if `DATABASE_URL` is missing. That made the database connection path much more reliable.

### Q36. How did you fix the CSP issue?

Answer:

The storefront `index.html` had a restrictive Content Security Policy that allowed connections only to DummyJSON and DiceBear. It was updated to allow:

- `http://localhost:3001`
- local image loading from the backend
- local Vite websocket origins for HMR

### Q37. How did you handle API response shape differences from DummyJSON?

Answer:

The seed script was updated to normalize category payloads because DummyJSON’s category endpoint now returns objects like `{ slug, name, url }` instead of just strings. The storefront API layer also normalizes backend data into a consistent shape for components.

## 9. Interview Closing Questions

### Q38. If you had to productionize this project, what would you change first?

Answer:

Top changes:

- replace `db push` with proper Prisma migrations
- add real customer auth and order persistence
- add role/permission hardening
- move secrets into proper env management
- improve validation and error handling
- add monitoring/logging
- add tests around product/banner/admin flows

### Q39. What part of this project best demonstrates full-stack ability?

Answer:

The hero banner feature is a strong example because it required:

- database modeling
- Prisma updates
- NestJS module/controller/service work
- admin CRUD UI
- storefront integration
- image upload reuse
- build verification

It shows end-to-end ownership across frontend and backend.

### Q40. What part best demonstrates debugging ability?

Answer:

The PostgreSQL sequence issue is a strong example. The app failed only when creating new products after seeding. The root cause was not the create endpoint itself but sequence drift caused by explicit seeded IDs. Fixing that required understanding PostgreSQL behavior, Prisma usage, and the project’s data flow.

## 10. Short Self-Intro Based On This Project

Question:

Tell me about a recent full-stack project you worked on.

Answer:

I worked on a Flipkart clone with three main apps: a NestJS + Prisma + PostgreSQL backend, a React admin panel, and a React storefront. I implemented and debugged features across all three layers. For example, I built a dynamic hero banner system where banners are stored in PostgreSQL, managed from the admin panel, exposed through NestJS APIs, and rendered dynamically on the homepage. I also handled practical issues like schema updates, seed reliability, PostgreSQL sequence repair, CSP fixes, and frontend API integration. That project gave me strong hands-on experience with real full-stack coordination rather than isolated coding tasks.
