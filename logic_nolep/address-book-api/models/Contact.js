import db from "../connection/connection.js";

class Contact {
  constructor(id, name, phoneNumber, company, email) {
    this.id = id;
    this.name = name;
    this.phoneNumber = phoneNumber;
    this.company = company;
    this.email = email;
  }

  static create(name, phoneNumber, company, email) {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO Contact VALUES (null, ?, ?, ?, ?)`,
        [name, phoneNumber, company, email],
        (err) => {
          if (err) reject(err);
          else resolve();
        },
      );
    });
  }

  static update(id, name, phoneNumber, company, email) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE Contact SET name = ?, phoneNumber = ?, company = ?, email = ? WHERE id = ?`,
        [name, phoneNumber, company, email, id],
        function (err) {
          if (err) reject(err);
          else resolve({ updatedRows: this.changes });
        },
      );
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      db.run(`DELETE FROM Contact WHERE id = ?`, [id], function (err) {
        if (err) reject(err);
        else if (this.changes === 0) reject("Contact not found");
        else resolve({ deletedRows: this.changes });
      });
    });
  }

  static showAll() {
    const sql = `
      SELECT Contact.id, Contact.name, Contact.phoneNumber, Groups.groupName
      FROM Contact
      LEFT JOIN GroupContact ON Contact.id = GroupContact.ContactId
      LEFT JOIN Groups ON Groups.id = GroupContact.GroupId
    `;

    return new Promise((resolve, reject) => {
      db.all(sql, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }
}

export default Contact;
