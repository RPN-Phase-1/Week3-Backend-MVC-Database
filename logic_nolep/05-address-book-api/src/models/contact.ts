import db from "../db";

export interface ContactRow {
  id: number;
  name: string;
  phoneNumber: string;
  company: string;
  email: string;
}

export interface ContactWithGroups extends ContactRow {
  groups: string;
}

export const ContactModel = {
  getAll(): ContactWithGroups[] {
    return db
      .query(
        `
        SELECT
          c.id, c.name, c.phoneNumber, c.company, c.email,
          COALESCE(
            (SELECT GROUP_CONCAT(g.groupName, ', ')
             FROM GroupContact gc
             JOIN Groups g ON gc.GroupId = g.id
             WHERE gc.ContactId = c.id),
            ''
          ) AS groups
        FROM Contact c
        ORDER BY c.id
        `
      )
      .all() as ContactWithGroups[];
  },

  getById(id: number): ContactRow | null {
    return db
      .query("SELECT * FROM Contact WHERE id = ?")
      .get(id) as ContactRow | null;
  },

  create(name: string, phoneNumber: string, company: string, email: string): void {
    db.run(
      "INSERT INTO Contact (name, phoneNumber, company, email) VALUES (?, ?, ?, ?)",
      [name, phoneNumber, company, email]
    );
  },

  update(id: number, name: string, phoneNumber: string, company: string, email: string): void {
    db.run(
      "UPDATE Contact SET name = ?, phoneNumber = ?, company = ?, email = ? WHERE id = ?",
      [name, phoneNumber, company, email, id]
    );
  },

  delete(id: number): void {
    db.run("DELETE FROM Contact WHERE id = ?", [id]);
  },
};
