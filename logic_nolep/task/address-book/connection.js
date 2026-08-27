let sqlite3 = require("sqlite3").verbose();
let db = new sqlite3.Database("./address_book.db");

const createTables = async () => {
  try {
    await db.exec(`
                CREATE TABLE IF NOT EXISTS Contact (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                phoneNumber TEXT UNIQUE,
                company TEXT,
                email TEXT UNIQUE
            )`);

    await db.exec(`
                CREATE TABLE IF NOT EXISTS Groups (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                groupName TEXT NOT NULL
            )`);

    await db.exec(`
                CREATE TABLE IF NOT EXISTS GroupContact (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ContactId INTEGER NOT NULL,
                GroupId INTEGER NOT NULL,
                FOREIGN KEY (ContactId) REFERENCES Contact(id),
                FOREIGN KEY (GroupId) REFERENCES Groups(id)
            )`);
  } catch (error) {
    console.error(`Failed to create tables: ${error.message}`);
  }
};

createTables();

module.exports = db;
