import sqlite3 from 'sqlite3';

const sqlite = sqlite3.verbose();
const db = new sqlite.Database("./address_book.db");

export function setup() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS Contact (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        phoneNumber TEXT,
        company TEXT,
        email TEXT
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS Groups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        groupName TEXT UNIQUE
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS GroupContact (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ContactId INTEGER,
        GroupId INTEGER,
        FOREIGN KEY (ContactId) REFERENCES Contact(id),
        FOREIGN KEY (GroupId) REFERENCES Groups(id)
      )
    `);
  });
}

export default db;