import Contact from "../models/Contact.js";

export const createContact = (req, res) => {
  const { name, phoneNumber, company, email } = req.body; 

  if (!name || !phoneNumber) {
  return res.status(400).json({ error: "Name and Phone Number are required!" });
}

  Contact.create(name, phoneNumber, company, email)
    .then(() => res.status(201).json({ message: "Contact created" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const updateContact = (req, res) => {
  const { id } = req.params;
  const { name, phoneNumber, company, email } = req.body;

  if (!name || !phoneNumber) {
  return res.status(400).json({ error: "Name and Phone Number are required!" });
}

  Contact.update(id, name, phoneNumber, company, email)
    .then(() => res.status(200).json({ message: "Contact updated" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const deleteContact = (req, res) => {
  const { id } = req.params;
  Contact.delete(id)
    .then(() => res.status(200).json({ message: "Contact deleted" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const getContact = (req, res) => {
  Contact.showAll()
    .then((data) => res.status(200).json(data))
    .catch((err) => res.status(500).json({ error: err.message }));
};