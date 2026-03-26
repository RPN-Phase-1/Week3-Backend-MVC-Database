import contactController from "../address-book/controllers/contactController.js";
import groupController from "../address-book/controllers/groupController.js";
import contactGroupController from "../address-book/controllers/contactGroupController.js";
import view from "../address-book/views/view.js"
import { setup } from "./connection.js";

setup();

const args = process.argv.slice(2) 

if (args[0] === 'create' && args[1] === 'Contact') {
    contactController.create(args[2], args[3], args[4], args[5]);
} else if (args[0] === 'update' && args[1] === 'Contact') {
    contactController.update(args[2], args[3], args[4], args[5], args[6]);
} else if (args[0] === 'delete' && args[1] === 'Contact') {
    contactController.delete(args[2]);
} else if (args[0] === 'showContact') {
    contactController.showContact(); 
} else if (args[0] === 'create' && args[1] === 'Groups') {
    groupController.create(args[2]);
} else if (args[0] === 'update' && args[1] === 'Groups') {
    groupController.update(args[2], args[3]);
} else if (args[0] === 'delete' && args[1] === 'Groups') {
    groupController.delete(args[2]);
} else if (args[0] === 'showGroups') {
    groupController.showGroups();
} else if (args[0] === 'create' && args[1] === 'ContactGroups') {
    contactGroupController.create(args[2], args[3]);
} else if (args[0] === 'update' && args[1] === 'ContactGroups') {
    contactGroupController.update(args[2], args[3], args[4]);
} else if (args[0] === 'delete' && args[1] === 'ContactGroups') {
    contactGroupController.delete(args[2]);
} else if (args[0] === 'showContactGroups') {
    contactGroupController.showContactGroups();
} else if (args[0] === 'help') {
    view.help();
}
