import db from "../db";

export class ContactGroup {
  static create(contactId: number, groupId: number): void {
    db.run(
      "INSERT INTO GroupContact (ContactId, GroupId) VALUES (?, ?)",
      [contactId, groupId]
    );
  }

  static update(id: number, contactId: number, groupId: number): void {
    db.run(
      "UPDATE GroupContact SET ContactId = ?, GroupId = ? WHERE id = ?",
      [contactId, groupId, id]
    );
  }

  static delete(id: number): void {
    db.run("DELETE FROM GroupContact WHERE id = ?", [id]);
  }

  static getAll(): unknown[] {
    return db
      .query(
        `
        SELECT gc.id, c.name AS contactName, g.groupName
        FROM GroupContact gc
        JOIN Contact c ON gc.ContactId = c.id
        JOIN Groups g ON gc.GroupId = g.id
        ORDER BY gc.id
        `
      )
      .all();
  }
}
