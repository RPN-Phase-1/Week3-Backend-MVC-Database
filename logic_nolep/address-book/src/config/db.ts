import { Pool } from "pg";
import { config as loadEnv } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load .env relative to this file so it works no matter which directory
// the command is run from.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
loadEnv({ path: path.join(__dirname, "../../.env"), quiet: true });

// This pool is what every model uses to talk to PostgreSQL.
// Configure connection details via a .env file (see .env.example).
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
});

const CREATE_TABLES_SQL = `
    CREATE TABLE IF NOT EXISTS "Contact" (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        "phoneNumber" VARCHAR(50) UNIQUE NOT NULL,
        company VARCHAR(255),
        email VARCHAR(255) UNIQUE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "Groups" (
        id SERIAL PRIMARY KEY,
        "groupName" VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "GroupContact" (
        id SERIAL PRIMARY KEY,
        "ContactId" INTEGER REFERENCES "Contact"(id) ON DELETE CASCADE,
        "GroupId" INTEGER REFERENCES "Groups"(id) ON DELETE CASCADE
    );
`;

// Creates tables on demand (idempotent). Note: unlike SQLite, Postgres
// requires the target database itself ("address_book" by default) to
// already exist -- create it once with `createdb address_book` or
// `psql -c "CREATE DATABASE address_book;"` before running the app.
export async function initDb(): Promise<void> {
    await pool.query(CREATE_TABLES_SQL);
}

export const query = (text: string, params?: any[]) => pool.query(text, params);
