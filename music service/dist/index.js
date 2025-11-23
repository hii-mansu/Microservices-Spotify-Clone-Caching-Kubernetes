import express from 'express';
import dotenv from 'dotenv';
import router from './routes.js';
import redis from 'redis';
import cors from 'cors';
dotenv.config();
export const redisClint = redis.createClient({
    password: process.env.Redis_pass,
    socket: {
        host: process.env.Redis_host,
        port: 15988,
    }
});
redisClint.connect().then(() => { console.log("Redis connected"); }).catch(console.error);
const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Server is live.");
});
app.use("/api/v1", router);
const PORT = process.env.PORT || 5100;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map