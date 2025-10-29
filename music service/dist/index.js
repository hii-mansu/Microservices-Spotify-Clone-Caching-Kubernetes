import express from 'express';
import dotenv from 'dotenv';
import router from './routes.js';
dotenv.config();
const app = express();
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