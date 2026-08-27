class View {
  // error view  
  static errorView(err) {
    console.log(`Error: ${err.message}`);
  }

  // contact view
  static createContactView(name) {
    console.log(`Successfully create contact with name ${name}`);
  }

  static updateContactView(id) {
    console.log(`Successfully update contact with ID: ${id}`);
  }

  static deleteContactView(id) {
    console.log(`Successfully delete contact with ID: ${id}`);
  }

  static showContactView(data) {
    console.table(data);
  }

  // groups view
  static createGroupsView(groupName) {
    console.log(`Successfully create ${groupName} group`);
  }

  static updateGroupsView(id) {
    console.log(`Successfully update group with ID: ${id}`);
  }
  static deleteGroupsView(id) {
    console.log(`Successfully delete group with ID: ${id}`);
  }
  static showGroupsView(data) {
    console.table(data);
  }

  // contactGroups view
  static createContactGroupsView(contactId, groupId) {
    console.log(
      `Contact with ID: ${contactId} has been added to Group with ID: ${groupId}`,
    );
  }

  static updateContactGroupsView(id) {
    console.log(
      `Relation between Contact and Group with ID: ${id} successfully updated`,
    );
  }

  static deleteContactGroupsView(id) {
    console.log(
      `Relation between Contact and Group with ID: ${id} successfully deleted`,
    );
  }

  // help view
  static helpView() {
    console.log(`
                    ====================
                    ADDRESS BOOK COMMAND
                    ====================

                    > node main.js createContact <name> <phoneNumber> <company> <email>
                    > node main.js updateContact <id> <name> <phoneNumber> <company> <email>
                    > node main.js deleteContact <id>
                    > node main.js showContact
                    > node main.js createGroups <groupName>
                    > node main.js updateGroups <id> <groupName>
                    > node main.js deleteGroups <id>
                    > node main.js showGroups
                    > node main.js createContactGroups <contactId> <groupId>
                    > node main.js updateContactGroups <id> <contactId> <groupId>
                    > node main.js deleteContactGroups <id> 
                    > node main.js help`);
  }
}

module.exports = View;