const view = {
  success(message) {
    console.log("SUCCESS:");
    console.log(message);
    console.log("====================\n");
  },

  error(message) {
    console.log("ERROR:");
    console.log(message);
    console.log("====================\n");
  },

  showContacts(data) {
    console.log("CONTACT LIST");
    console.log("====================");
    console.table(data);
  },

  showGroups(data) {
    console.log("GROUP LIST");
    console.log("====================");
    console.table(data);
  },

  showContactGroups(data) {
    console.log("CONTACT-GROUP RELATION");
    console.log("====================");
    console.table(data);
  },

  help() {
    console.log(`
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
`);
  },
};

export default view;