export class View {
    static renderContacts(data: any[]) {
        console.log('\n--- CONTACT LIST ---');
        if (data.length === 0) {
            console.log('(no contacts yet)');
            return;
        }
        const displayData = data.map(item => ({
            ...item,
            groups: Array.isArray(item.groups) && item.groups[0] !== null ? item.groups.join(', ') : '-'
        }));
        console.table(displayData);
    }

    static renderGroups(data: any[]) {
        console.log('\n--- GROUP LIST ---');
        if (data.length === 0) {
            console.log('(no groups yet)');
            return;
        }
        const displayData = data.map(item => ({
            ...item,
            members: Array.isArray(item.members) && item.members[0] !== null ? item.members.join(', ') : '-'
        }));
        console.table(displayData);
    }

    static renderSuccess(message: string | object) {
        if (typeof message === 'object') {
            console.log(`SUCCESS: Data process completed`);
            console.table(message);
        } else {
            console.log(`✅ SUCCESS: ${message}`);
        }
    }

    static renderError(err: any) {
        console.log(`❌ ERROR: ${err?.message ?? err}`);
    }

    static renderHelp() {
        console.log(`
====================
ADDRESS BOOK COMMAND
====================

> node dist/main.js create Contact <name> <phoneNumber> <company> <email>
> node dist/main.js update Contact <id> <name> <phoneNumber> <company> <email>
> node dist/main.js delete Contact <id>
> node dist/main.js showContact
> node dist/main.js create Groups <groupName>
> node dist/main.js update Groups <id> <groupName>
> node dist/main.js delete Groups <id>
> node dist/main.js showGroups
> node dist/main.js create ContactGroups <contactId> <groupId>
> node dist/main.js update ContactGroups <id> <contactId> <groupId>
> node dist/main.js delete ContactGroups <id>
> node dist/main.js help
`);
    }
}
