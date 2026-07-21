import { Context } from "hono";
import { GroupModel } from "../models/groups";

export const groupController = {
  getGroups(c: Context) {
    const groups = GroupModel.getAll();
    return c.json(groups);
  },

  getGroup(c: Context) {
    const id = Number(c.req.param("id"));
    const group = GroupModel.getById(id);
    if (!group) return c.json({ error: "Group not found" }, 404);
    return c.json(group);
  },

  async createGroups(c: Context) {
    const { groupName } = await c.req.json();
    try {
      GroupModel.create(groupName);
      return c.json({ message: "Group created" }, 201);
    } catch (err: any) {
      return c.json({ error: err.message }, 400);
    }
  },

  async updateGroups(c: Context) {
    const id = Number(c.req.param("id"));
    const { groupName } = await c.req.json();
    try {
      GroupModel.update(id, groupName);
      return c.json({ message: "Group updated" });
    } catch (err: any) {
      return c.json({ error: err.message }, 400);
    }
  },

  deleteGroups(c: Context) {
    const id = Number(c.req.param("id"));
    GroupModel.delete(id);
    return c.json({ message: "Group deleted" });
  },
};
