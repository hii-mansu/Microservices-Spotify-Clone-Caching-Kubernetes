import express from 'express';
import { getAlbumSongs, getAllAlbums, getSong, getSongs } from './controller.js';
const router = express.Router();
router.get("/album/all", getAllAlbums);
router.get("/song/all", getSongs);
router.get("/album/:id", getAlbumSongs);
router.get("/song/:id", getSong);
export default router;
//# sourceMappingURL=routes.js.map