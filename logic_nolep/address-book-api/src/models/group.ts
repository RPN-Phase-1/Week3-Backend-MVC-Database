import { query } from "../connection/connection.js";

export interface Groups {
    id: number;
    groupName: string;
}

export interface GroupsWithMembers extends Groups {
    members: (string | null)[];
}

export class GroupsModel {
    static async findAll(): Promise<GroupsWithMembers[]> {
        const sql = `
            SELECT g.id, g."groupName", array_agg(c.name) AS members
            FROM "Groups" g
            LEFT JOIN "GroupContact" gc ON gc."GroupId" = g.id
            LEFT JOIN "Contact" c ON c.id = gc."ContactId"
            GROUP BY g.id
            ORDER BY g.id;
        `;
        const res = await query(sql);
        return res.rows;
    }

    static async findById(id: number): Promise<Groups | undefined> {
        const res = await query(`SELECT * FROM "Groups" WHERE id = $1;`, [id]);
        return res.rows[0];
    }

    static async create(groupName: string): Promise<Groups> {
        const sql = `
            INSERT INTO "Groups" ("groupName")
            VALUES ($1)
            RETURNING *;
        `;
        const res = await query(sql, [groupName]);
        return res.rows[0];
    }

    static async update(id: number, groupName: string): Promise<Groups | undefined> {
        const sql = `
            UPDATE "Groups"
            SET "groupName" = $2
            WHERE id = $1
            RETURNING *;
        `;
        const res = await query(sql, [id, groupName]);
        return res.rows[0];
    }

    static async delete(id: number): Promise<Groups | undefined> {
        // Relation effect: deleting a group also removes its memberships
        // (also enforced at the DB level via ON DELETE CASCADE).
        await query(`DELETE FROM "GroupContact" WHERE "GroupId" = $1;`, [id]);
        const res = await query(`DELETE FROM "Groups" WHERE id = $1 RETURNING *;`, [id]);
        return res.rows[0];
    }
}
