import { contactController } from "./controllers/contactController";
import { groupController } from "./controllers/groupController";
import { contactGroupController } from "./controllers/contactGroupController";
import { view } from "./views/view";
import Bun from "bun";

function main() {
  const args = Bun.argv.slice(2);

  if (args.length === 0) {
    view.showHelp();
    return;
  }

  const command = args[0]!.toLowerCase();

  switch (command) {
    case "create": {
      const entity = args[1];
      const params = args.slice(2);
      switch (entity) {
        case "Contact":
          contactController.createContact(params);
          break;
        case "Groups":
          groupController.createGroups(params);
          break;
        case "ContactGroups":
          contactGroupController.createContactGroups(params);
          break;
        default:
          view.showError(`Unknown entity: ${entity}`);
      }
      break;
    }

    case "update": {
      const entity = args[1];
      const params = args.slice(2);
      switch (entity) {
        case "Contact":
          contactController.updateContact(params);
          break;
        case "Groups":
          groupController.updateGroups(params);
          break;
        case "ContactGroups":
          contactGroupController.updateContactGroups(params);
          break;
        default:
          view.showError(`Unknown entity: ${entity}`);
      }
      break;
    }

    case "delete": {
      const entity = args[1];
      const params = args.slice(2);
      switch (entity) {
        case "Contact":
          contactController.deleteContact(params);
          break;
        case "Groups":
          groupController.deleteGroups(params);
          break;
        case "ContactGroups":
          contactGroupController.deleteContactGroups(params);
          break;
        default:
          view.showError(`Unknown entity: ${entity}`);
      }
      break;
    }

    case "showcontact":
      contactController.showContact();
      break;

    case "showgroups":
      groupController.showGroups();
      break;

    case "help":
      view.showHelp();
      break;

    default:
      view.showError(`Unknown command: ${command}`);
      view.showHelp();
  }
}

main();
