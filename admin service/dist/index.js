import express from 'express';
import dotenv from 'dotenv';
import { sql } from './DB.js';
import AdminRouter from './router.js';
import cloudinary from 'cloudinary';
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
cloudinary.v2.config({
    cloud_name: process.env.Cloud_Name,
    api_key: process.env.cloud_api_key,
    api_secret: process.env.Cloud_Secret
});
const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "token"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"]
}));
app.use(express.json());
async function initDB() {
    try {
        await sql `
        CREATE TABLE IF NOT EXISTS albums(
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description VARCHAR(255) NOT NULL,
        thumbnail VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        `;
        await sql `
        CREATE TABLE IF NOT EXISTS musics(
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description VARCHAR(255) NOT NULL,
        thumbnail VARCHAR(255),
        audio VARCHAR(255) NOT NULL,
        album_id INTEGER REFERENCES albums(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        `;
        console.log("Database created successfully");
    }
    catch (error) {
        console.log("Error in db creation", error);
    }
}
app.get("/", (req, res) => {
    res.send("Server runing");
});
app.use("/api/v1", AdminRouter);
const PORT = process.env.PORT || 5050;
initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`App runing on ${PORT}`);
    });
});
//# sourceMappingURL=index.js.map