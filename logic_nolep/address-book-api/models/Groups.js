import db from "../connection/connection.js";

class Groups {
  constructor(id, groupName) {
    this.id = id;
    this.groupName = groupName;
  }

  static create(groupName) {
    return new Promise((resolve, reject) => {
      db.run(`INSERT INTO Groups VALUES (null, ?)`, [groupName], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  static update(id, groupName) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE Groups SET groupName = ? WHERE id = ?`,
        [groupName, id],
        function (err) {
          if (err) reject(err);
          else resolve({ updatedRows: this.changes });
        },
      );
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      db.run(
        `DELETE FROM GroupContact WHERE GroupId = ?`,
        [id],
        function (err) {
          if (err) return reject(err);
          db.run(`DELETE FROM Groups WHERE id = ?`, [id], function (err) {
            if (err) reject(err);
            else if (this.changes === 0) reject("Group not found");
            else resolve({ deletedRows: this.changes });
          });
        },
      );
    });
  }

  static showGroups() {
    const sql = `
      SELECT Groups.id, Groups.groupName, Contact.name
      FROM Groups
      LEFT JOIN GroupContact ON Groups.id = GroupContact.GroupId
      LEFT JOIN Contact ON Contact.id = GroupContact.ContactId
    `;

    return new Promise((resolve, reject) => {
      db.all(sql, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }
}

export default Groups;
