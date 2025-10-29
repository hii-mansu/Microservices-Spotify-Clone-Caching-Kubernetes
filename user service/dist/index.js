import express from 'express';
import dotenv from 'dotenv';
import DBconnect from './connectDB.js';
import userRoutes from './routes.js';
dotenv.config();
DBconnect();
const app = express();
app.use(express.json());
app.use("/api/v1", userRoutes);
app.get("/", (req, res) => {
    res.send("Server is running");
});
const port = process.env.Port || 5000;
app.listen(port, () => {
    console.log(`App running on port ${port}`);
});
//# sourceMappingURL=index.js.map