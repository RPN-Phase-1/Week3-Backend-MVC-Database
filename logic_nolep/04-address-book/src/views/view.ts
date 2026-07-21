const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  bold: "\x1b[1m",
};

export const view = {
  showSuccess(message: string): void {
    console.log(`${colors.green}[OK]${colors.reset} ${message}`);
  },

  showError(message: string): void {
    console.log(`${colors.red}[ERROR]${colors.reset} ${message}`);
  },

  showInfo(message: string): void {
    console.log(`${colors.yellow}[INFO]${colors.reset} ${message}`);
  },

  showTable(title: string, data: unknown[]): void {
    console.log(`\n${colors.bold}${colors.cyan}=== ${title} ===${colors.reset}\n`);
    console.table(data);
  },

  showHelp(): void {
    console.log(`
${colors.bold}ADDRESS BOOK COMMANDS${colors.reset}

${colors.cyan}Contact:${colors.reset}
  create Contact <name> <phoneNumber> <company> <email>
  update Contact <id> <name> <phoneNumber> <company> <email>
  delete Contact <id>
  showContact

${colors.cyan}Groups:${colors.reset}
  create Groups <groupName>
  update Groups <id> <groupName>
  delete Groups <id>
  showGroups

${colors.cyan}Contact Groups:${colors.reset}
  create ContactGroups <contactId> <groupId>
  update ContactGroups <id> <contactId> <groupId>
  delete ContactGroups <id>

${colors.cyan}Other:${colors.reset}
  help
`);
  },
};
