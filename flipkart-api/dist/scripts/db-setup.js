"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const pg_1 = require("pg");
function quoteIdentifier(value) {
    return `"${value.replace(/"/g, '""')}"`;
}
function getDatabaseUrl() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
        throw new Error('DATABASE_URL is missing. Make sure flipkart-api/.env is present.');
    }
    return connectionString;
}
async function ensureDatabaseExists() {
    const databaseUrl = getDatabaseUrl();
    const targetUrl = new URL(databaseUrl);
    const databaseName = targetUrl.pathname.replace(/^\//, '');
    if (!databaseName) {
        throw new Error('DATABASE_URL must include a database name, e.g. postgresql://user:pass@localhost:5432/flipkart');
    }
    const adminUrl = new URL(databaseUrl);
    adminUrl.pathname = '/postgres';
    const client = new pg_1.Client({ connectionString: adminUrl.toString() });
    await client.connect();
    try {
        const result = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [databaseName]);
        if (result.rowCount && result.rowCount > 0) {
            console.log(`Database "${databaseName}" already exists.`);
            return;
        }
        await client.query(`CREATE DATABASE ${quoteIdentifier(databaseName)}`);
        console.log(`Created database "${databaseName}".`);
    }
    finally {
        await client.end();
    }
}
ensureDatabaseExists().catch((error) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Database setup failed: ${message}`);
    process.exit(1);
});
//# sourceMappingURL=db-setup.js.map