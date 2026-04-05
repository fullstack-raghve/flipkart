# Banner Implementation

This document summarizes the hero banner feature implemented across the API, admin panel, and storefront.

## Goal

Make the homepage hero banner dynamic by:

- storing banner records in PostgreSQL
- managing banners from the admin panel
- serving active banners through the API
- rendering banners dynamically on the storefront

## Phase 1: Backend API

### What was implemented

Hero banner support was added to the NestJS + Prisma backend.

### Database

Added `HeroBanner` model in:

- `flipkart-api/prisma/schema.prisma`

Fields:

- `id`
- `title`
- `subtitle`
- `image`
- `ctaText`
- `ctaLink`
- `isActive`
- `sortOrder`
- `createdAt`
- `updatedAt`

### How the database table was added

The banner table was added through Prisma schema changes and a schema push.

Step-by-step:

1. Add the new Prisma model in:

- `flipkart-api/prisma/schema.prisma`

2. Regenerate Prisma Client:

```powershell
npx.cmd prisma generate
```

3. Push the schema to PostgreSQL:

```powershell
npx.cmd prisma db push
```

4. Seed the new table if needed:

```powershell
npm.cmd run db:seed
```

What this did in practice:

- created the `HeroBanner` table in the `flipkart` PostgreSQL database
- updated Prisma Client so `prisma.heroBanner` became available in the code
- inserted a default banner through the seed script

### How to add a new banner column later

If a new banner field is needed later, for example:

```prisma
badge String?
```

then the update flow is:

1. edit `flipkart-api/prisma/schema.prisma`
2. run:

```powershell
npx.cmd prisma generate
npx.cmd prisma db push
```

3. if required, update seed data:

```powershell
npm.cmd run db:seed
```

4. then update:

- DTOs
- service/controller
- admin form
- storefront rendering

### Commands used for the banner backend

```powershell
npx.cmd prisma generate
npx.cmd prisma db push
npm.cmd run db:seed
npm.cmd run build
```

### Seed support

Updated:

- `flipkart-api/prisma/seed.ts`

What it now does:

- seeds a default hero banner if none exists
- syncs the `HeroBanner` sequence after seeding

### API module

Created:

- `flipkart-api/src/banners/banners.module.ts`
- `flipkart-api/src/banners/banners.service.ts`
- `flipkart-api/src/banners/banners.controller.ts`
- `flipkart-api/src/banners/dto/create-hero-banner.dto.ts`
- `flipkart-api/src/banners/dto/update-hero-banner.dto.ts`

### Endpoints

Public:

- `GET /banners/hero`

Admin JWT protected:

- `GET /banners/hero/all`
- `GET /banners/hero/:id`
- `POST /banners/hero`
- `PUT /banners/hero/:id`
- `DELETE /banners/hero/:id`

### App wiring

Updated:

- `flipkart-api/src/app.module.ts`
- `flipkart-api/src/main.ts`

What changed:

- registered `BannersModule`
- added Swagger tags for public and admin banner APIs

### Verification done

- Prisma client regenerated
- Prisma schema pushed to PostgreSQL
- seed rerun successfully
- Nest build passed
- default hero banner confirmed in database

## Phase 2: Admin Panel

### What was implemented

Hero banner CRUD UI was added to the admin app.

### Files added/updated

Added:

- `flipkart-admin/src/pages/BannersPage.jsx`

Updated:

- `flipkart-admin/src/App.jsx`
- `flipkart-admin/src/components/Sidebar.jsx`

### Admin features

The admin page now supports:

- list all hero banners
- create a new banner
- edit an existing banner
- delete a banner
- upload banner image using the existing upload API
- set title, subtitle, CTA text, CTA link
- toggle active/inactive
- set `sortOrder`

### API integration used in admin

The admin page calls:

- `GET /banners/hero/all`
- `POST /banners/hero`
- `PUT /banners/hero/:id`
- `DELETE /banners/hero/:id`
- `POST /upload/image`

### Verification done

- admin production build passed

## Phase 3: Storefront

### What was implemented

The storefront hero banner was changed from static hardcoded slides to API-driven slides.

### Files updated

Updated:

- `filpkart-clone/src/lib/api.js`
- `filpkart-clone/src/components/home/HeroBanner.jsx`

### Storefront data layer

Added:

- `getHeroBanners()`

Also added normalization for banner payloads:

- resolves relative asset URLs such as `/uploads/...`
- ensures safe defaults for subtitle, CTA text, CTA link, active state, and sort order

### Storefront hero behavior

The homepage hero section now:

- calls `GET /banners/hero`
- renders active banners dynamically
- keeps carousel behavior when multiple banners exist
- resets cleanly when banner data changes
- shows a loading skeleton during initial fetch
- uses a local fallback banner if API returns nothing

### Verification done

- storefront production build passed

## Final banner flow

The completed banner feature now works like this:

1. Admin uploads a banner image using the existing upload endpoint.
2. Admin creates or updates a hero banner record in the banner management page.
3. API stores the banner in PostgreSQL.
4. Storefront calls `GET /banners/hero`.
5. Homepage hero section renders the active banner data dynamically.

## Key design decisions

- Reused the existing upload system instead of creating a second one.
- Used `isActive` and `sortOrder` for simple visibility and ordering control.
- Kept public read and admin write responsibilities separated.
- Added a fallback banner in the storefront so the homepage never renders empty.
- Seeded a default banner so local development works immediately.

## Current limitations

- no banner scheduling yet
- no separate mobile/desktop images yet
- no drag-and-drop ordering yet
- no admin dashboard preview widget yet

## Good next steps

- add banner scheduling with `startAt` and `endAt`
- support separate desktop/mobile banner images
- add drag-and-drop sort ordering in admin
- add live storefront preview from admin
- add banner documentation to project README files
