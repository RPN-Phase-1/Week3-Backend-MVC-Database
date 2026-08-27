let command = process.argv[2];
let argument = process.argv.slice(3);
let ContactController = require("./controllers/contactController");
let GroupsController = require("./controllers/groupsController");
let ContactGroupsController = require("./controllers/contactGroupsController");

/*
====================
ADDRESS BOOK COMMAND
====================

> node main.js create Contact <name> <phoneNumber> <company> <email>
> node main.js update Contact <id> <name> <phoneNumber> <company> <email>
> node main.js delete Contact <id>
> node main.js showContact
> node main.js create Groups <groupName>
> node main.js update Groups <id> <groupName>
> node main.js delete Groups <id>
> node main.js showGroups
> node main.js create ContactGroups <contactId> <groupId>
> node main.js update ContactGroups <id> <contactId> <groupId>
> node main.js delete ContactGroups <id> 
> node main.js help

*/

switch (command) {
  case "createContact":
    ContactController.createContact(
      argument[0],
      argument[1],
      argument[2],
      argument[3],
    );
    break;

  case "updateContact":
    ContactController.updateContact(
      argument[0],
      argument[1],
      argument[2],
      argument[3],
      argument[4],
    );
    break;

  case "deleteContact":
    ContactController.deleteContact(argument[0]);
    break;

  case "showContact":
    ContactController.showContact();
    break;

  case "createGroups":
    GroupsController.createGroups(argument[0]);
    break;

  case "updateGroups":
    GroupsController.updateGroups(argument[0], argument[1]);
    break;

  case "deleteGroups":
    GroupsController.deleteGroups(argument[0]);
    break;

  case "showGroups":
    GroupsController.showGroups();
    break;

  case "createContactGroups":
    ContactGroupsController.createContactGroups(argument[0], argument[1]);
    break;

  case "updateContactGroups":
    ContactGroupsController.updateContactGroups(argument[0], argument[1], argument[2]);
    break;

  case "deleteContactGroups":
    ContactGroupsController.deleteContactGroups(argument[0]);
    break;

  default:
    ContactController.help();
    break;
}
