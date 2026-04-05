"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const bcrypt = __importStar(require("bcrypt"));
if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing. Make sure flipkart-api/.env is present before running npm run seed.');
}
const adapter = new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new client_1.PrismaClient({ adapter });
const DUMMYJSON = 'https://dummyjson.com';
async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok)
        throw new Error(`Fetch failed: ${url} (${res.status})`);
    return res.json();
}
const CATEGORY_IMAGES = {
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
function prettify(slug) {
    return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
function normalizeCategory(category) {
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
function quoteIdentifier(value) {
    return `"${value.replace(/"/g, '""')}"`;
}
async function syncSequence(table, column = 'id') {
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
    if (existing > 0)
        return;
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
    const passwordHash = await bcrypt.hash('admin123', 10);
    await prisma.adminUser.upsert({
        where: { username: 'admin' },
        update: {},
        create: { username: 'admin', passwordHash },
    });
    console.log('✅ Admin user created (username: admin, password: admin123)');
    const rawCategories = await fetchJson(`${DUMMYJSON}/products/categories`);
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
    let seeded = 0;
    const batchSize = 30;
    for (let skip = 0;; skip += batchSize) {
        const data = await fetchJson(`${DUMMYJSON}/products?limit=${batchSize}&skip=${skip}`);
        if (!data.products?.length)
            break;
        for (const p of data.products) {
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
                        create: (p.reviews ?? []).map((r) => ({
                            rating: r.rating,
                            comment: r.comment,
                            reviewerName: r.reviewerName,
                        })),
                    },
                },
            });
            seeded++;
        }
        if (data.products.length < batchSize)
            break;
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
//# sourceMappingURL=seed.js.map