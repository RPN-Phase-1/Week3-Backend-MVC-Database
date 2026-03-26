import ContactGroup from "../models/ContactGroups.js";

export const createContactGroup = (req, res) => {
  const { contactId, groupId } = req.body;

  if (!contactId || !groupId) {
    return res.status(400).json({ error: "contactId and groupId are required" });
  }

  ContactGroup.create(contactId, groupId)
    .then(() => res.status(201).json({ message: "Contact Group created" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const updateContactGroup = (req, res) => {
  const { id } = req.params;
  const { contactId, groupId } = req.body;

  if (!contactId || !groupId) {
    return res.status(400).json({ error: "contactId and groupId are required" });
  }

  ContactGroup.update(id, contactId, groupId)
    .then(() => res.status(200).json({ message: "Contact Group updated" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const deleteContactGroup = (req, res) => {
  const { id } = req.params;
  ContactGroup.delete(id)
    .then(() => res.status(200).json({ message: "Contact Group deleted" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const getContactGroups = (req, res) => {
  ContactGroup.showContactGroups()
    .then((data) => res.status(200).json(data))
    .catch((err) => res.status(500).json({ error: err.message }));
};