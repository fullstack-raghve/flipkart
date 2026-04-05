import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is missing. Make sure flipkart-api/.env is present.');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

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

  console.log(`Synced sequence for ${table}.${column}`);
}

async function main() {
  await syncSequence('AdminUser');
  await syncSequence('Category');
  await syncSequence('Product');
  await syncSequence('Review');
  await syncSequence('HeroBanner');
}

main()
  .catch((error) => {
    console.error('Failed to repair sequences:', error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
