import express, { json } from "express";
import router from "./router/router.js";
import { setup } from "./connection/connection.js";  

const app = express();
const port = 3000;

setup(); 

app.use(json());
app.use(router);

app.listen(port, () => {
  console.log("Server is running in port: " + port);
});