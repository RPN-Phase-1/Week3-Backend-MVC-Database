import { Context } from "hono";
import { ContactModel } from "../models/contact";

export const contactController = {
  getContacts(c: Context) {
    const contacts = ContactModel.getAll();
    return c.json(contacts);
  },

  getContact(c: Context) {
    const id = Number(c.req.param("id"));
    const contact = ContactModel.getById(id);
    if (!contact) return c.json({ error: "Contact not found" }, 404);
    return c.json(contact);
  },

  async createContact(c: Context) {
    const { name, phoneNumber, company, email } = await c.req.json();
    try {
      ContactModel.create(name, phoneNumber, company || "", email);
      return c.json({ message: "Contact created" }, 201);
    } catch (err: any) {
      return c.json({ error: err.message }, 400);
    }
  },

  async updateContact(c: Context) {
    const id = Number(c.req.param("id"));
    const { name, phoneNumber, company, email } = await c.req.json();
    try {
      ContactModel.update(id, name, phoneNumber, company || "", email);
      return c.json({ message: "Contact updated" });
    } catch (err: any) {
      return c.json({ error: err.message }, 400);
    }
  },

  deleteContact(c: Context) {
    const id = Number(c.req.param("id"));
    ContactModel.delete(id);
    return c.json({ message: "Contact deleted" });
  },
};
