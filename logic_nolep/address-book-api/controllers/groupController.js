import Groups from "../models/Groups.js";

export const createGroups = (req, res) => {
  const { groupName } = req.body;

  if (!groupName) {
    return res.status(400).json({ error: "groupName is required" });
  }
  
  Groups.create(groupName)
    .then(() => res.status(201).json({ message: "Group created" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const updateGroups = (req, res) => {
  const { id } = req.params;
  const { groupName } = req.body;

  if (!groupName) {
    return res.status(400).json({ error: "groupName is required" });
  }

  Groups.update(id, groupName)
    .then(() => res.status(200).json({ message: "Group updated" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const deleteGroups = (req, res) => {
  const { id } = req.params;
  Groups.delete(id)
    .then(() => res.status(200).json({ message: "Group deleted" }))
    .catch((err) => res.status(500).json({ error: err.message }));
};

export const getGroups = (req, res) => {
  Groups.showGroups()
    .then((data) => res.status(200).json(data))
    .catch((err) => res.status(500).json({ error: err.message }));
};