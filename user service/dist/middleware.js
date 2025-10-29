import jwt, {} from "jsonwebtoken";
import { User } from "./model.js";
const isAuth = async (req, res, next) => {
    try {
        const token = req.headers.token;
        if (!token) {
            return res.status(403).json({ message: "Login first, token not found." });
        }
        ;
        const decodeToken = jwt.verify(token, process.env.JWT_SECRET);
        if (!decodeToken || !decodeToken._id) {
            return res.status(403).json({ message: "Login first, invalid token." });
        }
        const user = await User.findOne({ _id: decodeToken._id }).select("-password");
        if (!user) {
            return res.status(403).json({ message: "Login first, invalid token , user not found." });
        }
        req.user = user;
        next();
    }
    catch (error) {
        return res.status(403).json({ message: "Error at auth middleware.", error });
    }
};
export { isAuth };
//# sourceMappingURL=middleware.js.map