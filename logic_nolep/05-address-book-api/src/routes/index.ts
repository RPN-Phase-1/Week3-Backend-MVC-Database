import { Hono } from "hono";
import { contactController } from "../controllers/contactController";
import { groupController } from "../controllers/groupController";
import { contactGroupController } from "../controllers/contactGroupController";

const router = new Hono();

router.get("/contact", (c) => contactController.getContacts(c));
router.post("/contact", (c) => contactController.createContact(c));
router.get("/contact/:id", (c) => contactController.getContact(c));
router.put("/contact/:id", (c) => contactController.updateContact(c));
router.delete("/contact/:id", (c) => contactController.deleteContact(c));

router.get("/groups", (c) => groupController.getGroups(c));
router.post("/groups", (c) => groupController.createGroups(c));
router.get("/groups/:id", (c) => groupController.getGroup(c));
router.put("/groups/:id", (c) => groupController.updateGroups(c));
router.delete("/groups/:id", (c) => groupController.deleteGroups(c));

router.get("/contactGroup", (c) => contactGroupController.getContactGroups(c));
router.post("/contactGroup", (c) => contactGroupController.createContactGroup(c));
router.put("/contactGroup/:id", (c) => contactGroupController.updateContactGroup(c));
router.delete("/contactGroup/:id", (c) => contactGroupController.deleteContactGroup(c));

export default router;
