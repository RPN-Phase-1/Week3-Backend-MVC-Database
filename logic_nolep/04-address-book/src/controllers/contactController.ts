import { Contact } from "../models/contact";
import { view } from "../views/view";

export const contactController = {
  createContact(args: string[]): void {
    if (args.length < 4) {
      view.showError("Usage: create Contact <name> <phoneNumber> <company> <email>");
      return;
    }
    const [name, phoneNumber, company, email] = args;
    try {
      Contact.create(name, phoneNumber, company, email);
      view.showSuccess(`Contact '${name}' created`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  updateContact(args: string[]): void {
    if (args.length < 5) {
      view.showError("Usage: update Contact <id> <name> <phoneNumber> <company> <email>");
      return;
    }
    const [id, name, phoneNumber, company, email] = args;
    try {
      Contact.update(Number(id), name, phoneNumber, company, email);
      view.showSuccess(`Contact ID ${id} updated`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  deleteContact(args: string[]): void {
    if (args.length < 1) {
      view.showError("Usage: delete Contact <id>");
      return;
    }
    try {
      Contact.delete(Number(args[0]));
      view.showSuccess(`Contact ID ${args[0]} deleted`);
    } catch (err: any) {
      view.showError(err.message);
    }
  },

  showContact(): void {
    const contacts = Contact.showContact();
    if (contacts.length === 0) {
      view.showInfo("No contacts found");
    } else {
      view.showTable("Contacts", contacts);
    }
  },
};
