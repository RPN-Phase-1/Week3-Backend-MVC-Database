import db from "../db";

export interface ContactGroupRow {
  id: number;
  ContactId: number;
  GroupId: number;
}

export interface ContactGroupJoined {
  id: number;
  contactName: string;
  groupName: string;
}

export const ContactGroupModel = {
  getAll(): ContactGroupJoined[] {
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
      .all() as ContactGroupJoined[];
  },

  create(contactId: number, groupId: number): void {
    db.run(
      "INSERT INTO GroupContact (ContactId, GroupId) VALUES (?, ?)",
      [contactId, groupId]
    );
  },

  update(id: number, contactId: number, groupId: number): void {
    db.run(
      "UPDATE GroupContact SET ContactId = ?, GroupId = ? WHERE id = ?",
      [contactId, groupId, id]
    );
  },

  delete(id: number): void {
    db.run("DELETE FROM GroupContact WHERE id = ?", [id]);
  },
};
