import { query } from "../connection/connection.js";

export interface Contact {
    id: number;
    name: string;
    phoneNumber: string;
    company: string | null;
    email: string;
}

export interface ContactWithGroups extends Contact {
    groups: (string | null)[];
}

export class ContactModel {
    static async findAll(): Promise<ContactWithGroups[]> {
        const sql = `
            SELECT c.*, array_agg(g."groupName") as groups
            FROM "Contact" c
            LEFT JOIN "GroupContact" gc ON c.id = gc."ContactId"
            LEFT JOIN "Groups" g ON gc."GroupId" = g.id
            GROUP BY c.id
            ORDER BY c.id;
        `;
        const res = await query(sql);
        return res.rows;
    }

    static async findById(id: number): Promise<Contact | undefined> {
        const res = await query(`SELECT * FROM "Contact" WHERE id = $1;`, [id]);
        return res.rows[0];
    }

    static async create(name: string, phone: string, company: string, email: string): Promise<Contact> {
        const sql = `
            INSERT INTO "Contact" (name, "phoneNumber", company, email)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
        `;
        const res = await query(sql, [name, phone, company, email]);
        return res.rows[0];
    }

    static async update(id: number, name: string, phone: string, company: string, email: string): Promise<Contact | undefined> {
        const sql = `
            UPDATE "Contact"
            SET name = $2, "phoneNumber" = $3, company = $4, email = $5
            WHERE id = $1
            RETURNING *;
        `;
        const res = await query(sql, [id, name, phone, company, email]);
        return res.rows[0];
    }

    static async delete(id: number): Promise<Contact | undefined> {
        // Relation effect: removing a contact also removes its memberships
        // (also enforced at the DB level via ON DELETE CASCADE).
        await query(`DELETE FROM "GroupContact" WHERE "ContactId" = $1;`, [id]);
        const res = await query(`DELETE FROM "Contact" WHERE id = $1 RETURNING *;`, [id]);
        return res.rows[0];
    }
}
