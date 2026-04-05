# Flipkart API

NestJS + Prisma backend for the Flipkart clone workspace.

This API powers:

- admin authentication
- product CRUD
- category management
- image upload
- public product/category endpoints used by the storefront

## Tech stack

- NestJS 11
- Prisma 7
- PostgreSQL
- JWT auth
- Swagger

## Project structure

- `src/auth`: admin login and JWT strategy
- `src/products`: public product endpoints and admin product CRUD
- `src/categories`: public category endpoints and admin category management
- `src/upload`: admin-only image upload
- `src/prisma`: Prisma service/module
- `prisma/schema.prisma`: database schema
- `prisma/seed.ts`: seed script
- `scripts/db-setup.ts`: creates the PostgreSQL database if missing

## Environment

Create `flipkart-api/.env`:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/flipkart"
JWT_SECRET="flipkart-admin-jwt-secret-change-in-production"
JWT_EXPIRES_IN="8h"
PORT=3001
```

Notes:

- replace `your_password` with your PostgreSQL password
- the database name in the example is `flipkart`
- the API defaults to port `3001`

## PostgreSQL setup

This project assumes PostgreSQL is already installed and running locally.

If you are on Windows PowerShell and `npm run ...` is blocked by execution policy, use `npm.cmd run ...`.

### First-time setup

From `flipkart-api/`:

```powershell
npm install
npm.cmd run db:setup
npm.cmd run db:push
npm.cmd run db:seed
```

What each command does:

- `db:setup`: creates the database from `DATABASE_URL` if it does not exist
- `db:push`: pushes the Prisma schema to PostgreSQL
- `db:seed`: seeds admin user, categories, and products

You can also run the full flow with:

```powershell
npm.cmd run db:init
```

## Available scripts

```powershell
npm.cmd run start:dev
npm.cmd run build
npm.cmd run start:prod
npm.cmd run db:setup
npm.cmd run db:push
npm.cmd run db:seed
npm.cmd run db:init
```

## Seed data

The seed script:

- creates the admin account
- fetches categories and products from DummyJSON
- stores products in PostgreSQL
- adds category images using Unsplash URLs

Default admin credentials:

- username: `admin`
- password: `admin123`

Change these before using the project beyond local development.

## Running the API

Start the development server:

```powershell
npm.cmd run start:dev
```

API base URL:

```text
http://localhost:3001
```

Swagger docs:

```text
http://localhost:3001/api/docs
```

## CORS

The API currently allows:

- `http://localhost:5173`
- `http://localhost:5174`
- `http://localhost:4173`

These match the local Vite storefront/admin ports currently used in this workspace.

## Main endpoints

Public:

- `GET /products`
- `GET /products/search`
- `GET /products/category/:slug`
- `GET /products/:id`
- `GET /products/categories`
- `GET /categories`

Admin:

- `POST /auth/admin/login`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`
- `POST /categories`
- `DELETE /categories/:slug`
- `POST /upload/image`

## Frontend integration

### Admin app

The admin app defaults to:

```env
VITE_ADMIN_API_URL=http://localhost:3001
```

It uses:

- `POST /auth/admin/login`
- Bearer JWT auth for protected routes
- product/category CRUD endpoints

### Storefront app

The storefront can be pointed to this API with:

```env
VITE_API_URL=http://localhost:3001
```

Important:

- the storefront still has some frontend-local auth/cart/order behavior
- the product/category endpoints are compatible with its current data access layer

## Uploads

Uploaded images are stored in:

```text
flipkart-api/uploads
```

They are served publicly from:

```text
/uploads/<filename>
```

## Troubleshooting

### `client password must be a string`

Usually means `DATABASE_URL` is missing or malformed.

Check:

- `.env` exists
- `DATABASE_URL` is quoted correctly
- username/password/host/port are valid

Example:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/flipkart"
```

### `Database "flipkart" does not exist`

Run:

```powershell
npm.cmd run db:setup
```

### `table does not exist`

Run:

```powershell
npm.cmd run db:push
```

### Seed fails while fetching DummyJSON

The seed depends on external network access to:

```text
https://dummyjson.com
```

If that service is unavailable, seeding products/categories will fail.

## Suggested next improvements

- add a committed Prisma migration history instead of relying only on `db push`
- add `.env.example`
- replace demo admin credentials with configurable seed values
- document deployment configuration for production
