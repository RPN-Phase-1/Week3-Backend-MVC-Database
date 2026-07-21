import { Router } from "express";
import { ContactController } from "../controllers/contactController.js";
import { GroupController } from "../controllers/groupController.js";
import { ContactGroupController } from "../controllers/contactGroupController.js";

const router = Router();

router
    .route("/contact")
    .get(ContactController.getAllContacts)
    .post(ContactController.addContact);

router.put("/contact/:id", ContactController.updateContact);
router.delete("/contact/:id", ContactController.deleteContact);

router
    .route("/groups")
    .get(GroupController.getAllGroups)
    .post(GroupController.addGroup);

router.put("/groups/:id", GroupController.updateGroup);
router.delete("/groups/:id", GroupController.deleteGroup);

router.post("/contactGroup", ContactGroupController.addContactGroup);
router.put("/contactGroup/:id", ContactGroupController.updateContactGroup);
router.delete("/contactGroup/:id", ContactGroupController.deleteContactGroup);

export default router;
