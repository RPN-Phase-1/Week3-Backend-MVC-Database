import { Context } from "hono";
import { ContactGroupModel } from "../models/contactGroup";

export const contactGroupController = {
  getContactGroups(c: Context) {
    const data = ContactGroupModel.getAll();
    return c.json(data);
  },

  async createContactGroup(c: Context) {
    const { contactId, groupId } = await c.req.json();
    try {
      ContactGroupModel.create(Number(contactId), Number(groupId));
      return c.json({ message: "ContactGroup link created" }, 201);
    } catch (err: any) {
      return c.json({ error: err.message }, 400);
    }
  },

  async updateContactGroup(c: Context) {
    const id = Number(c.req.param("id"));
    const { contactId, groupId } = await c.req.json();
    try {
      ContactGroupModel.update(id, Number(contactId), Number(groupId));
      return c.json({ message: "ContactGroup link updated" });
    } catch (err: any) {
      return c.json({ error: err.message }, 400);
    }
  },

  deleteContactGroup(c: Context) {
    const id = Number(c.req.param("id"));
    ContactGroupModel.delete(id);
    return c.json({ message: "ContactGroup link deleted" });
  },
};
