import { query } from "../connection/connection.js";
import { ContactModel } from "./contact.js";
import { GroupsModel } from "./group.js";

export interface GroupContact {
    id: number;
    ContactId: number;
    GroupId: number;
}

export class GroupContactModel {
    static async findById(id: number): Promise<GroupContact | undefined> {
        const res = await query(`SELECT * FROM "GroupContact" WHERE id = $1;`, [id]);
        return res.rows[0];
    }

    // Validates both foreign keys exist before touching the DB. This avoids
    // ever running an INSERT/UPDATE that would fail on the FK constraint,
    // which matters because a failed INSERT still burns a value from
    // GroupContact's id sequence (Postgres sequences aren't transactional),
    // permanently creating a gap in the ids.
    private static async assertReferencesExist(ContactId: number, GroupId: number): Promise<void> {
        const contact = await ContactModel.findById(ContactId);
        if (!contact) {
            throw new Error(`Contact with ID ${ContactId} not found.`);
        }

        const group = await GroupsModel.findById(GroupId);
        if (!group) {
            throw new Error(`Groups with ID ${GroupId} not found.`);
        }
    }

    static async create(ContactId: number, GroupId: number): Promise<GroupContact> {
        await this.assertReferencesExist(ContactId, GroupId);

        const sql = `
            INSERT INTO "GroupContact" ("ContactId", "GroupId")
            VALUES ($1, $2)
            RETURNING *;
        `;
        const res = await query(sql, [ContactId, GroupId]);
        return res.rows[0];
    }

    static async update(id: number, ContactId: number, GroupId: number): Promise<GroupContact | undefined> {
        await this.assertReferencesExist(ContactId, GroupId);

        const sql = `
            UPDATE "GroupContact"
            SET "ContactId" = $2, "GroupId" = $3
            WHERE id = $1
            RETURNING *;
        `;
        const res = await query(sql, [id, ContactId, GroupId]);
        return res.rows[0];
    }

    static async delete(id: number): Promise<GroupContact | undefined> {
        const res = await query(`DELETE FROM "GroupContact" WHERE id = $1 RETURNING *;`, [id]);
        return res.rows[0];
    }
}
