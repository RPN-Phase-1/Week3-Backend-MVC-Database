-- PostgreSQL schema for the address_book_api database.
-- Run `CREATE DATABASE address_book_api;` once (e.g. via psql) before
-- starting the server; table creation itself happens automatically from
-- src/connection/connection.ts (initDb), this file is kept only as
-- documentation.

CREATE DATABASE address_book_api;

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
