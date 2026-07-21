import { GroupContactModel } from "../models/GroupContactModel.js";
import { View } from "../views/View.js";

export class GroupContactController {
    static async addGroupContact(ContactId: number, GroupId: number) {
        try {
            const newGroupContact = await GroupContactModel.create(ContactId, GroupId);
            if (!newGroupContact) {
                View.renderError(new Error("Failed to link contact to group."));
                return;
            }
            View.renderSuccess(`ContactGroups created with ID ${newGroupContact.id} (Contact ${newGroupContact.ContactId} <-> Group ${newGroupContact.GroupId})`);
        } catch (err) {
            View.renderError(err);
        }
    }

    static async updateGroupContact(id: number, ContactId: number, GroupId: number) {
        try {
            const updated = await GroupContactModel.update(id, ContactId, GroupId);
            if (!updated) {
                View.renderError(new Error(`GroupContact with ID ${id} not found.`));
            } else {
                View.renderSuccess(`Success update GroupContact with ID ${updated.id}`);
            }
        } catch (err) {
            View.renderError(err);
        }
    }

    static async deleteGroupContact(id: number) {
        try {
            const deleted = await GroupContactModel.delete(id);
            if (!deleted) {
                View.renderError(new Error(`GroupContact with ID ${id} not found.`));
            } else {
                View.renderSuccess(`Success delete GroupContact with ID ${deleted.id}`);
            }
        } catch (err) {
            View.renderError(err);
        }
    }
}
