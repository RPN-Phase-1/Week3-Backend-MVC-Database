const Contact = require("../models/contact");
const View = require("../views/view");

class ContactController {
  static async createContact(name, phoneNumber, company, email) {
    try {
      await Contact.create(name, phoneNumber, company, email);
      View.createContactView(name);
    } catch (error) {
      View.errorView(error);
    }
  }

  static async updateContact(id, name, phoneNumber, company, email) {
    try {
      await Contact.update(id, name, phoneNumber, company, email);
      View.updateContactView(id);
    } catch (error) {
      View.errorView(error);
    }
  }

  static async deleteContact(id) {
    try {
      await Contact.delete(id);
      View.deleteContactView(id);
    } catch (error) {
      View.errorView(error);
    }
  }

  static async showContact() {
    try {
      const data = await Contact.showContact();
      View.showContactView(data);
    } catch (error) {
      View.errorView(error);
    }
  }

  static help() {
    View.helpView()
  }
}

module.exports = ContactController;