import ContactGroup from "../models/ContactGroups.js";
import view from "../views/view.js";

class contactGroupController {
  static create(contactId, groupId) {
    ContactGroup.create(contactId, groupId)
      .then(() => view.success("Contact Group created"))
      .catch((err) => view.error(err));
  }

  static update(id, contactId, groupId) {
    ContactGroup.update(id, contactId, groupId)
      .then(() => view.success("Contact Group updated"))
      .catch((err) =>  view.error(err));
  }

  static delete(id) {
    ContactGroup.delete(id)
      .then(() => view.success("Contact Group deleted"))
      .catch((err) => view.error(err));
  }

  static showContactGroups() {
    ContactGroup.showContactGroups()
      .then((data) => view.showContactGroups(data))
      .catch((err) => view.error(err));
  }
}

export default contactGroupController;