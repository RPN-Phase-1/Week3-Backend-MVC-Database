import express from 'express';
import router from './router/router.js';
import { initDb } from './connection/connection.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("hello world");
});

app.use(router);

async function start() {
    try {
        await initDb();
        app.listen(PORT, () => {
            console.log(`Server is running in port: ${PORT}`);
        });
    } catch (err) {
        console.error("Failed to initialize database:", err);
        process.exit(1);
    }
}

start();
