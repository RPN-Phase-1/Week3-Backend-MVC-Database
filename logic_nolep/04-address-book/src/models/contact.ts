import db from "../db";

export class Contact {
  static create(name: string, phoneNumber: string, company: string, email: string): void {
    db.run(
      "INSERT INTO Contact (name, phoneNumber, company, email) VALUES (?, ?, ?, ?)",
      [name, phoneNumber, company, email]
    );
  }

  static update(id: number, name: string, phoneNumber: string, company: string, email: string): void {
    db.run(
      "UPDATE Contact SET name = ?, phoneNumber = ?, company = ?, email = ? WHERE id = ?",
      [name, phoneNumber, company, email, id]
    );
  }

  static delete(id: number): void {
    db.run("DELETE FROM Contact WHERE id = ?", [id]);
  }

  static showContact(): unknown[] {
    return db
      .query(
        `
        SELECT
          c.id,
          c.name,
          c.phoneNumber,
          c.company,
          c.email,
          COALESCE(
            (SELECT GROUP_CONCAT(g.groupName, ', ')
             FROM GroupContact gc
             JOIN Groups g ON gc.GroupId = g.id
             WHERE gc.ContactId = c.id),
            '-'
          ) AS groups
        FROM Contact c
        ORDER BY c.id
        `
      )
      .all();
  }
}
