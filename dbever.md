# DBeaver Guide

This file explains how to connect DBeaver to the local PostgreSQL database used by this project.

## Database used by this project

The API uses PostgreSQL and connects through `DATABASE_URL` in:

- `flipkart-api/.env`

Example format:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/flipkart"
```

From this URL, the DBeaver connection values are:

- Host: `localhost`
- Port: `5432`
- Database: `flipkart`
- Username: `postgres`
- Password: your PostgreSQL password

## How to connect in DBeaver

1. Open DBeaver.
2. Click `New Database Connection`.
3. Choose `PostgreSQL`.
4. Click `Next`.
5. Enter:

```text
Host: localhost
Port: 5432
Database: flipkart
Username: postgres
Password: your PostgreSQL password
```

6. Click `Test Connection`.
7. If the test succeeds, click `Finish`.

## How to browse the project database

After the connection is created, open the left sidebar and expand:

1. `PostgreSQL`
2. your saved connection
3. `Databases`
4. `flipkart`
5. `Schemas`
6. `public`
7. `Tables`

You should see tables like:

- `AdminUser`
- `Category`
- `Product`
- `Review`
- `HeroBanner`

## How to view table data

To view table rows:

1. Right click a table
2. Choose `View Data`
3. Click `All Rows`

Good tables to inspect first:

- `HeroBanner`: homepage banner data
- `Category`: product categories
- `Product`: product catalog
- `Review`: product reviews
- `AdminUser`: admin login records

## Useful SQL queries

Open a SQL editor in DBeaver and run these:

### Show all hero banners

```sql
SELECT * FROM "HeroBanner" ORDER BY "sortOrder" ASC, "id" ASC;
```

### Show all categories

```sql
SELECT * FROM "Category" ORDER BY "name" ASC;
```

### Show latest products

```sql
SELECT * FROM "Product" ORDER BY "id" DESC LIMIT 20;
```

### Count products

```sql
SELECT COUNT(*) AS total_products FROM "Product";
```

### Count categories

```sql
SELECT COUNT(*) AS total_categories FROM "Category";
```

### Count banners

```sql
SELECT COUNT(*) AS total_banners FROM "HeroBanner";
```

### Show active hero banners only

```sql
SELECT * FROM "HeroBanner"
WHERE "isActive" = true
ORDER BY "sortOrder" ASC, "id" ASC;
```

### Show products with category names

```sql
SELECT
  p."id",
  p."title",
  p."price",
  p."categorySlug",
  c."name" AS category_name
FROM "Product" p
LEFT JOIN "Category" c
  ON c."slug" = p."categorySlug"
ORDER BY p."id" DESC
LIMIT 20;
```

## Common problems

### Connection failed

Check:

- PostgreSQL is running
- host is `localhost`
- port is `5432`
- database is `flipkart`
- username is `postgres`
- password matches the one used in `flipkart-api/.env`

### Database `flipkart` does not exist

Run from `flipkart-api`:

```powershell
npm.cmd run db:setup
```

### Tables do not exist

Run from `flipkart-api`:

```powershell
npm.cmd run db:push
npm.cmd run db:seed
```

## Related project docs

- `project-run.md`: full project run commands
- `banner-implement.md`: hero banner feature implementation
- `PROJECT_MEMORY.md`: project summary and architecture notes
