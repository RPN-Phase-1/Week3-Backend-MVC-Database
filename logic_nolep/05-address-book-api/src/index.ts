import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import router from "./routes";

const app = new Hono();

app.use("*", cors());
app.use("*", logger());

app.get("/", (c) => c.json({ message: "Address Book API", version: "1.0.0" }));

app.route("/api", router);

console.log(`Server running on http://localhost:3000`);

export default {
  port: 3000,
  fetch: app.fetch,
};
