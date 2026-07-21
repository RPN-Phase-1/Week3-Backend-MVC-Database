import { Groups } from "../models/groups";
import { view } from "../views/view";

export const groupController = {
  createGroups(args: string[]): void {
    if (args.length < 1) {
      view.showError("Usage: create Groups <groupName>");
      return;
    }
    const groupName = args.join(" ");
    try {
      Groups.create(groupName);
      view.showSuccess(`Group '${groupName}' created`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  updateGroups(args: string[]): void {
    if (args.length < 2) {
      view.showError("Usage: update Groups <id> <groupName>");
      return;
    }
    const [id, ...nameParts] = args;
    try {
      Groups.update(Number(id), nameParts.join(" "));
      view.showSuccess(`Group ID ${id} updated`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  deleteGroups(args: string[]): void {
    if (args.length < 1) {
      view.showError("Usage: delete Groups <id>");
      return;
    }
    try {
      Groups.delete(Number(args[0]));
      view.showSuccess(`Group ID ${args[0]} deleted`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  showGroups(): void {
    const groups = Groups.showGroups();
    if (groups.length === 0) {
      view.showInfo("No groups found");
    } else {
      view.showTable("Groups", groups);
    }
  },
};
