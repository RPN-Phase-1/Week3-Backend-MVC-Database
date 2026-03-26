import Contact from "../models/Contact.js";
import view from "../views/view.js";

class contactController {
  static create(name, phoneNumber, company, email) {
    Contact.create(name, phoneNumber, company, email)
      .then(() => view.success("Contact created"))
      .catch((err) => view.error(err));
  }

  static update(id, name, phoneNumber, company, email) {
    Contact.update(id, name, phoneNumber, company, email)
      .then(() => view.success("Contact updated"))
      .catch((err) => view.error(err));
  }

  static delete(id) {
    Contact.delete(id)
      .then(() => view.success("Contact deleted"))
      .catch((err) => view.error(err));
  }

  static showContact() {
    Contact.showAll()
      .then((data) => view.showContacts(data))
      .catch((err) => view.error(err));
  }
}

export default contactController;