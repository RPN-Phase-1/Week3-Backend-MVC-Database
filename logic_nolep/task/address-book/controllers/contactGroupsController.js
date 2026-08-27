const ContactGroups = require("../models/contactGroups");
const View = require("../views/view");

class ContactGroupsController {
  static async createContactGroups(contactId, groupId) {
    try {
      await ContactGroups.createContactGroups(contactId, groupId);
      View.createContactGroupsView(contactId, groupId);
    } catch (error) {
      View.errorView(error);
    }
  }

  static async updateContactGroups(id, contactId, groupId) {
    try {
      await ContactGroups.updateContactGroups(id, contactId, groupId);
      View.updateContactGroupsView(id);
    } catch (error) {
      View.errorView(error);
    }
  }
  static async deleteContactGroups(id) {
    try {
      await ContactGroups.deleteContactGroups(id);
      View.deleteContactGroupsView(id);
    } catch (error) {
      View.errorView(error);
    }
  }
}

module.exports = ContactGroupsController;
