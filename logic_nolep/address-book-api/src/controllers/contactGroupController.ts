import { GroupContactModel } from "../models/contactGroup.js";
import { Request, Response } from "express";
import { handleDbError } from "../utils/handleDbError.js";

export class ContactGroupController {
    static async addContactGroup(req: Request, res: Response) {
        try {
            const { ContactId, GroupId } = req.body;
            if (!ContactId || !GroupId) {
                return res.status(400).json({ message: "ContactId and GroupId are required" });
            }
            const newContactGroup = await GroupContactModel.create(Number(ContactId), Number(GroupId));
            res.status(201).json(newContactGroup);
        } catch (err) {
            handleDbError(err, res);
        }
    }

    static async updateContactGroup(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { ContactId, GroupId } = req.body;
            const updated = await GroupContactModel.update(Number(id), Number(ContactId), Number(GroupId));
            if (!updated) {
                return res.status(404).json({ message: `ContactGroup with ID ${id} not found` })
            } else {
                res.status(200).json(updated);
            }
        } catch (err) {
            handleDbError(err, res);
        }
    }

    static async deleteContactGroup(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deleted = await GroupContactModel.delete(Number(id));
            if (!deleted) {
                return res.status(404).json({ message: `ContactGroup with ID ${id} not found` });
            } else {
                res.status(200).json(deleted);
            }
        } catch (err) {
            handleDbError(err, res);
        }
    }
}
