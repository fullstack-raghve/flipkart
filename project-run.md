# Project Run Guide

This file is the onboarding runbook for running the full Flipkart clone workspace locally.

## Workspace apps

- `flipkart-api`: NestJS + Prisma + PostgreSQL backend
- `flipkart-admin`: admin panel
- `filpkart-clone`: customer storefront

## Prerequisites

Install these first:

- Node.js
- npm
- PostgreSQL

Recommended:

- pgAdmin or `psql` for inspecting the database

## Important Windows note

If PowerShell blocks `npm run ...`, use `npm.cmd run ...` instead.

Examples in this guide use `npm.cmd`.

## 1. Clone and open the workspace

Open a terminal in:

```text
c:\Users\Raghvendra Singh\Desktop\Data\Full stack workspace\flipkart-example\flipkart-example
```

## 2. API setup

Go to the API folder:

```powershell
cd flipkart-api
```

Install dependencies:

```powershell
npm install
```

Create `.env` from `.env.example`:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and set your PostgreSQL password:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/flipkart"
JWT_SECRET="flipkart-admin-jwt-secret-change-in-production"
JWT_EXPIRES_IN="8h"
PORT=3001
```

## 3. Database setup

From `flipkart-api/`, run the full bootstrap:

```powershell
npm.cmd run db:init
```

What this does:

- creates the `flipkart` database if missing
- pushes the Prisma schema
- seeds admin user, categories, products, and hero banner
- repairs PostgreSQL sequences

If you want to run each step separately:

```powershell
npm.cmd run db:setup
npm.cmd run db:push
npm.cmd run db:seed
npm.cmd run db:repair-sequences
```

Useful Prisma command if schema changes later:

```powershell
npx.cmd prisma generate
```

## 4. Run the API

From `flipkart-api/`:

```powershell
npm.cmd run start:dev
```

API URLs:

```text
http://localhost:3001
http://localhost:3001/api/docs
```

## 5. Admin setup

Open a new terminal and go to:

```powershell
cd flipkart-admin
```

Install dependencies:

```powershell
npm install
```

Optional: create `.env`

```powershell
Set-Content .env 'VITE_ADMIN_API_URL="http://localhost:3001"'
```

Run admin:

```powershell
npm.cmd run dev
```

Admin app usually runs at:

```text
http://localhost:5174
```

Admin login from seed:

```text
username: admin
password: admin123
```

## 6. Storefront setup

Open another terminal and go to:

```powershell
cd filpkart-clone
```

Install dependencies:

```powershell
npm install
```

Create `.env` from `.env.example`:

```powershell
Copy-Item .env.example .env
```

Storefront `.env`:

```env
VITE_API_URL="http://localhost:3001"
VITE_STOREFRONT_AUTH_URL="https://dummyjson.com"
```

Run storefront:

```powershell
npm.cmd run dev
```

Storefront usually runs at:

```text
http://localhost:5173
```

## 7. Recommended terminal layout

Terminal 1:

```powershell
cd flipkart-api
npm.cmd run start:dev
```

Terminal 2:

```powershell
cd flipkart-admin
npm.cmd run dev
```

Terminal 3:

```powershell
cd filpkart-clone
npm.cmd run dev
```

## 8. Build commands

API:

```powershell
cd flipkart-api
npm.cmd run build
```

Admin:

```powershell
cd flipkart-admin
npm.cmd run build
```

Storefront:

```powershell
cd filpkart-clone
npm.cmd run build
```

## 9. Useful API commands

From `flipkart-api/`:

Run tests:

```powershell
npm.cmd run test
npm.cmd run test:e2e
```

Re-seed the database:

```powershell
npm.cmd run db:seed
```

Repair sequences if inserts start failing with duplicate `id` errors:

```powershell
npm.cmd run db:repair-sequences
```

## 10. What is already seeded

After `db:init` or `db:seed`, you get:

- admin user
- categories
- products
- default hero banner

Default admin credentials:

```text
username: admin
password: admin123
```

## 11. Common problems

### `client password must be a string`

Usually means `DATABASE_URL` is missing or invalid.

Check:

- `.env` exists in `flipkart-api`
- PostgreSQL password is correct
- connection string format is correct

### `Database "flipkart" does not exist`

Run:

```powershell
cd flipkart-api
npm.cmd run db:setup
```

### `table does not exist`

Run:

```powershell
cd flipkart-api
npm.cmd run db:push
```

### product create fails with unique `id`

Run:

```powershell
cd flipkart-api
npm.cmd run db:repair-sequences
```

### browser says CSP blocked API requests

Restart the storefront dev server and hard refresh the page.

### `npm run ...` is blocked in PowerShell

Use:

```powershell
npm.cmd run <script-name>
```

## 12. Quick start

If dependencies are not installed yet:

```powershell
cd flipkart-api
npm install
Copy-Item .env.example .env
npm.cmd run db:init
npm.cmd run start:dev
```

In a second terminal:

```powershell
cd flipkart-admin
npm install
npm.cmd run dev
```

In a third terminal:

```powershell
cd filpkart-clone
npm install
Copy-Item .env.example .env
npm.cmd run dev
```
