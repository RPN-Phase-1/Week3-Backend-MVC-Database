import db from "./connection.js";

db.serialize(() => {
  
  db.run(`CREATE TABLE IF NOT EXISTS Contact (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phoneNumber TEXT UNIQUE,
    company TEXT,
    email TEXT UNIQUE
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS Groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    groupName TEXT UNIQUE
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS GroupContact (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ContactId INTEGER,
    GroupId INTEGER,
    FOREIGN KEY (ContactId) REFERENCES Contact(id),
    FOREIGN KEY (GroupId) REFERENCES Groups(id)
  )`);

  console.log("Tables created successfully!");
});