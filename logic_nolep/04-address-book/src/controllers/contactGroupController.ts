import { ContactGroup } from "../models/contactGroup";
import { view } from "../views/view";

export const contactGroupController = {
  createContactGroups(args: string[]): void {
    if (args.length < 2) {
      view.showError("Usage: create ContactGroups <contactId> <groupId>");
      return;
    }
    try {
      ContactGroup.create(Number(args[0]), Number(args[1]));
      view.showSuccess(`ContactGroup link created`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  updateContactGroups(args: string[]): void {
    if (args.length < 3) {
      view.showError("Usage: update ContactGroups <id> <contactId> <groupId>");
      return;
    }
    try {
      ContactGroup.update(Number(args[0]), Number(args[1]), Number(args[2]));
      view.showSuccess(`ContactGroup ID ${args[0]} updated`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  deleteContactGroups(args: string[]): void {
    if (args.length < 1) {
      view.showError("Usage: delete ContactGroups <id>");
      return;
    }
    try {
      ContactGroup.delete(Number(args[0]));
      view.showSuccess(`ContactGroup ID ${args[0]} deleted`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  showContactGroups(): void {
    const data = ContactGroup.getAll();
    if (data.length === 0) {
      view.showInfo("No contact-group links found");
    } else {
      view.showTable("Contact Groups", data);
    }
  },
};
