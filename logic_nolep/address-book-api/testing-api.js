import axios from "axios";

const BASE_URL = "http://localhost:3000";

axios.post(`${BASE_URL}/contact`, {
  name: "Ada Lovelace",
  phoneNumber: "08000000",
  company: "Lovelace",
  email: "ada@lovelace.com"
})

.then(() => axios.post(`${BASE_URL}/contact`, {
  name: "Budi",
  phoneNumber: "08888888",
  company: "Budi Corp",
  email: "budi@gmail.com"
}))

// Create Group
.then(() => axios.post(`${BASE_URL}/groups`, {
  groupName: "Family"
}))

// Link Contact 1 to Group 1
.then(() => axios.post(`${BASE_URL}/contactGroup`, {
  contactId: 1,
  groupId: 1
}))

// Link Contact 2 to Group 1
.then(() => axios.post(`${BASE_URL}/contactGroup`, {
  contactId: 2,
  groupId: 1
}))

// Update Contact 1
.then(() => axios.put(`${BASE_URL}/contact/1`, {
  name: "Ada Updated",
  phoneNumber: "08000000",
  company: "Meta",
  email: "ada@lovelace.com"
}))

// Update Group 1
.then(() => axios.put(`${BASE_URL}/groups/1`, {
  groupName: "Close Friends"
}))

// Update ContactGroup 1
.then(() => axios.put(`${BASE_URL}/contactGroup/1`, {
  contactId: 2,
  groupId: 1
}))

// all contacts 
.then(() => axios.get(`${BASE_URL}/contact`))
.then((res) => {
  console.log("=== CONTACTS ===");
  console.table(res.data);
})

// all groups
.then(() => axios.get(`${BASE_URL}/groups`))
.then((res) => {
  console.log("=== GROUPS ===");
  console.table(res.data);
})

//all contact groups
.then(() => axios.get(`${BASE_URL}/contactGroup`))
.then((res) => {
  console.log("=== CONTACT GROUPS ===");
  console.table(res.data);
})

// Delete 
.then(() => axios.delete(`${BASE_URL}/contactGroup/1`))
.then((res) => console.log("Delete ContactGroup:", res.data))

.then(() => axios.delete(`${BASE_URL}/contact/1`))
.then((res) => console.log("Delete Contact:", res.data))

.then(() => axios.delete(`${BASE_URL}/groups/1`))
.then((res) => console.log("Delete Group:", res.data))

.catch((err) => console.log("ERROR:", err.message));