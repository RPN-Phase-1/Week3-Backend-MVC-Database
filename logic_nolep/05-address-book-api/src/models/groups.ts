import db from "../db";

export interface GroupRow {
  id: number;
  groupName: string;
}

export interface GroupWithContacts extends GroupRow {
  contacts: string;
}

export const GroupModel = {
  getAll(): GroupWithContacts[] {
    return db
      .query(
        `
        SELECT
          g.id, g.groupName,
          COALESCE(
            (SELECT GROUP_CONCAT(c.name, ', ')
             FROM GroupContact gc
             JOIN Contact c ON gc.ContactId = c.id
             WHERE gc.GroupId = g.id),
            ''
          ) AS contacts
        FROM Groups g
        ORDER BY g.id
        `
      )
      .all() as GroupWithContacts[];
  },

  getById(id: number): GroupRow | null {
    return db
      .query("SELECT * FROM Groups WHERE id = ?")
      .get(id) as GroupRow | null;
  },

  create(groupName: string): void {
    db.run("INSERT INTO Groups (groupName) VALUES (?)", [groupName]);
  },

  update(id: number, groupName: string): void {
    db.run("UPDATE Groups SET groupName = ? WHERE id = ?", [groupName, id]);
  },

  delete(id: number): void {
    db.run("DELETE FROM GroupContact WHERE GroupId = ?", [id]);
    db.run("DELETE FROM Groups WHERE id = ?", [id]);
  },
};
