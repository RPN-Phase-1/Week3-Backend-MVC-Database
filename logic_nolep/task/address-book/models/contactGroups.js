const db = require("../connection");

class ContactGroups {
  constructor(contactId, groupId) {
    this.contactId = contactId;
    this.groupId = groupId;
  }

  static createContactGroups(contactId, groupId) {
    let newContactGroups = new ContactGroups(contactId, groupId);

    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO GroupContact 
                VALUES (NULL, ?, ?)`,
        [newContactGroups.contactId, newContactGroups.groupId],

        (err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        },
      );
    });
  }

  static updateContactGroups(id, contactId, groupId) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE GroupContact 
                SET ContactId = ?, GroupId = ?
                WHERE id = ?`,
        [contactId, groupId, id],

        (err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        },
      );
    });
  }

  static deleteContactGroups(id) {
    return new Promise((resolve, reject) => {
      db.run(
        `DELETE FROM GroupContact 
            WHERE id = ?`,
        [id],

        (err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        },
      );
    });
  }
}

module.exports = ContactGroups;