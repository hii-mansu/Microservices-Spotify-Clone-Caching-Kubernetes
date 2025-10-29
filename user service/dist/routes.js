import express from 'express';
import { fatchProfile, loginUser, registerUser } from './controller.js';
import { isAuth } from './middleware.js';
const router = express.Router();
router.post("/user/register", registerUser);
router.get("/user/login", loginUser);
router.get("/user/profile", isAuth, fatchProfile);
export default router;
//# sourceMappingURL=routes.js.map