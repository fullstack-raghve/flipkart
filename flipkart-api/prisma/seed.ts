import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is missing. Make sure flipkart-api/.env is present before running npm run seed.');
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
const DUMMYJSON = 'https://dummyjson.com';

async function fetchJson(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed: ${url} (${res.status})`);
  return res.json();
}

// Unsplash photo IDs for known category slugs
const CATEGORY_IMAGES: Record<string, string> = {
  smartphones: 'photo-1511707171634-5f897ff02aa9',
  laptops: 'photo-1496181133206-80ce9b88a853',
  tablets: 'photo-1544244015-0df4b3ffc6b0',
  'mens-shirts': 'photo-1602810318383-e386cc2a3ccf',
  'womens-dresses': 'photo-1595777457583-95e059d581b8',
  beauty: 'photo-1522335789203-aabd1fc54bc9',
  furniture: 'photo-1555041469-a586c61ea9bc',
  groceries: 'photo-1542838132-92c53300491e',
  'sports-accessories': 'photo-1517649763962-0c623066013b',
  automotive: 'photo-1493238792000-8113da705763',
  'skin-care': 'photo-1571781926291-c477ebfd024b',
  fragrances: 'photo-1541643600914-78b084683702',
  'mens-shoes': 'photo-1542291026-7eec264c27ff',
  'womens-shoes': 'photo-1543163521-1bf539c55dd2',
  sunglasses: 'photo-1508296695146-257a814070b4',
  lighting: 'photo-1533090161767-e6ffed986c88',
  motorcycle: 'photo-1558618666-fcd25c85cd64',
  'home-decoration': 'photo-1484101403633-562f891dc89a',
};

type CategorySeedInput =
  | string
  | {
      slug?: string;
      name?: string;
    };

function prettify(slug: string) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function normalizeCategory(category: CategorySeedInput) {
  if (typeof category === 'string') {
    return { slug: category, name: prettify(category) };
  }

  if (category?.slug) {
    return {
      slug: category.slug,
      name: category.name?.trim() || prettify(category.slug),
    };
  }

  throw new Error(`Unsupported category payload: ${JSON.stringify(category)}`);
}

function quoteIdentifier(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

async function syncSequence(table: string, column = 'id') {
  const qualifiedTable = `public.${quoteIdentifier(table)}`;
  const quotedColumn = quoteIdentifier(column);

  await prisma.$executeRawUnsafe(`
    SELECT setval(
      pg_get_serial_sequence('${qualifiedTable}', '${column}'),
      COALESCE((SELECT MAX(${quotedColumn}) FROM ${qualifiedTable}), 1),
      true
    );
  `);
}

async function seedHeroBanner() {
  const existing = await prisma.heroBanner.count();
  if (existing > 0) return;

  await prisma.heroBanner.create({
    data: {
      title: 'Big Savings on Top Picks',
      subtitle: 'Fresh deals across electronics, fashion, and home essentials.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80',
      ctaText: 'Shop Now',
      ctaLink: '/products',
      isActive: true,
      sortOrder: 1,
    },
  });
}

async function main() {
  console.log('🌱 Starting seed...');

  // 1. Create admin user
  const passwordHash = await bcrypt.hash('admin123', 10);
  await prisma.adminUser.upsert({
    where: { username: 'admin' },
    update: {},
    create: { username: 'admin', passwordHash },
  });
  console.log('✅ Admin user created (username: admin, password: admin123)');

  // 2. Fetch and seed categories
  const rawCategories: CategorySeedInput[] = await fetchJson(`${DUMMYJSON}/products/categories`);
  for (const rawCategory of rawCategories) {
    const { slug, name } = normalizeCategory(rawCategory);
    const photoId = CATEGORY_IMAGES[slug] ?? 'photo-1472851294608-062f824d29cc';
    await prisma.category.upsert({
      where: { slug },
      update: {},
      create: {
        slug,
        name,
        image: `https://images.unsplash.com/${photoId}?w=400&q=70`,
      },
    });
  }
  console.log(`✅ Seeded ${rawCategories.length} categories`);

  // 3. Fetch and seed products (all 194 from DummyJSON)
  let seeded = 0;
  const batchSize = 30;

  for (let skip = 0; ; skip += batchSize) {
    const data = await fetchJson(`${DUMMYJSON}/products?limit=${batchSize}&skip=${skip}`);
    if (!data.products?.length) break;

    for (const p of data.products) {
      // Ensure the category exists (DummyJSON has some categories not in /categories list)
      await prisma.category.upsert({
        where: { slug: p.category },
        update: {},
        create: { slug: p.category, name: prettify(p.category) },
      });

      await prisma.product.upsert({
        where: { id: p.id },
        update: {},
        create: {
          id: p.id,
          title: p.title,
          description: p.description ?? '',
          price: p.price,
          discountPercentage: p.discountPercentage ?? 0,
          rating: p.rating ?? 0,
          stock: p.stock ?? 0,
          brand: p.brand ?? null,
          thumbnail: p.thumbnail ?? '',
          images: p.images ?? [],
          categorySlug: p.category,
          reviews: {
            create: (p.reviews ?? []).map((r: any) => ({
              rating: r.rating,
              comment: r.comment,
              reviewerName: r.reviewerName,
            })),
          },
        },
      });
      seeded++;
    }

    if (data.products.length < batchSize) break;
  }

  await seedHeroBanner();
  await syncSequence('Product');
  await syncSequence('Review');
  await syncSequence('HeroBanner');

  console.log(`✅ Seeded ${seeded} products`);
  console.log('🎉 Seed complete!');
}

main()
  .catch((e) => { console.error('❌ Seed failed:', e); process.exit(1); })
  .finally(() => prisma.$disconnect());
