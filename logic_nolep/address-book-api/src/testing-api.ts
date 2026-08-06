import axios from "axios";

// Simple smoke test that exercises every route of the Address Book API
// using axios, as an alternative to testing with Postman.
//
// Make sure the server is already running (`npm run dev`) before running
// this script (`npm run test:api`).

const BASE_URL = "http://localhost:3000";

function log(label: string, data: unknown) {
    console.log(`\n--- ${label} ---`);
    console.log(JSON.stringify(data, null, 2));
}

async function main() {
    // 1. Create contacts
    const alice = (await axios.post(`${BASE_URL}/contact`, {
        name: "Alice",
        phoneNumber: "081200000001",
        company: "Acme",
        email: "alice@test.com",
    })).data;
    log("POST /contact (Alice)", alice);

    const bob = (await axios.post(`${BASE_URL}/contact`, {
        name: "Bob",
        phoneNumber: "081200000002",
        company: "Beta",
        email: "bob@test.com",
    })).data;
    log("POST /contact (Bob)", bob);

    // 2. Create groups
    const friends = (await axios.post(`${BASE_URL}/groups`, {
        groupName: "Friends",
    })).data;
    log("POST /groups (Friends)", friends);

    const work = (await axios.post(`${BASE_URL}/groups`, {
        groupName: "Work",
    })).data;
    log("POST /groups (Work)", work);

    // 3. Link contacts <-> groups
    const link1 = (await axios.post(`${BASE_URL}/contactGroup`, {
        ContactId: alice.id,
        GroupId: friends.id,
    })).data;
    log("POST /contactGroup (Alice <-> Friends)", link1);

    const link2 = (await axios.post(`${BASE_URL}/contactGroup`, {
        ContactId: alice.id,
        GroupId: work.id,
    })).data;
    log("POST /contactGroup (Alice <-> Work)", link2);

    const link3 = (await axios.post(`${BASE_URL}/contactGroup`, {
        ContactId: bob.id,
        GroupId: friends.id,
    })).data;
    log("POST /contactGroup (Bob <-> Friends)", link3);

    // 4. Read back with joined data
    log("GET /contact", (await axios.get(`${BASE_URL}/contact`)).data);
    log("GET /groups", (await axios.get(`${BASE_URL}/groups`)).data);

    // 5. Update
    const updatedBob = (await axios.put(`${BASE_URL}/contact/${bob.id}`, {
        name: "Bobby",
        phoneNumber: bob.phoneNumber,
        company: bob.company,
        email: bob.email,
    })).data;
    log("PUT /contact/:id (Bob -> Bobby)", updatedBob);

    const updatedWork = (await axios.put(`${BASE_URL}/groups/${work.id}`, {
        groupName: "Office",
    })).data;
    log("PUT /groups/:id (Work -> Office)", updatedWork);

    const updatedLink3 = (await axios.put(`${BASE_URL}/contactGroup/${link3.id}`, {
        ContactId: bob.id,
        GroupId: work.id,
    })).data;
    log("PUT /contactGroup/:id (Bob: Friends -> Office)", updatedLink3);

    // 6. Delete
    log("DELETE /contactGroup/:id", (await axios.delete(`${BASE_URL}/contactGroup/${link3.id}`)).data);
    log("DELETE /groups/:id (Friends)", (await axios.delete(`${BASE_URL}/groups/${friends.id}`)).data);
    log("DELETE /contact/:id (Bobby)", (await axios.delete(`${BASE_URL}/contact/${bob.id}`)).data);

    // 7. Final state
    log("GET /contact (final)", (await axios.get(`${BASE_URL}/contact`)).data);
    log("GET /groups (final)", (await axios.get(`${BASE_URL}/groups`)).data);

    // cleanup remaining test data
    await axios.delete(`${BASE_URL}/contact/${alice.id}`);
    await axios.delete(`${BASE_URL}/groups/${updatedWork.id}`);

    console.log("\n✅ All requests completed successfully.");
}

main().catch((err) => {
    if (axios.isAxiosError(err)) {
        console.error("❌ Request failed:", err.response?.status, err.response?.data ?? err.message);
    } else {
        console.error("❌ Unexpected error:", err);
    }
    process.exit(1);
});
