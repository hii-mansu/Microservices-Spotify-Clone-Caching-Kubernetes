import express from 'express';
import { getAlbumSongs, getAllAlbums, getRedisAlbums, getRedisAlbumSongs, getRedisSongs, getSong, getSongs } from './controller.js';
const router = express.Router();
router.get("/album/all", getRedisAlbums); //getAllAlbums
router.get("/song/all", getRedisSongs); //getSongs
router.get("/album/:id", getRedisAlbumSongs); //getAlbumSongs
router.get("/song/:id", getSong);
export default router;
//# sourceMappingURL=routes.js.map