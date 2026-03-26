import express from "express";
import * as contactController from "../controllers/contactController.js";
import * as groupController from "../controllers/groupController.js";
import * as contactGroupController from "../controllers/contactGroupController.js";

const router = express.Router();

router.route("/contact")
  .get(contactController.getContact)
  .post(contactController.createContact);

router.route("/contact/:id")
  .put(contactController.updateContact)
  .delete(contactController.deleteContact);

router.route("/groups")
  .get(groupController.getGroups)
  .post(groupController.createGroups);

router.route("/groups/:id")
  .put(groupController.updateGroups)
  .delete(groupController.deleteGroups);

router.route("/contactGroup")
  .get(contactGroupController.getContactGroups)
  .post(contactGroupController.createContactGroup);

router.route("/contactGroup/:id")
  .put(contactGroupController.updateContactGroup)
  .delete(contactGroupController.deleteContactGroup);

export default router;