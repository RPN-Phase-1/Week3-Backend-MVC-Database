import { ContactModel } from "../models/contact.js";
import { Request, Response } from "express";
import { handleDbError } from "../utils/handleDbError.js";

export class ContactController {
    static async getAllContacts(req: Request, res: Response) {
        try {
            const data = await ContactModel.findAll();
            res.status(200).json(data);
        } catch (err) {
            handleDbError(err, res);
        }
    }

    static async addContact(req: Request, res: Response) {
        try {
            const { name, phoneNumber, company, email } = req.body;
            if (!name || !phoneNumber || !email) {
                return res.status(400).json({ message: "name, phoneNumber and email are required" });
            }
            const newContact = await ContactModel.create(name, phoneNumber, company, email);
            res.status(201).json(newContact);
        } catch (err) {
            handleDbError(err, res);
        }
    }

    static async updateContact(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { name, phoneNumber, company, email } = req.body;
            const updated = await ContactModel.update(Number(id), name, phoneNumber, company, email);
            if (!updated) {
                return res.status(404).json({ message: `Contact with ID ${id} not found` })
            } else {
                res.status(200).json(updated);
            }
        } catch (err) {
            handleDbError(err, res);
        }
    }

    static async deleteContact(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const deleted = await ContactModel.delete(Number(id));
            if (!deleted) {
                return res.status(404).json({ message: `Contact with ID ${id} not found` });
            } else {
                res.status(200).json(deleted);
            }
        } catch (err) {
            handleDbError(err, res);
        }
    }
}
