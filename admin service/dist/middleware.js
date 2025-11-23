import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
dotenv.config();
;
;
const isAuth = async (req, res, next) => {
    try {
        const token = req.headers.token;
        console.log("run 1");
        if (!token) {
            return res.status(403).json({ success: false, message: "Not authenticated, token not found." });
        }
        ;
        console.log("run 2");
        const { data } = await axios.get(`${process.env.USER_SIDE_URL}/api/v1/user/profile`, {
            headers: {
                token,
            }
        });
        if (!data) {
            console.log("Data not fatched");
        }
        console.log("run 3");
        req.user = data.user;
        next();
    }
    catch (error) {
        return res.status(402).json({ message: "Not authenticated, error at admin service in middleware.", error });
    }
};
const storage = multer.memoryStorage();
const uploadFile = multer({ storage }).single("file");
export { uploadFile, isAuth };
//# sourceMappingURL=middleware.js.map