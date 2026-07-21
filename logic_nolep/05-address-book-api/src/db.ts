import { Database } from "bun:sqlite";

const db = new Database("./address_book.db");
db.run("PRAGMA foreign_keys = ON");

db.run(`
  CREATE TABLE IF NOT EXISTS Contact (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phoneNumber TEXT UNIQUE NOT NULL,
    company TEXT DEFAULT '',
    email TEXT UNIQUE NOT NULL
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS Groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    groupName TEXT NOT NULL
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS GroupContact (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ContactId INTEGER,
    GroupId INTEGER,
    FOREIGN KEY (ContactId) REFERENCES Contact(id) ON DELETE CASCADE,
    FOREIGN KEY (GroupId) REFERENCES Groups(id) ON DELETE CASCADE
  )
`);

export default db;
