import db from "../connection/connection.js";

class ContactGroup {
  constructor(id, contactId, groupId) {
    this.id = id;
    this.contactId = contactId;
    this.groupId = groupId;
  }

  static create(contactId, groupId) {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO GroupContact VALUES (null, ?, ?)`,
        [contactId, groupId],
        (err) => {
          if (err) reject(err);
          else resolve();
        },
      );
    });
  }

  static update(id, contactId, groupId) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE GroupContact SET ContactId = ?, GroupId = ? WHERE id = ?`,
        [contactId, groupId, id],
        function (err) {
          if (err) reject(err);
          else resolve({ updatedRows: this.changes });
        },
      );
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      db.run(`DELETE FROM GroupContact WHERE id = ?`, [id], function (err) {
        if (err) reject(err);
        else if (this.changes === 0) reject("ContactGroup not found");
        else resolve({ deletedRows: this.changes });
      });
    });
  }

  static showContactGroups() {
    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM GroupContact`, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }
}

export default ContactGroup;
