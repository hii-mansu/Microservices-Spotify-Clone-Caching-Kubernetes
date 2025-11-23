import express from 'express';
import { fatchProfile, loginUser, registerUser, addToPlaylist } from './controller.js';
import { isAuth } from './middleware.js';
import cors from 'cors';
const router = express.Router();
router.post("/user/register", registerUser);
router.post("/user/login", loginUser);
router.get("/user/addToPlaylist/:id", isAuth, addToPlaylist);
router.get("/user/profile", isAuth, fatchProfile);
export default router;
//# sourceMappingURL=routes.js.map