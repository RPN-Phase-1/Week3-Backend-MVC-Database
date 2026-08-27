const Groups = require("../models/groups");
const View = require("../views/view");

class GroupsController {
  static async createGroups(groupName) {
    try {
      await Groups.createGroups(groupName);
      View.createGroupsView(groupName);
    } catch (error) {
      View.errorView(error);
    }
  }

  static async updateGroups(id, groupName) {
    try {
      await Groups.updateGroups(id, groupName);
      View.updateGroupsView(id);
    } catch (error) {
      View.errorView(error);
    }
  }
  static async deleteGroups(id) {
    try {
      await Groups.deleteGroups(id);
      View.deleteGroupsView(id);
    } catch (error) {
      View.errorView(error);
    }
  }
  static async showGroups() {
    try {
      const data = await Groups.showGroups();
      View.showGroupsView(data);
    } catch (error) {
      View.errorView(error);
    }
  }
}

module.exports = GroupsController;
